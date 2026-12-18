# Najarny AI — starter application

A responsive web app / installable-PWA starter with a server-side OpenAI Responses API connection.

## What is included

- Najarny AI branding and responsive chat interface
- Mobile-friendly layout for iPhone, Android, tablets and desktop browsers
- Starter prompts and chat interaction
- Server-side AI endpoint (`/api/chat`)
- Free / Pro plan design preview (not a real subscription system yet)

## What is not production-ready yet

This is a working starter, not a launched commercial service. It does not yet include user registration, persistent cloud chat history, enforced free-tier quotas, paid subscriptions, admin tools, abuse prevention, or a native App Store / Google Play package. The Free/Pro switch is only a visual preview and does not charge users or enforce access.

Before inviting the public, add authentication, database storage, rate limits, usage tracking, payment webhooks, privacy/terms pages, monitoring, and a secure deployment. Have an experienced developer review the security and legal requirements.

## Run locally

1. Install Node.js 20 or newer.
2. Open a terminal in this folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Add your API key to `OPENAI_API_KEY` in `.env.local`. Never put the key in browser code or share it in chat.
6. Run `npm run dev`.
7. Visit `http://localhost:3000`.

The OpenAI API is billed separately from ChatGPT subscriptions. Set a small usage budget and usage alerts before testing. The model can be changed with `OPENAI_MODEL`.

## Deploy

Deploy the Next.js project to a hosting service that supports server-side Next.js routes. Add `OPENAI_API_KEY` and optionally `OPENAI_MODEL` as server environment variables in the hosting dashboard. Do not commit `.env.local`.

## Next production milestones

1. Supabase authentication and database for accounts and saved conversations.
2. Free and Pro usage limits enforced on the server.
3. Stripe or another supported payment provider for subscriptions.
4. Admin dashboard, reporting, safety controls and account deletion.
5. PWA icons, install testing, accessibility and privacy/legal review.
6. Native app packaging if App Store and Play Store distribution is required.
