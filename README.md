# Dynamic Portfolio Website

BALRAM AGARWAL's Portfolio Website built with React + Vite.

## Local development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Build production bundle:
   ```bash
   npm run build
   ```

## Netlify deployment

This repository is configured for Netlify with:
- SPA redirects for React Router/static route support
- Netlify Functions backend in `netlify/functions`
- Security and asset cache headers via `netlify.toml`

### Contact form email backend

The contact form sends email using a Netlify Function + Resend API.

Set these environment variables in Netlify Site Settings:

- `RESEND_API_KEY` (required)
- `CONTACT_TO_EMAIL` (optional, defaults to `balramagarwal593@gmail.com`)
- `CONTACT_FROM_EMAIL` (optional, defaults to `Portfolio Contact <onboarding@resend.dev>`)

> For production, set `CONTACT_FROM_EMAIL` to a verified sender/domain in Resend.
