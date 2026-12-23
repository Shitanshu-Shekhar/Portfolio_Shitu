import { Resend } from 'resend';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function emailTemplate({ name, email, message, date }) {
  const row = (label, value) => h('p', { style: { margin: '0 0 16px', lineHeight: '1.6' } },
    h('strong', null, label), h('br'), value);

  return '<!doctype html>' + renderToStaticMarkup(
    h('html', null, h('body', { style: { margin: 0, backgroundColor: '#f3f4f6', fontFamily: 'Arial, sans-serif', color: '#20232a' } },
      h('div', { style: { maxWidth: '600px', margin: '24px auto', padding: '28px', backgroundColor: '#ffffff', borderRadius: '8px' } },
        h('p', { style: { color: '#b14e32', fontSize: '12px', fontWeight: 'bold', letterSpacing: '1px' } }, 'PORTFOLIO CONTACT'),
        h('h1', { style: { fontSize: '24px', margin: '0 0 24px' } }, 'New contact message'),
        row('Visitor name', name),
        row('Visitor email', email),
        row('Submitted', date),
        h('strong', null, 'Message'),
        h('p', { style: { whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', lineHeight: '1.6' } }, message),
      ),
    )),
  );
}

export function createContactHandler({ env = process.env, createClient = (key) => new Resend(key), now = () => new Date() } = {}) {
  return async function handler(request, response) {
    if (request.method !== 'POST') {
      response.setHeader('Allow', 'POST');
      return response.status(405).json({ error: 'Please submit the contact form using POST.' });
    }

    const { name, email, message } = request.body || {};
    const visitorName = typeof name === 'string' ? name.trim() : '';
    const visitorEmail = typeof email === 'string' ? email.trim() : '';
    const visitorMessage = typeof message === 'string' ? message.trim() : '';
    if (visitorName.length < 2 || visitorName.length > 80 || visitorEmail.length > 254 ||
        !emailPattern.test(visitorEmail) || visitorMessage.length < 10 || visitorMessage.length > 3000) {
      return response.status(400).json({ error: 'Enter a name, a valid email address, and a message of 10–3000 characters.' });
    }

    const { RESEND_API_KEY, FROM_EMAIL, CONTACT_EMAIL } = env;
    if (!RESEND_API_KEY || !FROM_EMAIL || !CONTACT_EMAIL) {
      return response.status(503).json({ error: 'Email is currently unavailable. Please try again later or use the direct email link.' });
    }

    const date = now().toISOString();
    const details = { name: visitorName, email: visitorEmail, message: visitorMessage, date };
    try {
      const { data, error } = await createClient(RESEND_API_KEY).emails.send({
        from: FROM_EMAIL,
        to: [CONTACT_EMAIL],
        replyTo: visitorEmail,
        subject: `New Portfolio Contact Message - ${visitorName}`,
        html: emailTemplate(details),
        text: `Visitor name: ${visitorName}\nVisitor email: ${visitorEmail}\nSubmitted: ${date}\n\nMessage:\n${visitorMessage}`,
      });
      if (error || !data?.id) {
        return response.status(502).json({ error: 'The email service could not accept your message. Please try again.' });
      }
      return response.status(200).json({ ok: true });
    } catch {
      return response.status(502).json({ error: 'The email service is temporarily unavailable. Please try again.' });
    }
  };
}

export default createContactHandler();
