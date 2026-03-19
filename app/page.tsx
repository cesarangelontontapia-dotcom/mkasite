"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  MotionValue,
} from "framer-motion";
import {
  Check,
  ChevronRight,
  ClipboardList,
  DollarSign,
  Globe,
  LayoutTemplate,
  Mail,
  Rocket,
  Sparkles,
} from "lucide-react";

const basePrice = 1000;

const includedFeatures = [
  { key: "booking", label: "Booking / appointment system" },
  { key: "payments", label: "Online payments" },
  { key: "forms", label: "Lead forms" },
] as const;

const included = [
  "Modern custom design",
  "Mobile-friendly layout",
  "Fast turnaround target: 3 days",
  "Project planning support",
  "Launch-ready single business website",
] as const;

const computerPattern = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='10' y='10' width='20' height='14' rx='2'/%3E%3Crect x='14' y='14' width='12' height='6' rx='1'/%3E%3Crect x='12' y='26' width='16' height='8' rx='2'/%3E%3Cpath d='M8 36h24'/%3E%3C/svg%3E\")",
  backgroundSize: "56px 56px",
  backgroundRepeat: "repeat",
} as const;

function money(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function Card({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className={`rounded-[2rem] border border-slate-200 bg-white shadow-[0_25px_80px_rgba(15,23,42,0.08)] ${className}`}>
      {children}
    </div>
  );
}

function CardContent({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={className}>{children}</div>;
}

function Button({
  className = "",
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { className?: string; children: React.ReactNode }) {
  return (
    <button {...props} className={`inline-flex items-center justify-center transition ${className}`}>
      {children}
    </button>
  );
}

function Badge({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`inline-flex items-center rounded-full px-3 py-1 text-sm ${className}`}>{children}</div>;
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:border-orange-400 ${props.className ?? ""}`} />;
}

function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:border-orange-400 ${props.className ?? ""}`} />;
}

function ScrollToIncludedLink({ label, withIcon = false }: { label: string; withIcon?: boolean }) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("included-box");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => {
        el.classList.add("scale-105", "transition-transform", "duration-300");
        setTimeout(() => el.classList.remove("scale-105"), 300);
      }, 500);
      setTimeout(() => {
        const input = el.querySelector("input");
        if (input) (input as HTMLInputElement).focus();
      }, 600);
    }
  };

  return (
    <a href="#pricing" onClick={handleClick} className="inline-flex items-center justify-center">
      {label}
      {withIcon ? <ChevronRight className="ml-2 h-4 w-4" /> : null}
    </a>
  );
}

function ExplodingContent({ progress }: { progress: MotionValue<number> }) {
  const smooth = useSpring(progress, { stiffness: 90, damping: 20, mass: 0.4 });

  const badgeX = useTransform(smooth, [0, 1], [0, -600]);
  const badgeY = useTransform(smooth, [0, 1], [0, -500]);
  const badgeRotate = useTransform(smooth, [0, 1], [0, -18]);
  const badgeOpacity = useTransform(smooth, [0, 0.75, 1], [1, 0.95, 1]);

  const headingX = useTransform(smooth, [0, 1], [0, -800]);
  const headingY = useTransform(smooth, [0, 1], [0, 600]);
  const headingRotate = useTransform(smooth, [0, 1], [0, -10]);
  const headingOpacity = useTransform(smooth, [0, 0.7, 1], [1, 0.95, 1]);

  const bodyX = useTransform(smooth, [0, 1], [0, 800]);
  const bodyY = useTransform(smooth, [0, 1], [0, -600]);
  const bodyRotate = useTransform(smooth, [0, 1], [0, 9]);
  const bodyOpacity = useTransform(smooth, [0, 0.7, 1], [1, 0.9, 1]);

  const priceX = useTransform(smooth, [0, 1], [0, -700]);
  const priceY = useTransform(smooth, [0, 1], [0, 700]);
  const priceRotate = useTransform(smooth, [0, 1], [0, -14]);
  const priceOpacity = useTransform(smooth, [0, 0.75, 1], [1, 0.95, 1]);

  const featureX = useTransform(smooth, [0, 1], [0, 700]);
  const featureY = useTransform(smooth, [0, 1], [0, 600]);
  const featureRotate = useTransform(smooth, [0, 1], [0, 16]);
  const featureOpacity = useTransform(smooth, [0, 0.75, 1], [1, 0.92, 1]);

  const cardOneX = useTransform(smooth, [0, 1], [0, 900]);
  const cardOneY = useTransform(smooth, [0, 1], [0, -700]);
  const cardOneRotate = useTransform(smooth, [0, 1], [0, 12]);
  const cardOneOpacity = useTransform(smooth, [0, 0.75, 1], [1, 0.9, 1]);

  const cardTwoX = useTransform(smooth, [0, 1], [0, -900]);
  const cardTwoY = useTransform(smooth, [0, 1], [0, 600]);
  const cardTwoRotate = useTransform(smooth, [0, 1], [0, -11]);
  const cardTwoOpacity = useTransform(smooth, [0, 0.75, 1], [1, 0.88, 1]);

  return (
    <div className="grid gap-3 p-3 md:grid-cols-[1.25fr_.75fr] md:p-4">
      <motion.div
        style={{
          x: useTransform(smooth, [0, 1], [0, -25]),
          y: useTransform(smooth, [0, 1], [0, -10]),
        }}
        className="rounded-[1.25rem] border border-orange-100 bg-gradient-to-br from-orange-100 via-white to-cyan-50 p-4"
      >
        <motion.div
          style={{ x: badgeX, y: badgeY, rotate: badgeRotate, opacity: badgeOpacity }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-3 py-1 text-sm text-orange-700"
        >
          <Sparkles className="h-4 w-4" /> 3-day website builds
        </motion.div>

        <motion.h3
          style={{ x: headingX, y: headingY, rotate: headingRotate, opacity: headingOpacity }}
          className="max-w-xl text-3xl font-semibold tracking-tight text-slate-800 md:text-5xl"
        >
          Professional, fast websites that are easy for your customers to use.
        </motion.h3>

        <motion.p
          style={{ x: bodyX, y: bodyY, rotate: bodyRotate, opacity: bodyOpacity }}
          className="mt-4 max-w-lg text-sm leading-6 text-slate-600 md:text-base"
        >
          Modern design, sharp messaging, and fast delivery for businesses that need a site that actually converts.
        </motion.p>

        <div className="mt-6 flex flex-wrap gap-3">
          <motion.div
            style={{ x: priceX, y: priceY, rotate: priceRotate, opacity: priceOpacity }}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800"
          >
            Flat rate: {money(basePrice)}
          </motion.div>
          <motion.div
            style={{ x: featureX, y: featureY, rotate: featureRotate, opacity: featureOpacity }}
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-600"
          >
            Everything included
          </motion.div>
        </div>
      </motion.div>

      <div className="space-y-3">
        <motion.div
          style={{ x: cardOneX, y: cardOneY, rotate: cardOneRotate, opacity: cardOneOpacity }}
          className="rounded-[1.25rem] border border-slate-200 bg-white p-3 text-slate-800 shadow-sm"
        >
          <div className="mb-2 text-sm text-slate-600">Project planning preview</div>
          <div className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-700">
            Tell us about your business, your pages, and the features you want, and we will turn it into a focused build plan.
          </div>
        </motion.div>

        <motion.div
          style={{ x: cardTwoX, y: cardTwoY, rotate: cardTwoRotate, opacity: cardTwoOpacity }}
          className="rounded-[1.25rem] border border-slate-200 bg-white p-3 text-slate-800 shadow-sm"
        >
          <div className="mb-3 text-sm text-slate-600">Included</div>
          <div className="space-y-2">
            {included.slice(0, 3).map((item, index) => {
              const itemX = useTransform(
                smooth,
                [0, 1],
                [0, index % 2 === 0 ? 90 + index * 15 : -85 - index * 14],
              );
              const itemY = useTransform(smooth, [0, 1], [0, 55 + index * 20]);
              const itemRotate = useTransform(smooth, [0, 1], [0, index % 2 === 0 ? 10 : -10]);
              const itemOpacity = useTransform(smooth, [0, 0.8, 1], [1, 0.9, 1]);

              return (
                <motion.div
                  key={item}
                  style={{ x: itemX, y: itemY, rotate: itemRotate, opacity: itemOpacity }}
                  className="flex items-start gap-2 text-sm text-slate-800"
                >
                  <Check className="mt-0.5 h-4 w-4" />
                  <span>{item}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function ExplodingWebsiteVisual() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const screenScale = useTransform(scrollYProgress, [0, 0.55, 1], [1, 0.95, 0.9]);
  const screenRotate = useTransform(scrollYProgress, [0, 1], [0, -10]);
  const screenY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 0.55, 0.15]);

  return (
    <section className="relative min-h-[110vh] overflow-hidden bg-transparent" ref={ref}>
      <div className="sticky top-0 flex h-[80vh] items-center justify-center overflow-hidden">
        <motion.div style={{ opacity: glow }} className="absolute h-[32rem] w-[32rem] rounded-full bg-orange-200 blur-3xl" />

        <motion.div
          style={{ scale: screenScale, rotate: screenRotate, y: screenY }}
          className="relative mx-auto w-[96%] max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-2 shadow-xl"
        >
          <div className="rounded-[1.5rem] border border-slate-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-slate-400" />
                <div className="h-3 w-3 rounded-full bg-slate-300" />
                <div className="h-3 w-3 rounded-full bg-slate-300" />
              </div>
              <Badge className="border-0 bg-white text-slate-900">MKASite preview</Badge>
            </div>
            <ExplodingContent progress={scrollYProgress} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PricingCalculator() {
  const [businessSpecs, setBusinessSpecs] = useState({
    name: "",
    email: "",
    industry: "",
    style: "",
    pages: "",
    notes: "",
  });
  const [isRedirectingToCheckout, setIsRedirectingToCheckout] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  const isSpecsComplete = Object.values(businessSpecs).every((value) => value.trim().length > 0);

  const handleCheckout = async () => {
    if (!isSpecsComplete || isRedirectingToCheckout) return;

    setCheckoutError("");
    setIsRedirectingToCheckout(true);

    try {
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: basePrice,
          customer: {
            name: businessSpecs.name,
            email: businessSpecs.email,
          },
          specifications: {
            industry: businessSpecs.industry,
            style: businessSpecs.style,
            pages: businessSpecs.pages,
            notes: businessSpecs.notes,
          },
          productName: "MKASite Website Build",
          successUrl: `${window.location.origin}/success`,
          cancelUrl: `${window.location.origin}/#pricing`,
        }),
      });

      if (!response.ok) throw new Error("Unable to start checkout.");

      const data = await response.json();
      if (!data?.url) throw new Error("Missing checkout URL.");

      window.location.href = data.url;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong starting checkout.";
      setCheckoutError(message);
      setIsRedirectingToCheckout(false);
    }
  };

  return (
    <section className="mx-auto w-[92%] max-w-6xl py-24" id="pricing">
      <Card className="mb-10 text-slate-900">
        <CardContent className="p-6 md:p-8">
          <Badge className="mb-4 border-0 bg-slate-200 text-slate-700">Pricing & specs</Badge>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">
            Pricing, features, and business specifications.
          </h2>

          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            You fully own your website after purchase—no required monthly fees or ongoing payments. It’s yours to keep and control.
          </div>
        </CardContent>
      </Card>

      <Card className="text-slate-900" id="included-box">
        <CardContent className="p-6 md:p-8">
          <div className="grid gap-8 xl:grid-cols-[1.05fr_.95fr]">
            <div>
              <Badge className="mb-4 border-0 bg-orange-100 text-orange-700">Everything included for {money(basePrice)}</Badge>
              <h3 className="text-2xl font-semibold tracking-tight md:text-4xl">Everything you need is included.</h3>
              <p className="mt-4 max-w-2xl text-slate-600">
                Everything listed is included in your build. No extra feature costs—just a complete, high-quality website.
              </p>

              <div className="mt-8 grid gap-3 md:grid-cols-2">
                {includedFeatures.map((feature) => (
                  <div key={feature.key} className="rounded-2xl border border-slate-200 bg-white p-4 text-left">
                    <div className="flex items-start justify-between gap-3">
                      <div className="font-medium text-slate-900">{feature.label}</div>
                      <Check className="h-5 w-5 text-green-500" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center gap-2 text-slate-500">
                  <DollarSign className="h-4 w-4" /> Flat rate
                </div>
                <div className="mt-4 text-5xl font-semibold tracking-tight text-slate-900">{money(basePrice)}</div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Everything shown is included in your build. Most standard business websites can be completed in about 3 days.
                </p>

                <div className="mt-8 rounded-[1.5rem] border border-slate-200 bg-white p-5">
                  <div className="text-sm text-slate-500">Base includes</div>
                  <div className="mt-4 space-y-3">
                    {included.map((item) => (
                      <div key={item} className="flex items-start gap-3 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 text-slate-900" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 md:p-8">
              <div className="flex items-center gap-2 text-slate-500">
                <ClipboardList className="h-4 w-4" /> Business specifications
              </div>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight">Describe to us the website you want</h3>

              <div className="mt-6 grid gap-3">
                <Input
                  value={businessSpecs.name}
                  onChange={(e) => setBusinessSpecs((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Your name"
                  className="border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
                />
                <Input
                  value={businessSpecs.email}
                  onChange={(e) => setBusinessSpecs((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="Your email"
                  type="email"
                  className="border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
                />
                <Input
                  value={businessSpecs.industry}
                  onChange={(e) => setBusinessSpecs((prev) => ({ ...prev, industry: e.target.value }))}
                  placeholder="Business type or industry"
                  className="border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
                />
                <Input
                  value={businessSpecs.style}
                  onChange={(e) => setBusinessSpecs((prev) => ({ ...prev, style: e.target.value }))}
                  placeholder="Preferred style (modern, luxury, bold, minimal...)"
                  className="border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
                />
                <Input
                  value={businessSpecs.pages}
                  onChange={(e) => setBusinessSpecs((prev) => ({ ...prev, pages: e.target.value }))}
                  placeholder="Needed pages or sections"
                  className="border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
                />
                <Textarea
                  value={businessSpecs.notes}
                  onChange={(e) => setBusinessSpecs((prev) => ({ ...prev, notes: e.target.value }))}
                  placeholder="Extra specifications, inspirations, or business goals"
                  className="min-h-[120px] border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
                />
              </div>

              <div className="mt-6 space-y-3">
                <div
                  className={`rounded-xl border px-4 py-3 text-sm ${
                    isSpecsComplete
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-slate-50 text-slate-500"
                  }`}
                >
                  {isSpecsComplete
                    ? "All required fields are complete. This is ready to be sent into a secure checkout flow."
                    : "Fill out every field to unlock secure payment."}
                </div>

                <Button
                  type="button"
                  onClick={handleCheckout}
                  disabled={!isSpecsComplete || isRedirectingToCheckout}
                  className={`w-full rounded-2xl px-6 py-3 ${
                    isSpecsComplete
                      ? "bg-orange-500 text-white hover:bg-orange-600"
                      : "bg-slate-200 text-slate-500 hover:bg-slate-200"
                  }`}
                >
                  {isRedirectingToCheckout
                    ? "Redirecting to Stripe..."
                    : isSpecsComplete
                      ? "Continue to secure payment"
                      : "Continue to payment"}
                </Button>

                {checkoutError ? <p className="text-sm text-red-600">{checkoutError}</p> : null}

                <p className="text-xs text-slate-500">
                  We’ll stay in contact with you for additional specifications and examples before transferring ownership.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(249,115,22,0.16),transparent_28%),radial-gradient(circle_at_80%_12%,rgba(34,211,238,0.18),transparent_24%),linear-gradient(180deg,#f8fbff_0%,#eff6ff_34%,#fff7ed_72%,#f8fafc_100%)]" />
      <div className="absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.95),transparent_35%),radial-gradient(circle_at_75%_10%,rgba(255,255,255,0.6),transparent_30%)]" />
      <div className="relative mx-auto flex min-h-screen w-[92%] max-w-6xl flex-col justify-center py-16">
        <div className="max-w-3xl">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <Badge className="border-0 bg-white px-3 py-1 text-slate-800 shadow-sm">MKASite</Badge>
          </div>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-slate-900 md:text-7xl">Websites that Win</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
            Websites built to convert visitors into customers, look professional yet simple, and with a fast paced lead generation system, so your business can grow fast and efficiently.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button className="rounded-2xl bg-white px-6 py-3 text-black hover:bg-white/90">
              <ScrollToIncludedLink label="Build My Website" withIcon />
            </Button>
          </div>

          <h2 className="mt-10 text-xl font-semibold text-slate-900">What We Can Do</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-4 text-slate-900">
              <LayoutTemplate className="h-5 w-5" />
              <div className="mt-3 font-medium">A design that makes your business stand out</div>
              <div className="mt-1 text-sm text-slate-600">Clean, modern, and built to impress your customers.</div>
            </div>
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-4 text-slate-900">
              <Rocket className="h-5 w-5" />
              <div className="mt-3 font-medium">Get your website fast</div>
              <div className="mt-1 text-sm text-slate-600">Your site will be ready in about 3 days so you can start getting customers.</div>
            </div>
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-4 text-slate-900">
              <Globe className="h-5 w-5" />
              <div className="mt-3 font-medium">Built to get you customers</div>
              <div className="mt-1 text-sm text-slate-600">Designed to turn visitors into real inquiries and sales.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto flex w-[92%] max-w-6xl flex-col gap-4 border-t border-slate-200 py-10 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
      <div>© 2026 MKASite. Fast custom websites for real businesses.</div>
      <div className="flex items-center gap-2">
        <Mail className="h-4 w-4" />
        <span>Built for fast new business website launches</span>
      </div>
    </footer>
  );
}

export default function MKASiteLandingPage() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    const handleLeave = () => {
      mouseX.set(-200);
      mouseY.set(-200);
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseout", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseout", handleLeave);
    };
  }, [mouseX, mouseY]);

  const spotlightMask = useMotionTemplate`radial-gradient(180px 180px at ${mouseX}px ${mouseY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.98) 18%, rgba(0,0,0,0.72) 38%, rgba(0,0,0,0.18) 58%, rgba(0,0,0,0) 72%)`;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#f8fbff_0%,#eff6ff_32%,#fff7ed_70%,#f8fafc_100%)] text-slate-900">
      <div className="pointer-events-none absolute inset-0 z-0 opacity-20" style={computerPattern} />
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-95"
        style={{
          ...computerPattern,
          backgroundBlendMode: "screen",
          filter: "drop-shadow(0 0 8px rgba(148,163,184,0.9)) drop-shadow(0 0 16px rgba(255,255,255,0.75))",
          WebkitMaskImage: spotlightMask,
          maskImage: spotlightMask,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
        }}
      />

      <div className="relative z-10">
        <Hero />
        <ExplodingWebsiteVisual />
        <PricingCalculator />

        <section className="mx-auto w-[92%] max-w-6xl py-10">
          <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-r from-orange-100 via-white to-cyan-50 p-8 text-slate-900 shadow-2xl">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <Badge className="border-0 bg-white text-slate-900">Why MKASite</Badge>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">We care about what your business needs.</h2>
                <p className="mt-4 max-w-2xl text-slate-600">
                  You need a website that looks professional, builds trust, and turns visitors into real customers. MKASite focuses on what matters most to your business—clear messaging, strong design, and a fast launch so you can start growing right away.
                </p>
              </div>
              <Button className="rounded-2xl bg-white px-6 py-3 text-black hover:bg-white/90">
                <ScrollToIncludedLink label="Get Your Website Started" />
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
