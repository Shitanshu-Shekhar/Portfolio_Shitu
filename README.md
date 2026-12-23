# Portfolio_Shitu

Shitanshu Shekhar's React portfolio, built with Vite.

## Local development

```sh
npm install
npm run dev
```

Run `npm test` and `npm run build` to check the project.

## EmailJS contact form

1. Create an account at [EmailJS](https://www.emailjs.com/).
2. Add an email service in the dashboard and connect your Gmail account.
3. Create an email template. Set **To Email** to `shekharshitanshu8@gmail.com`. Set **Reply To** to `{{email}}`. Use `{{name}}`, `{{email}}`, and `{{message}}` in the template body.
4. Copy your Service ID, Template ID and Public Key from EmailJS.
5. Copy `.env.example` to `.env.local` and fill in the three values. Restart the Vite development server.
6. For production, add the same three variables in Vercel under Project Settings → Environment Variables, then redeploy.

Only the EmailJS public key belongs in the Vite variables. Never put a private key or email password there. The form shows success after EmailJS accepts the request. Check your inbox to confirm delivery.

The previous Resend endpoint remains in the repository for compatibility. The contact form now uses EmailJS directly.
