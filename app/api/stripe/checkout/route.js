import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getCurrentUser } from "@/lib/auth";
import { prisma, ensureDbInitialized } from "@/lib/db";

const PLANS = {
  starter_monthly: {
    name: "Starter",
    amount: 2900,
    interval: "month",
  },
  pro_monthly: {
    name: "Pro",
    amount: 9900,
    interval: "month",
  },
  enterprise_monthly: {
    name: "Enterprise",
    amount: 29900,
    interval: "month",
  },
};

const PRICE_IDS = {
  starter_monthly: process.env.STRIPE_PRICE_STARTER_MONTHLY,
  pro_monthly: process.env.STRIPE_PRICE_PRO_MONTHLY,
  enterprise_monthly: process.env.STRIPE_PRICE_ENTERPRISE_MONTHLY,
};

export async function POST(req) {
  await ensureDbInitialized();

  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) {
    return NextResponse.json(
      {
        message:
          "Missing STRIPE_SECRET_KEY. Set it in your environment before starting the server.",
      },
      { status: 500 }
    );
  }

  const body = await req.json().catch(() => ({}));
  const planId = body?.planId;

  const plan = PLANS[planId];
  if (!plan) {
    return NextResponse.json({ message: "Invalid plan" }, { status: 400 });
  }

  const stripe = new Stripe(secret, {
    apiVersion: "2024-06-20",
  });

  const fallbackOrigin = new URL(req.url).origin;
  const origin =
    process.env.NEXT_PUBLIC_APP_URL ||
    req.headers.get("origin") ||
    fallbackOrigin ||
    "http://localhost:3000";

  const user = await getCurrentUser();

  const priceId = PRICE_IDS[planId];

  const mode = body?.mode === "payment" ? "payment" : "subscription";

  const sessionCreateParams = {
    mode,
    success_url: `${origin}/pricing/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/pricing/cancel`,
    allow_promotion_codes: true,
    ...(user?.email ? { customer_email: user.email } : {}),
    metadata: {
      planId,
      ...(user?.id ? { userId: String(user.id) } : {}),
    },
  };

  if (priceId) {
    sessionCreateParams.line_items = [{ price: priceId, quantity: 1 }];
  } else {
    sessionCreateParams.line_items = [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: plan.amount,
          product_data: {
            name: `mapnav ${plan.name}`,
          },
          recurring: mode === "subscription" ? { interval: plan.interval } : undefined,
        },
      },
    ];
  }

  const session = await stripe.checkout.sessions.create(sessionCreateParams);

  await prisma.payment
    .create({
      data: {
        stripe_session_id: session.id,
        user_id: user?.id || null,
        user_email: user?.email || null,
        plan_id: planId,
        mode,
        amount: typeof plan?.amount === "number" ? plan.amount : null,
        currency: "usd",
        status: session.status || "created",
      },
    })
    .catch(() => {});

  return NextResponse.json({ url: session.url });
}
