// Emails staff about new bookings through Brevo's web API (free hosts often block SMTP)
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

module.exports = { emailReady, sendEmail, sendBookingEmail };
