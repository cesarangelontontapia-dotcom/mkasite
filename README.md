# MKASite Ready Project

## What is included
- Next.js app
- Tailwind setup
- Your landing page in `app/page.tsx`
- Stripe checkout route in `app/api/create-checkout-session/route.ts`
- Stripe webhook route in `app/api/stripe-webhook/route.ts`
- Resend email integration for paid leads
- Success and cancelled pages
- `.env.example` with required variables

## Install
```bash
npm install
npm run dev
```

## Environment variables
Copy `.env.example` to `.env.local` and fill in your real keys.

## Deploy to Vercel
1. Upload this folder to GitHub.
2. Import the repo into Vercel.
3. Add the environment variables from `.env.example` in Vercel.
4. Deploy.
5. In Stripe, add a webhook endpoint:
   `https://your-domain.com/api/stripe-webhook`
6. Subscribe to event:
   - `checkout.session.completed`
7. Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET`.

## Notes
- Stripe can send the customer receipt.
- Resend sends **you** the paid lead email.
- The default sender is `onboarding@resend.dev` for testing. Change it later to your verified sending domain.
