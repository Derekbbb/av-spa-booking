// Shared bookings and blocked times, stored in Postgres when DATABASE_URL is set
const express = require('express');
const crypto = require('crypto');
const { Pool } = require('pg');
const { isAvailable } = require('./availability');
const { emailReady, sendEmail, sendBookingEmail, sendClientEmails } = require('./notifications');

const SESSION_MS = 12 * 60 * 60 * 1000;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

// Signed with the admin password, so changing the password signs everyone out
const sign = expires => crypto.createHmac('sha256', process.env.ADMIN_PASSWORD).update(expires).digest('hex');

function createToken() {
  const expires = String(Date.now() + SESSION_MS);
  return `${expires}.${sign(expires)}`;
}

function requireAdmin(req, res, next) {
  const [expires, signature] = (req.get('Authorization') || '').replace('Bearer ', '').split('.');
  const valid = process.env.ADMIN_PASSWORD && Number(expires) > Date.now() &&
    signature?.length === 64 && crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(sign(expires)));
  if (!valid) return res.status(401).json({ error: 'Please sign in again.' });
  next();
}

const pool = process.env.DATABASE_URL ? new Pool({ connectionString: process.env.DATABASE_URL }) : null;
pool?.on('error', err => console.error('Database connection error:', err.message));

let schema;
function prepareDatabase() {
  schema ??= pool.query(`
    CREATE TABLE IF NOT EXISTS spa_bookings (id SERIAL PRIMARY KEY, date TEXT NOT NULL, data JSONB NOT NULL);
    CREATE TABLE IF NOT EXISTS spa_blocks (id SERIAL PRIMARY KEY, date TEXT NOT NULL, data JSONB NOT NULL);
    CREATE TABLE IF NOT EXISTS spa_recipients (id SERIAL PRIMARY KEY, email TEXT NOT NULL UNIQUE);
  `).catch(err => {
    schema = undefined;
    throw err;
  });
  return schema;
}

async function read(db, table, date) {
  const { rows } = date
    ? await db.query(`SELECT id, data FROM ${table} WHERE date = $1 ORDER BY id`, [date])
    : await db.query(`SELECT id, data FROM ${table} ORDER BY date, id`);
  return rows.map(row => ({ ...row.data, id: row.id }));
}

const text = (value, max = 200) => String(value ?? '').trim().slice(0, max);

async function readRecipients() {
  const { rows } = await pool.query('SELECT id, email FROM spa_recipients ORDER BY id');
  return rows;
}

async function notifyStaff(bookings) {
  const recipients = (await readRecipients()).map(r => r.email);
  if (recipients.length) await sendBookingEmail(recipients, bookings);
}

function cleanBooking(input, date, reservation) {
  const booking = {
    treatmentId: Number(input?.treatmentId),
    treatmentName: text(input?.treatmentName),
    therapist: text(input?.therapist),
    date,
    time: text(input?.time),
    duration: Number(input?.duration),
    price: Number(input?.price),
    customerName: text(input?.customerName),
    email: text(input?.email),
    phone: text(input?.phone),
    notes: text(input?.notes, 1000),
    groupSize: Number(input?.groupSize),
    guestKey: `${reservation}-${text(input?.guestKey, 5)}`,
    created: new Date().toISOString()
  };
  const valid = booking.treatmentName && booking.customerName && booking.phone && TIME.test(booking.time) &&
    Number.isInteger(booking.duration) && booking.duration > 0 && booking.duration <= 600 &&
    Number.isFinite(booking.price) && booking.price >= 0 && [1, 2].includes(booking.groupSize);
  return valid ? booking : null;
}

const router = express.Router();
const route = handler => (req, res, next) => handler(req, res, next).catch(next);
const needsDatabase = route(async (req, res, next) => {
  if (!pool) return res.status(503).json({ error: 'Shared bookings are not set up.' });
  await prepareDatabase();
  next();
});

// Public: only busy times are returned, never client details
router.get('/availability', route(async (req, res) => {
  if (!pool) return res.json({ shared: false });
  const date = String(req.query.date);
  if (!DATE.test(date)) return res.status(400).json({ error: 'Invalid date.' });
  await prepareDatabase();
  const busy = (await read(pool, 'spa_bookings', date))
    .map(({ time, duration, groupSize, guestKey }) => ({ time, duration, groupSize, guestKey }));
  const blocks = (await read(pool, 'spa_blocks', date))
    .map(({ startTime, endTime }) => ({ startTime, endTime }));
  res.json({ shared: true, busy, blocks });
}));

router.post('/bookings', needsDatabase, route(async (req, res) => {
  const { date, bookings: input } = req.body || {};
  const reservation = crypto.randomUUID();
  const bookings = Array.isArray(input) && input.length <= 40
    ? input.map(booking => cleanBooking(booking, date, reservation))
    : [];
  if (!DATE.test(date) || bookings.length === 0 || bookings.includes(null)) {
    return res.status(400).json({ error: 'Some booking details are invalid.' });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // Stops two people taking the last space at the same moment
    await client.query('SELECT pg_advisory_xact_lock(hashtext($1))', [date]);
    const booked = await read(client, 'spa_bookings', date);
    const blocks = await read(client, 'spa_blocks', date);
    if (!isAvailable(date, bookings, booked, blocks)) {
      await client.query('ROLLBACK');
      return res.status(409).json({ error: 'That time is no longer available. Please choose another.' });
    }
    const saved = [];
    for (const booking of bookings) {
      const { rows } = await client.query(
        'INSERT INTO spa_bookings (date, data) VALUES ($1, $2) RETURNING id', [date, booking]);
      saved.push({ ...booking, id: rows[0].id });
    }
    await client.query('COMMIT');
    res.status(201).json({ bookings: saved });
    // The booking stands even if an email fails
    if (emailReady()) {
      notifyStaff(saved).catch(error => console.error('Booking email failed:', error.message));
      sendClientEmails(saved).catch(error => console.error('Client email failed:', error.message));
    }
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {});
    throw error;
  } finally {
    client.release();
  }
}));

router.get('/admin/data', requireAdmin, route(async (req, res) => {
  if (!pool) return res.json({ shared: false });
  await prepareDatabase();
  res.json({
    shared: true,
    bookings: await read(pool, 'spa_bookings'),
    blocks: await read(pool, 'spa_blocks'),
    recipients: await readRecipients(),
    emailReady: emailReady()
  });
}));

router.post('/admin/recipients', requireAdmin, needsDatabase, route(async (req, res) => {
  const email = text(req.body?.email).toLowerCase();
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  await pool.query('INSERT INTO spa_recipients (email) VALUES ($1) ON CONFLICT (email) DO NOTHING', [email]);
  res.status(201).json({ ok: true });
}));

router.post('/admin/test-email', requireAdmin, needsDatabase, route(async (req, res) => {
  const recipients = (await readRecipients()).map(r => r.email);
  if (!emailReady()) return res.status(400).json({ error: 'Email sending is not set up yet.' });
  if (!recipients.length) return res.status(400).json({ error: 'Add an email address first.' });
  try {
    await sendEmail(recipients, 'African Vineyard Spa test email', 'Booking notifications are working.');
  } catch (error) {
    console.error('Test email failed:', error.message);
    return res.status(502).json({ error: 'The email could not be sent. Check the email settings in Render.' });
  }
  res.json({ ok: true });
}));

router.post('/admin/blocks', requireAdmin, needsDatabase, route(async (req, res) => {
  const { date, startTime, endTime, reason } = req.body || {};
  if (!DATE.test(date) || !TIME.test(startTime) || !TIME.test(endTime) || startTime >= endTime) {
    return res.status(400).json({ error: 'Invalid blocked time.' });
  }
  await pool.query('INSERT INTO spa_blocks (date, data) VALUES ($1, $2)',
    [date, { date, startTime, endTime, reason: text(reason) }]);
  res.status(201).json({ ok: true });
}));

for (const [path, table] of [['bookings', 'spa_bookings'], ['blocks', 'spa_blocks'], ['recipients', 'spa_recipients']]) {
  router.delete(`/admin/${path}/:id`, requireAdmin, needsDatabase, route(async (req, res) => {
    await pool.query(`DELETE FROM ${table} WHERE id = $1`, [parseInt(req.params.id, 10) || 0]);
    res.json({ ok: true });
  }));
}

module.exports = { router, createToken };
