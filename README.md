# Portfolio_Shitu

Shitanshu Shekhar’s React portfolio, built with Vite and deployed on Vercel.

## Local development

```sh
npm install
npm run dev
```

Vite serves the contact endpoint locally through its development middleware. Run `npm test` for the contact-handler tests and `npm run build` for the production build.

## Resend contact delivery

The form submits to the Vercel Node.js function at `api/contact.js`. The function sends through the Resend SDK and sets Reply-To to the visitor’s email. The form reports success after Resend accepts the message. Inbox delivery can be checked in the Resend dashboard.

1. Create an account at [Resend](https://resend.com/).
2. In **Domains**, add a domain or subdomain you own. Add the DNS records shown by Resend at your domain provider, then wait for verification. See [Resend domain documentation](https://resend.com/docs/dashboard/domains/introduction).
3. In **API Keys**, create a key for sending email.
4. Open the [portfolio’s Vercel settings](https://vercel.com/shitu/portfolio-shitu/settings/environment-variables), then **Environment Variables**. Add the following values for **Production**. Add them to Preview too if you want email enabled there.
   - `RESEND_API_KEY` — your Resend API key
   - `CONTACT_EMAIL` — `shekharshitanshu8@gmail.com`
   - `FROM_EMAIL` — an address on your verified Resend domain, for example `Portfolio <contact@your-verified-domain>` with your actual domain substituted
5. Redeploy after saving the variables. Existing deployments do not pick up new values.
6. Submit a test message from the deployed form and check the Resend dashboard and Gmail inbox.

For local use, copy `.env.example` to `.env.local` and fill in your own values. Keep that file out of Git. Sending locally with real values sends an actual email.

The project’s automated tests use a simulated provider and do not send email. No sender or API key is preconfigured.

See [Resend’s Node.js guide](https://resend.com/docs/send-with-nodejs) and [Vercel environment variables](https://vercel.com/docs/environment-variables/managing-environment-variables).
