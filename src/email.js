import emailjs from '@emailjs/browser';

export async function sendPortfolioEmail(templateId, parameters) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  if (!serviceId || !publicKey || !templateId) {
    throw new Error('Email delivery is not configured yet. Please use the direct email link.');
  }
  return emailjs.send(serviceId, templateId, parameters, { publicKey });
}
