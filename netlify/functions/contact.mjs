const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const jsonResponse = (statusCode, body) => ({
  statusCode,
  headers: {
    ...CORS_HEADERS,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(body),
});

const sanitize = (value) =>
  String(value || '')
    .replace(/[<>]/g, '')
    .trim();

export async function handler(event) {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: CORS_HEADERS, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, { message: 'Method not allowed.' });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch {
    return jsonResponse(400, { message: 'Invalid request body.' });
  }

  const name = sanitize(payload.name);
  const email = sanitize(payload.email);
  const subject = sanitize(payload.subject);
  const message = sanitize(payload.message);
  const company = sanitize(payload.company);

  if (company) {
    return jsonResponse(200, { message: 'Thanks! Your message has been sent successfully.' });
  }

  if (name.length < 2 || subject.length < 3 || message.length < 10) {
    return jsonResponse(400, { message: 'Please fill all required fields correctly.' });
  }

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!isEmailValid) {
    return jsonResponse(400, { message: 'Please provide a valid email address.' });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';
  const toEmail = process.env.CONTACT_TO_EMAIL || 'balramagarwal593@gmail.com';

  if (!resendApiKey) {
    return jsonResponse(500, {
      message: 'Email service is not configured. Add RESEND_API_KEY in Netlify environment variables.',
    });
  }

  const text = [
    'New portfolio contact submission',
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    '',
    'Message:',
    message,
  ].join('\n');

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text,
      }),
    });

    if (!resendResponse.ok) {
      const errorBody = await resendResponse.text();
      console.error('Resend API error:', errorBody);
      return jsonResponse(502, { message: 'Unable to send email right now. Please try again soon.' });
    }

    return jsonResponse(200, { message: 'Thanks! Your message has been sent successfully.' });
  } catch (error) {
    console.error('Function error:', error);
    return jsonResponse(500, { message: 'Something went wrong while sending your message.' });
  }
}
