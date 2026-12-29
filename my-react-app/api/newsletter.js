const BREVO_URL = 'https://api.brevo.com/v3/contacts/doubleOptinConfirmation';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Both ids belong to the bakery's Brevo account.
const LIST_ID = 3;
const TEMPLATE_ID = 3;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const email = String(req.body?.email ?? '').trim();
  if (email.length > 254 || !EMAIL.test(email)) {
    return res.status(400).json({ message: 'Please enter a valid email.' });
  }

  // A hidden field that only bots fill in. Answer as if it worked.
  if (req.body?.website) {
    return res.status(200).json({ message: 'Confirmation email sent!' });
  }

  const apiKey = process.env.BREVO_API_KEY;
  const site = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (!apiKey || !site) {
    console.error('BREVO_API_KEY or VERCEL_PROJECT_PRODUCTION_URL is not set');
    return res.status(500).json({ message: 'Signups are not available right now.' });
  }

  try {
    const response = await fetch(BREVO_URL, {
      method: 'POST',
      headers: { 'api-key': apiKey, 'Content-Type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        email,
        includeListIds: [LIST_ID],
        templateId: TEMPLATE_ID,
        redirectionUrl: `https://${site}`,
      }),
    });

    if (response.ok) {
      return res.status(200).json({ message: 'Confirmation email sent!' });
    }
    console.error('Brevo answered', response.status);
  } catch (error) {
    console.error('Could not reach Brevo', error);
  }
  return res.status(502).json({ message: 'Could not sign you up. Please try again later.' });
}
