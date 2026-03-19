import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { Resend } from "resend";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
const resendApiKey = process.env.RESEND_API_KEY;
const leadNotificationEmail = process.env.LEAD_NOTIFICATION_EMAIL;

function getStripe() {
  if (!stripeSecretKey) throw new Error("Missing STRIPE_SECRET_KEY.");
  return new Stripe(stripeSecretKey, { apiVersion: "2024-06-20" });
}

function getResend() {
  if (!resendApiKey) throw new Error("Missing RESEND_API_KEY.");
  return new Resend(resendApiKey);
}

export async function POST(request: NextRequest) {
  try {
    if (!webhookSecret) {
      throw new Error("Missing STRIPE_WEBHOOK_SECRET.");
    }

    if (!leadNotificationEmail) {
      throw new Error("Missing LEAD_NOTIFICATION_EMAIL.");
    }

    const stripe = getStripe();
    const resend = getResend();
    const rawBody = await request.text();
    const signature = request.headers.get("stripe-signature");

    if (!signature) {
      return NextResponse.json({ error: "Missing Stripe signature." }, { status: 400 });
    }

    const event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const metadata = session.metadata ?? {};

      const emailBody = [
        `Name: ${metadata.customer_name ?? ""}`,
        `Email: ${metadata.customer_email ?? session.customer_email ?? ""}`,
        `Industry: ${metadata.industry ?? ""}`,
        `Style: ${metadata.style ?? ""}`,
        `Pages: ${metadata.pages ?? ""}`,
        `Notes: ${metadata.notes ?? ""}`,
        `Paid: Yes`,
        `Amount: $${session.amount_total ? (session.amount_total / 100).toFixed(2) : "0.00"}`,
        `Session ID: ${session.id}`,
      ].join("\n");

      await resend.emails.send({
        from: "MKASite <onboarding@resend.dev>",
        to: leadNotificationEmail,
        subject: "New paid MKASite lead",
        text: emailBody,
      });
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("stripe-webhook error", error);
    return NextResponse.json({ error: "Webhook handler failed." }, { status: 500 });
  }
}
