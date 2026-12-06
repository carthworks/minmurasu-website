import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FinalCTA from "@/components/sections/FinalCTA";
import {
  ProductFlowDiagram,
  ScoreMock,
  ChatMock,
  DeskMock,
} from "@/components/illustrations/ProductMocks";
import { siteConfig } from "@/lib/site-config";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  SearchCheck,
  MessageSquare,
  KanbanSquare,
  Globe,
  MousePointerClick,
  UserCheck,
  FileBarChart,
  RefreshCcw,
  Link2,
  KeyRound,
} from "lucide-react";

const title = "Products | How Murasu Score, FlowReach AI & Murasu Desk Work Together";
const description =
  "See how MIN MURASU's three products connect — Murasu Score finds what stops customers finding you, FlowReach AI turns WhatsApp enquiries into qualified leads, and Murasu Desk keeps every lead, approval and invoice in one portal. Plus exactly what you receive.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/products" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "MIN MURASU",
    url: "https://www.minmurasu.digital/products",
    title,
    description,
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: title }],
  },
};

/* ------------------------------------------------------------------ */
/* 1. The journey: one customer moving through all three products       */
/* ------------------------------------------------------------------ */
const journey = [
  { icon: SearchCheck, product: "Murasu Score", tone: "blue", title: "Find the gaps", text: "95 checks show why Google and AI tools miss you." },
  { icon: Globe, product: "Fixes go live", tone: "slate", title: "Get found", text: "SEO, speed and tracking fixed. A WhatsApp button that works." },
  { icon: MessageSquare, product: "FlowReach AI", tone: "green", title: "Reply in 3 seconds", text: "Price list sent, questions asked, lead scored — automatically." },
  { icon: UserCheck, product: "FlowReach AI", tone: "green", title: "Your team takes over", text: "Hot leads land in a shared inbox for a human reply." },
  { icon: KanbanSquare, product: "Murasu Desk", tone: "orange", title: "Never lose a lead", text: "Pipeline, approvals and ₹ invoices in one portal." },
  { icon: RefreshCcw, product: "The loop", tone: "slate", title: "Measure & improve", text: "Monthly report, re-score, better funnel. Repeat." },
];

const toneClasses: Record<string, string> = {
  blue: "text-[#0082CA] bg-sky-50 border-sky-200",
  green: "text-emerald-700 bg-emerald-50 border-emerald-200",
  orange: "text-[#F58220] bg-orange-50 border-orange-200",
  slate: "text-[#0D2040] bg-slate-100 border-slate-200",
};

/* ------------------------------------------------------------------ */
/* 3. Deliverables — taken from each product page; keep them in sync     */
/* ------------------------------------------------------------------ */
type Tier = { name: string; price: string; items: string[]; featured?: boolean };

const deliverables: {
  id: string;
  stage: string;
  name: string;
  icon: typeof SearchCheck;
  tone: string;
  oneLine: string;
  href: string;
  tiers: Tier[];
  note?: string;
  mock: "score" | "chat" | "desk";
}[] = [
  {
    id: "murasu-score",
    stage: "01 · FIND",
    name: "Murasu Score",
    icon: SearchCheck,
    tone: "blue",
    oneLine: "Know exactly why customers can't find you — before you spend on ads.",
    href: "/murasu-score",
    mock: "score",
    tiers: [
      {
        name: "Free Murasu Score",
        price: "Free",
        items: [
          "Overall 0–100 grade & 12 area grades",
          "Top high-priority issues at a glance",
          "Results in about 15 seconds, no signup",
        ],
      },
      {
        name: "Full Audit + Strategy",
        price: "On request",
        featured: true,
        items: [
          "Branded PDF report covering all 95 checks",
          "AI visibility (GEO) & competitor comparison",
          "Prioritised fix list & 90-day roadmap",
          "1-on-1 walkthrough call with our team",
        ],
      },
      {
        name: "Audit + Implementation",
        price: "Custom quote",
        items: [
          "Everything in Full Audit + Strategy",
          "We implement the technical, SEO & GEO fixes",
          "GA4 conversion tracking & lead-capture setup",
          "Re-audit to prove the score uplift",
        ],
      },
    ],
  },
  {
    id: "flowreach-ai",
    stage: "02 · CONVERT",
    name: "FlowReach AI",
    icon: MessageSquare,
    tone: "green",
    oneLine: "Turn every WhatsApp enquiry into a qualified lead, day or night.",
    href: "/services/ai-business-automation",
    mock: "chat",
    tiers: [
      {
        name: "Starter Flow",
        price: "Scoped on a call",
        items: [
          "1 official WhatsApp number connected",
          "1 customised sales funnel for your industry",
          "Instant replies, buttons & PDF delivery",
          "Shared inbox & human takeover",
          "Automated follow-up & STOP compliance",
        ],
      },
      {
        name: "Growth Automation",
        price: "Scoped on a call",
        featured: true,
        items: [
          "Everything in Starter Flow",
          "Multiple workflows & industry templates",
          "Real-time Murasu Desk & webhook lead sync",
          "Lead scoring, pipeline & client portal login",
          "Monthly funnel optimisation",
        ],
      },
      {
        name: "Enterprise Managed",
        price: "Scoped on a call",
        items: [
          "Everything in Growth Automation",
          "CRM & Google Sheets / n8n webhook sync",
          "Multi-branch / multi-agent routing",
          "Custom Meta templates & campaign management",
          "Dedicated automation strategist",
        ],
      },
    ],
    note: "Part of the AI & WhatsApp Automation plan (from ₹89,999/month + GST). One-time onboarding & setup included. Meta WhatsApp conversation fees are billed at actuals with no markup.",
  },
  {
    id: "murasu-desk",
    stage: "03 · RETAIN",
    name: "Murasu Desk",
    icon: KanbanSquare,
    tone: "orange",
    oneLine: "Leads, approvals, invoices and reports in one portal you log in to.",
    href: "/crm",
    mock: "desk",
    tiers: [
      {
        name: "What you see inside",
        price: "Your portal",
        featured: true,
        items: [
          "Leads & pipeline, from first message to signed deal",
          "One-tap approvals with a timestamped record",
          "Projects & deliverables: what's due or waiting",
          "Invoices & payments in ₹, plus GST",
          "WhatsApp enquiries captured into the pipeline",
          "Branded monthly PDF reports & AI assistant",
        ],
      },
      {
        name: "Running an agency?",
        price: "From ₹3,999/mo + GST",
        items: [
          "White-label it under your own logo & colours",
          "Your clients log in to your software",
          "Client data kept apart in the database",
          "Done-for-you setup & client import",
        ],
      },
    ],
    note: "Business clients on FlowReach AI Growth Automation get portal login as part of that plan. Agencies can license Murasu Desk on its own — see the Starter, Growth and Agency Pro plans.",
  },
];

/* ------------------------------------------------------------------ */
/* 4. Everything a client receives, in one list                          */
/* ------------------------------------------------------------------ */
const youReceive = [
  { icon: FileBarChart, text: "A baseline Murasu Score and a prioritised fix list" },
  { icon: Globe, text: "Website, SEO, GEO and tracking fixes (when we implement)" },
  { icon: MessageSquare, text: "Your own official WhatsApp number running an automated funnel" },
  { icon: UserCheck, text: "Shared inbox access for your team to take over hot leads" },
  { icon: KanbanSquare, text: "A portal login with your leads, approvals and invoices" },
  { icon: RefreshCcw, text: "Monthly reports and a re-score to prove progress" },
  { icon: KeyRound, text: "Every account — domain, Google, Meta, WhatsApp — stays in your name" },
];

/* ------------------------------------------------------------------ */
/* 5. Where to start                                                    */
/* ------------------------------------------------------------------ */
const startHere = [
  {
    situation: "“I don't know why my website isn't bringing enquiries.”",
    pick: "Start with Murasu Score",
    href: siteConfig.cta.seoAuditTool.href,
    external: true,
    cta: "Run the free audit",
  },
  {
    situation: "“People message us, but replies are slow and leads slip away.”",
    pick: "Start with FlowReach AI",
    href: "/services/ai-business-automation",
    cta: "See FlowReach AI",
  },
  {
    situation: "“I run an agency and need one place for clients, approvals and billing.”",
    pick: "Start with Murasu Desk",
    href: "/crm",
    cta: "See Murasu Desk",
  },
];

export default function ProductsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-[#F0F8FF] via-white to-white border-b border-slate-100">
        <Container className="max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#BAE6FD] shadow-2xs text-xs font-extrabold uppercase tracking-wider text-[#0D2040] mb-5">
            <Link2 className="w-3.5 h-3.5 text-[#F58220]" />
            Find → Convert → Retain
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0D2040] tracking-tight mb-4 leading-tight">
            Three tools. One connected system for getting and keeping customers.
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl mx-auto mb-8">
            Get found. Reply in seconds. Never lose a lead. Here&apos;s how it
            works — and exactly what you receive.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button href={siteConfig.cta.audit.href} variant="orange" size="lg" className="w-full sm:w-auto font-bold">
              Get My Free Digital Audit
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button href={siteConfig.cta.primary.href} variant="outline" size="lg" className="w-full sm:w-auto bg-white">
              Book a 30-min Call
            </Button>
          </div>
          <nav aria-label="Jump to" className="mt-8 flex flex-wrap justify-center gap-2 text-xs font-bold">
            {[
              ["#how-it-connects", "How it connects"],
              ["#deliverables", "What you get"],
              ["#start-here", "Where to start"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[#0D2040] hover:border-[#0082CA] hover:text-[#0082CA] transition-colors">
                {label}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      {/* Journey */}
      <section id="how-it-connects" className="scroll-mt-24 py-16 lg:py-20 bg-white">
        <Container>
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0082CA] block mb-2">
              How it connects
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0D2040] tracking-tight mb-3">
              Follow one customer from Google search to signed deal.
            </h2>

          </div>

          <div className="mb-14 rounded-3xl bg-gradient-to-b from-[#F0F8FF] to-white border border-slate-200 p-6 sm:p-10">
            <ProductFlowDiagram />
          </div>

          <ol className="grid grid-cols-2 lg:grid-cols-6 gap-3">
            {journey.map((step, i) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col items-start">
                  <span className="flex items-center gap-2 mb-3">
                    <span className={`w-9 h-9 rounded-xl border flex items-center justify-center ${toneClasses[step.tone]}`}>
                      <Icon className="w-4.5 h-4.5" />
                    </span>
                    <span className="text-[11px] font-mono font-bold text-slate-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <h3 className="text-sm font-black text-[#0D2040] mb-1">{step.title}</h3>
                  <p className="text-xs text-[#475569] leading-relaxed">{step.text}</p>
                </li>
              );
            })}
          </ol>

        </Container>
      </section>

      {/* Deliverables */}
      <section id="deliverables" className="scroll-mt-24 py-16 lg:py-20 bg-[#FAFBFD] border-y border-slate-200/70">
        <Container>
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0082CA] block mb-2">
              What you get
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0D2040] tracking-tight mb-3">
              Exactly what you receive from each product.
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Pick one product or combine all three. Final scope and price are
              confirmed after your free audit.
            </p>
          </div>

          <div className="space-y-10">
            {deliverables.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.id} id={p.id} className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-6">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${toneClasses[p.tone]}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono font-extrabold text-slate-400">{p.stage}</span>
                        <h3 className="text-xl sm:text-2xl font-black text-[#0D2040]">{p.name}</h3>
                        <p className="text-sm text-[#475569]">{p.oneLine}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-center gap-3 shrink-0">
                      {p.mock === "score" && <ScoreMock />}
                      {p.mock === "chat" && <ChatMock />}
                      {p.mock === "desk" && <DeskMock />}
                      <Link href={p.href} className="inline-flex items-center gap-1 text-sm font-bold text-[#0082CA] hover:text-[#F58220]">
                        Full details <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  <div className={`grid grid-cols-1 gap-4 ${p.tiers.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
                    {p.tiers.map((t) => (
                      <div
                        key={t.name}
                        className={`rounded-2xl p-5 border ${t.featured ? "border-[#0082CA]/40 bg-[#F0F8FF]" : "border-slate-200 bg-slate-50/50"}`}
                      >
                        <div className="flex items-baseline justify-between gap-2 mb-3">
                          <h4 className="text-sm font-black text-[#0D2040]">{t.name}</h4>
                          <span className="text-xs font-bold text-[#F58220] text-right">{t.price}</span>
                        </div>
                        <ul className="space-y-2">
                          {t.items.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm text-[#334155]">
                              <CheckCircle2 className="w-4 h-4 text-[#0082CA] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {p.note && <p className="mt-4 text-xs text-slate-500 leading-relaxed">{p.note}</p>}
                </div>
              );
            })}
          </div>

          {/* Everything in one list */}
          <div className="mt-12 rounded-3xl border border-[#F58220]/30 bg-orange-50/40 p-6 sm:p-8">
            <h3 className="text-lg sm:text-xl font-black text-[#0D2040] mb-5">
              With all three working together, you receive:
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {youReceive.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 text-sm font-semibold text-[#0D2040]">
                  <span className="w-8 h-8 rounded-lg bg-white border border-orange-200 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#F58220]" />
                  </span>
                  <span className="pt-1.5">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Where to start */}
      <section id="start-here" className="scroll-mt-24 py-16 lg:py-20 bg-white">
        <Container>
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0082CA] block mb-2">
              Where to start
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0D2040] tracking-tight">
              You don&apos;t need all three on day one.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {startHere.map((s) => (
              <div key={s.pick} className="rounded-2xl border border-slate-200 p-6 flex flex-col">
                <p className="text-sm italic text-[#475569] flex-1">{s.situation}</p>
                <p className="mt-4 text-base font-black text-[#0D2040]">{s.pick}</p>
                {s.external ? (
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#0082CA] hover:text-[#F58220]">
                    {s.cta} <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link href={s.href} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#0082CA] hover:text-[#F58220]">
                    {s.cta} <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-[#475569] flex items-center gap-2">
            <MousePointerClick className="w-4 h-4 text-[#F58220]" />
            Not sure? The free audit tells you which one will make the biggest difference first.
          </p>
        </Container>
      </section>

      <FinalCTA />
    </div>
  );
}
