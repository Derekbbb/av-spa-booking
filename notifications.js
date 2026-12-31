// Emails staff and clients about new bookings through Brevo's web API (free hosts often block SMTP)
const EMAIL = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;
const HOUR = 60 * 60 * 1000;
let recentConfirmations = [];

const emailReady = () => Boolean(process.env.BREVO_API_KEY && process.env.EMAIL_FROM);

async function sendEmail(recipients, subject, textContent) {
  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sender: { name: 'African Vineyard Spa', email: process.env.EMAIL_FROM },
      to: recipients.map(email => ({ email })),
      subject,
      textContent
    }),
    signal: AbortSignal.timeout(10000)
  });
  if (!response.ok) throw new Error(`Email service replied ${response.status}: ${await response.text()}`);
}

function sendBookingEmail(recipients, bookings) {
  const lines = bookings.map(b => [
    `${b.time}  ${b.treatmentName} (${b.duration} mins) - R${(b.price * b.groupSize).toFixed(2)}`,
    `Guest: ${b.customerName}${b.groupSize > 1 ? ` (${b.groupSize} guests)` : ''}`,
    `Phone: ${b.phone}`,
    `Email: ${b.email}`,
    b.notes ? `Notes: ${b.notes}` : ''
  ].filter(Boolean).join('\n'));
  const total = bookings.reduce((sum, b) => sum + b.price * b.groupSize, 0);
  const { date, time, customerName } = bookings[0];

  return sendEmail(recipients, `New spa booking: ${date} at ${time} - ${customerName}`,
    `A new booking was made for ${date}.\n\n${lines.join('\n\n')}\n\nTotal: R${total.toFixed(2)}`);
}

// The booking form is public, so anything it puts in a client's email must not carry links
const safeText = value => String(value)
  .replace(/\S*:\/\/\S*/g, '')
  .replace(/\.(?=[^\s\d])/g, '. ')
  .replace(/\s+/g, ' ').trim().slice(0, 80);

// Caps stop the public form being used to flood an inbox or use up the daily email allowance
function allowConfirmation(address) {
  const now = Date.now();
  recentConfirmations = recentConfirmations.filter(sent => now - sent.at < HOUR);
  if (recentConfirmations.length >= 40 || recentConfirmations.filter(sent => sent.address === address).length >= 3) {
    return false;
  }
  recentConfirmations.push({ address, at: now });
  return true;
}

async function sendClientEmails(bookings) {
  const addresses = [...new Set(bookings.map(b => b.email.toLowerCase()))]
    .filter(address => EMAIL.test(address))
    .slice(0, 2);
  const lines = bookings.map(b =>
    `${b.time}  ${safeText(b.treatmentName)} (${b.duration} mins) - R${(b.price * b.groupSize).toFixed(2)}\n` +
    `Guest: ${safeText(b.customerName)}${b.groupSize > 1 ? ` (${b.groupSize} guests)` : ''}`);
  const total = bookings.reduce((sum, b) => sum + b.price * b.groupSize, 0);
  const { date, time } = bookings[0];
  const text = `Thank you for booking with African Vineyard Spa.\n\nYour booking for ${date}:\n\n` +
    `${lines.join('\n\n')}\n\nTotal: R${total.toFixed(2)}\n\n` +
    'To change or cancel your booking, please reply to this email.';

  // Sent one at a time so guests don't see each other's addresses
  for (const address of addresses.filter(allowConfirmation)) {
    await sendEmail([address], `Your spa booking: ${date} at ${time}`, text);
  }
}

module.exports = { emailReady, sendEmail, sendBookingEmail, sendClientEmails };
