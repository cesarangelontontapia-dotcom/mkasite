import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

function getStripe() {
  if (!stripeSecretKey) {
    throw new Error("Missing STRIPE_SECRET_KEY environment variable.");
  }

  return new Stripe(stripeSecretKey, {
    apiVersion: "2024-06-20",
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      amount,
      customer,
      specifications,
      productName,
      successUrl,
      cancelUrl,
    } = body ?? {};

    if (!amount || !customer?.email || !customer?.name || !specifications) {
      return NextResponse.json(
        { error: "Missing required checkout data." },
        { status: 400 }
      );
    }

    const stripe = getStripe();

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      success_url: successUrl,
      cancel_url: cancelUrl,
      customer_email: customer.email,
      payment_method_types: ["card"],
      payment_intent_data: {
        receipt_email: customer.email,
      },
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: Number(amount) * 100,
            product_data: {
              name: productName || "MKASite Website Build",
              description:
                "Custom website build with booking, payments, and lead forms.",
            },
          },
        },
      ],
      metadata: {
        customer_name: customer.name,
        customer_email: customer.email,
        industry: specifications.industry ?? "",
        style: specifications.style ?? "",
        pages: specifications.pages ?? "",
        notes: specifications.notes ?? "",
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("create-checkout-session error", error);
    return NextResponse.json(
      { error: "Unable to create Stripe checkout session." },
      { status: 500 }
    );
  }
}
