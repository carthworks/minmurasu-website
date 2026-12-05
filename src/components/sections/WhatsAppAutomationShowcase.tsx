"use client";

import React, { useState } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { ProtectedWhatsApp } from "@/components/ui/ProtectedContact";
import { siteConfig, getFaqSchema } from "@/lib/site-config";
import {
  ArrowRight,
  Bot,
  Briefcase,
  Building2,
  CalendarCheck,
  Check,
  CheckCheck,
  CheckCircle2,
  Clock,
  Factory,
  GraduationCap,
  Layers,
  Lock,
  MessageSquare,
  PackageCheck,
  RefreshCw,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Users,
  Webhook,
  Zap,
} from "lucide-react";

type ScenarioId = "cod" | "cart" | "clinic" | "lead";

interface ChatMessage {
  sender: "bot" | "user";
  time: string;
  title?: string;
  body: string;
  footer?: string;
  buttons?: { label: string; action: "confirm" | "alt" }[];
}

interface Scenario {
  id: ScenarioId;
  tabLabel: string;
  badge: string;
  triggerLabel: string;
  contactName: string;
  contactSubtitle: string;
  initialMessages: ChatMessage[];
  confirmReply: { userText: string; botText: string };
  altReply: { userText: string; botText: string };
}

const SCENARIOS: Scenario[] = [
  {
    id: "lead",
    tabLabel: "Lead Reply",
    badge: "Any Business · Instant Reply",
    triggerLabel: "Trigger: Website Form / Meta Lead Ad",
    contactName: "Your Business · Official",
    contactSubtitle: "WhatsApp Business Account",
    initialMessages: [
      {
        sender: "bot",
        time: "02:14 PM",
        title: "Thanks for your enquiry!",
        body: "Hi Ramesh, we received your enquiry from our website.\n\nWould you like our price list now, or a quick call with our team today?",
        footer: "Lead saved to your CRM",
        buttons: [
          { label: "Send Price List", action: "confirm" },
          { label: "Book a Call", action: "alt" },
        ],
      },
    ],
    confirmReply: {
      userText: "Send Price List",
      botText:
        "Here's our latest price list (PDF). Our team has been alerted with your details — reply here anytime with questions.",
    },
    altReply: {
      userText: "Book a Call",
      botText:
        "Sure — our next free call slots are today 4:00 PM or tomorrow 11:00 AM. Tap a time and we'll confirm it on WhatsApp.",
    },
  },
  {
    id: "cod",
    tabLabel: "COD Confirm",
    badge: "E-Commerce · RTO Reduction",
    triggerLabel: "Trigger: New COD Order #MM-4821",
    contactName: "Your Store · Official",
    contactSubtitle: "WhatsApp Business Account",
    initialMessages: [
      {
        sender: "bot",
        time: "10:02 AM",
        title: "Order #MM-4821 Received",
        body: "Hi Arjun, thanks for ordering the Cotton Kurta Set (₹1,899 · Cash on Delivery).\n\nTap below to confirm your address so we can dispatch today.",
        footer: "Automated via WhatsApp Business API",
        buttons: [
          { label: "Confirm Order", action: "confirm" },
          { label: "Change Address", action: "alt" },
        ],
      },
    ],
    confirmReply: {
      userText: "Confirm Order",
      botText:
        "Confirmed! Order #MM-4821 is now marked Ready to Ship in your store. We'll send your live tracking link here as soon as the courier picks it up.",
    },
    altReply: {
      userText: "Change Address",
      botText:
        "No problem — reply with your updated street address and PIN code, and our dispatch team will update Order #MM-4821 before packing.",
    },
  },
  {
    id: "cart",
    tabLabel: "Cart Recovery",
    badge: "E-Commerce · Revenue Recovery",
    triggerLabel: "Trigger: Checkout Abandoned (30 min)",
    contactName: "Your Store · Official",
    contactSubtitle: "WhatsApp Business Account",
    initialMessages: [
      {
        sender: "bot",
        time: "04:18 PM",
        title: "You left 1 item in your cart",
        body: "Hi Priya, your Cold-Pressed Oil Combo (₹1,250) is still reserved in your cart.\n\nComplete checkout in 1 tap or ask us anything about delivery times in Chennai & Coimbatore.",
        footer: "Opted-in checkout reminder",
        buttons: [
          { label: "Complete Checkout", action: "confirm" },
          { label: "Ask a Question", action: "alt" },
        ],
      },
    ],
    confirmReply: {
      userText: "Complete Checkout",
      botText:
        "Here is your pre-filled checkout link with your items saved. Your order ships same-day for orders placed before 5 PM.",
    },
    altReply: {
      userText: "Ask a Question",
      botText:
        "Happy to help! Reply with your question and our AI assistant will answer right away — or connect you to our team.",
    },
  },
  {
    id: "clinic",
    tabLabel: "Clinic Booking",
    badge: "Healthcare · Cut No-Shows",
    triggerLabel: "Trigger: 24h Appointment Reminder",
    contactName: "City Care Clinic",
    contactSubtitle: "WhatsApp Business Account",
    initialMessages: [
      {
        sender: "bot",
        time: "09:00 AM",
        title: "Appointment Reminder",
        body: "Hello Karthik, reminder for your consultation tomorrow at 11:30 AM (RS Puram branch).\n\nPlease confirm your slot or reschedule in one tap.",
        footer: "Reply STOP to opt out",
        buttons: [
          { label: "Confirm Visit", action: "confirm" },
          { label: "Reschedule Slot", action: "alt" },
        ],
      },
    ],
    confirmReply: {
      userText: "Confirm Visit",
      botText:
        "Thank you! Your 11:30 AM slot is confirmed. We've updated reception and will share our Google Maps location 2 hours before your visit.",
    },
    altReply: {
      userText: "Reschedule Slot",
      botText:
        "Sure — tomorrow's open slots are 4:00 PM or 5:30 PM. Reply with your preferred time and we'll move your booking automatically.",
    },
  },
];

const WORKFLOW_CARDS = [
  {
    icon: PackageCheck,
    tag: "E-Commerce",
    title: "Instant Order & COD Confirmations",
    description:
      "Send personalized WhatsApp confirmations the second an order is placed. Verify Cash-on-Delivery buyers with one-tap Confirm/Cancel buttons to cut Return-to-Origin (RTO) losses.",
  },
  {
    icon: ShoppingBag,
    tag: "Conversion",
    title: "Abandoned Cart Recovery",
    description:
      "Automatically message opted-in shoppers who drop off at checkout with their saved cart link and a direct reply path — recovering orders that email reminders miss.",
  },
  {
    icon: Truck,
    tag: "Post-Purchase",
    title: "Live Shipping & Status Updates",
    description:
      "Trigger real-time dispatch, courier tracking, out-for-delivery, and invoice PDF notifications automatically from Shopify, WooCommerce, Shiprocket, or your ERP.",
  },
  {
    icon: CalendarCheck,
    tag: "Clinics & Services",
    title: "Appointment Reminders & Rescheduling",
    description:
      "Confirm bookings immediately and send 24-hour and 2-hour WhatsApp reminders with one-tap reschedule buttons so calendars stay full and reception spends less time calling.",
  },
  {
    icon: Bot,
    tag: "AI + CRM",
    title: "24/7 AI Lead Qualification & Routing",
    description:
      "Reply to website, Google Ads, and Meta Lead Form enquiries within seconds — then qualify intent, tag the lead in your CRM, and alert sales. The AI answers only from your approved prices and documents, and hands over to your team when unsure.",
  },
  {
    icon: Users,
    tag: "Team Ops",
    title: "Compliant Broadcasts & Shared Inbox",
    description:
      "Run Meta-approved repeat-order or seasonal campaigns to opted-in lists, with instant human handover into a shared team inbox whenever a buyer asks a custom question.",
  },
];

const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Event Trigger",
    subtitle: "Store, form, ad lead, or booking",
    description:
      "A customer places an order, submits your website form, replies to an ad, or books a slot. Your system notifies the workflow instantly — no manual exports.",
    sample: "Example: New enquiry or order → WhatsApp flow starts",
    icon: Webhook,
  },
  {
    step: "02",
    title: "Template & AI Logic",
    subtitle: "Meta-approved templates + verified facts",
    description:
      "Our automation workflow checks opt-in consent, maps order or enquiry fields into your approved WhatsApp template, and applies strict business rules.",
    sample: "Example: Opt-in checked → approved template filled with name & details",
    icon: Layers,
  },
  {
    step: "03",
    title: "WhatsApp Delivery & CRM Sync",
    subtitle: "Two-way button replies write back live",
    description:
      "The message arrives on WhatsApp within seconds. When the customer taps Confirm, Reschedule, or replies, your store, CRM, or Google Sheet updates automatically.",
    sample: "Example: Customer taps “Confirm” → CRM updated, team notified",
    icon: Send,
  },
];

const INTEGRATION_GROUPS = [
  { group: "Messaging", tools: ["WhatsApp Business Cloud API (Meta)"] },
  { group: "Commerce", tools: ["Shopify", "WooCommerce", "Shiprocket"] },
  { group: "CRM & Sheets", tools: ["Zoho CRM", "HubSpot", "LeadSquared", "Google Sheets", "Airtable"] },
  { group: "Websites & Forms", tools: ["Next.js", "WordPress", "Custom web forms"] },
  { group: "Payments", tools: ["Razorpay", "Stripe"] },
  { group: "Automation & Tracking", tools: ["n8n", "Make", "Webhooks", "GA4", "Meta Conversions API"] },
];

const INDUSTRIES = [
  { icon: ShoppingBag, name: "E-commerce & D2C", flows: "COD confirmation · Cart recovery · Shipping updates" },
  { icon: CalendarCheck, name: "Clinics & Diagnostics", flows: "Appointment reminders · Rescheduling · Report-ready alerts" },
  { icon: Building2, name: "Real Estate", flows: "Enquiry replies · Brochure delivery · Site-visit booking" },
  { icon: GraduationCap, name: "Education & Coaching", flows: "Admission enquiries · Demo-class booking · Fee reminders" },
  { icon: Briefcase, name: "Services & Local Business", flows: "Booking confirmations · Payment reminders · Review requests" },
  { icon: Factory, name: "B2B & Manufacturing", flows: "Lead qualification · Quote follow-ups · Dealer updates" },
];

const GO_LIVE_STEPS = [
  { when: "Days 1–2", title: "Discovery & Meta setup", text: "We map your triggers, verify your Meta Business account and connect your WhatsApp number." },
  { when: "Days 3–5", title: "Templates approved", text: "We write your message templates and submit them for Meta approval." },
  { when: "Days 6–10", title: "Build & test", text: "Workflows, AI answers and CRM or Sheets sync are built and tested with your team." },
  { when: "Go live", title: "Launch & handover", text: "Live on your own number, with team training and full documentation." },
];

const COMPLIANCE_POINTS = [
  { icon: CheckCircle2, title: "Opt-in only", text: "Marketing messages go only to customers who agreed to hear from you." },
  { icon: ShieldCheck, title: "STOP honoured instantly", text: "Opt-outs are recorded and respected automatically." },
  { icon: Lock, title: "Your number, your data", text: "Your WhatsApp account, templates and customer data stay under your company." },
  { icon: Users, title: "Consent records kept", text: "Consent logs and data handling designed around India's DPDP Act 2023." },
];

const PLANS = [
  {
    label: "Single Workflow",
    name: "Starter Flow",
    blurb: "Get one WhatsApp workflow live fast — lead reply, order confirmation, or appointment reminder.",
    setup: "₹14,999",
    monthly: "Optional care ₹2,999/mo",
    featured: false,
    items: [
      "Official WhatsApp Business API onboarding",
      "1 workflow, up to 3 Meta-approved templates",
      "Google Sheets or webhook sync",
      "Live in 1–2 weeks",
      "100% ownership, handover & documentation",
    ],
    cta: "Book Free 30-Min Demo",
  },
  {
    label: "Most Popular",
    name: "Growth Automation",
    blurb: "Automate your main customer journeys with an AI assistant trained on your FAQs and prices.",
    setup: "₹34,999",
    monthly: "+ ₹7,999/mo",
    featured: true,
    items: [
      "Up to 4 workflows, up to 10 templates",
      "AI assistant limited to your approved FAQs & prices",
      "Google Sheets + 1 CRM sync",
      "Human handover to your team",
      "Monthly report, fixes & template updates",
    ],
    cta: "Book Free 30-Min Demo",
  },
  {
    label: "Done For You",
    name: "Managed Automation",
    blurb: "We run and improve your WhatsApp automation and campaigns every month.",
    setup: "From ₹49,999",
    monthly: "+ from ₹24,999/mo",
    featured: false,
    items: [
      "Unlimited workflows & templates",
      "AI assistant with monthly tuning",
      "Custom CRM & system integrations (scoped)",
      "Opt-in campaigns planned & run for you",
      "Fortnightly optimisation reviews",
    ],
    cta: "Talk to Us",
  },
];

const AUTOMATION_FAQS = [
  {
    q: "Do you use the official Meta WhatsApp Business API?",
    a: "Yes. We build only on the official Meta WhatsApp Business Cloud API (or approved BSPs), with Meta-approved templates and explicit opt-in consent — never unofficial tools that risk getting your number banned.",
  },
  {
    q: "What does WhatsApp itself charge per message?",
    a: "Meta charges per delivered message, based on the message type and the customer's country. Marketing messages cost more than utility messages such as order or appointment updates. Meta bills these fees directly to your own account; we share an estimate for your volumes during the demo.",
  },
  {
    q: "Can the AI assistant make up answers or quote wrong prices?",
    a: "It is designed not to. The AI answers only from your approved knowledge base and price list. Anything it cannot answer confidently — custom pricing, medical advice, unusual requests — is handed over to your team.",
  },
  {
    q: "How long does setup take?",
    a: "Most single workflows go live in 1–2 weeks. The main wait is Meta's review of your business account and message templates.",
  },
  {
    q: "Can we connect this to Shopify, WooCommerce, Zoho, or our existing website?",
    a: "Yes. Any platform that supports webhooks or REST APIs — including Shopify, WooCommerce, Next.js, WordPress, Zoho CRM, HubSpot, LeadSquared, and Google Sheets — can trigger and receive two-way WhatsApp updates.",
  },
  {
    q: "Do the messages work in Tamil and other languages?",
    a: "Yes. Templates and AI replies can be set up in English, Tamil, and other languages WhatsApp supports.",
  },
  {
    q: "Can I keep using the WhatsApp Business app on my phone?",
    a: "In many cases, yes. Meta's coexistence option lets an existing WhatsApp Business app number connect to the API while you keep chatting from the app. We confirm eligibility for your number during setup.",
  },
  {
    q: "What if WhatsApp limits or blocks my number?",
    a: "Limits usually follow spam reports. We protect your number with opt-in-only lists, sending caps, quiet hours, and quality-rating checks, and pause campaigns if quality drops.",
  },
  {
    q: "Who owns the WhatsApp Business Account, number, and workflows?",
    a: "You do. Your Meta Business Manager, WhatsApp number, approved templates, and automation workflows are set up under your company's ownership with full documentation and team handover.",
  },
  {
    q: "Is there a lock-in contract?",
    a: "No. Because you own the account, number, templates, and workflows, you can move or stop at any time.",
  },
];

const FAQ_SCHEMA = getFaqSchema(AUTOMATION_FAQS.map((f) => ({ question: f.q, answer: f.a })));

export default function WhatsAppAutomationShowcase() {
  const [activeScenarioId, setActiveScenarioId] = useState<ScenarioId>("lead");
  const [selectedAction, setSelectedAction] = useState<"confirm" | "alt" | null>(null);
  const [activePipelineStep, setActivePipelineStep] = useState(0);

  const scenario =
    SCENARIOS.find((s) => s.id === activeScenarioId) ?? SCENARIOS[0];

  const switchScenario = (id: ScenarioId) => {
    setActiveScenarioId(id);
    setSelectedAction(null);
  };

  const activeReply =
    selectedAction === "confirm"
      ? scenario.confirmReply
      : selectedAction === "alt"
        ? scenario.altReply
        : null;

  return (
    <div>
      {/* 1. Hero Section with Live Interactive WhatsApp Simulator */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F0F8FF] via-white to-white pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-slate-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-extrabold text-emerald-800">
                <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                <span>WhatsApp Business API · AI Workflow Automation</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0D2040] tracking-tight leading-[1.1]">
                Automate Every WhatsApp Enquiry, Confirmation &amp; Follow-Up.
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
                Reply to every enquiry within seconds, confirm orders and appointments,
                send reminders, and follow up automatically — on the official WhatsApp
                Business API, connected to your website, store, and CRM.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Button href="/book" variant="orange" size="lg" className="justify-center">
                  <span>Book Free 30-Min Demo</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
                <ProtectedWhatsApp
                  source="ai_automation_hero"
                  message={siteConfig.whatsapp.messages.service(
                    "WhatsApp & AI Business Automation"
                  )}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm px-6 py-3.5 transition-colors shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </ProtectedWhatsApp>
              </div>

              {/* Grounded Trust Pillars */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-200/80">
                {[
                  { icon: ShieldCheck, label: "Official Meta API" },
                  { icon: Clock, label: "Instant Replies" },
                  { icon: Zap, label: "CRM & Sheets Sync" },
                  { icon: CheckCircle2, label: "100% Ownership" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-2 text-xs font-bold text-[#0D2040]"
                    >
                      <Icon className="w-4 h-4 text-[#0082CA] shrink-0" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Interactive Phone Preview */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-xl">
                {/* Scenario Switcher */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                    Interactive Preview · Tap a flow
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedAction(null)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0082CA] hover:text-[#0D2040] cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Reset
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mb-4">
                  {SCENARIOS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => switchScenario(s.id)}
                      className={`rounded-xl px-2.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                        activeScenarioId === s.id
                          ? "bg-[#0D2040] text-white shadow-xs"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {s.tabLabel}
                    </button>
                  ))}
                </div>

                {/* Trigger Pill */}
                <div className="mb-3 flex items-center justify-between rounded-xl bg-[#F0F8FF] border border-[#BAE6FD] px-3 py-2 text-[11px]">
                  <span className="font-mono font-bold text-[#0D2040]">
                    {scenario.triggerLabel}
                  </span>
                  <span className="hidden sm:inline font-semibold text-[#0082CA]">
                    {scenario.badge}
                  </span>
                </div>

                {/* WhatsApp Chat Frame */}
                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-inner">
                  {/* WhatsApp Top Bar */}
                  <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center font-black text-xs">
                        M
                      </div>
                      <div>
                        <p className="text-xs font-bold leading-tight flex items-center gap-1">
                          {scenario.contactName}
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />
                        </p>
                        <p className="text-[10px] text-emerald-100/90">
                          {scenario.contactSubtitle}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono bg-white/15 px-2 py-0.5 rounded-full">
                      Automated
                    </span>
                  </div>

                  {/* Chat Canvas */}
                  <div className="bg-[#ECE5DD] p-4 space-y-3 min-h-[280px]">
                    {scenario.initialMessages.map((msg, i) => (
                      <div key={i} className="max-w-[90%]">
                        <div className="bg-white rounded-2xl rounded-tl-sm p-3.5 shadow-xs text-xs text-slate-800 space-y-2">
                          {msg.title && (
                            <p className="font-extrabold text-[#0D2040] text-[13px]">
                              {msg.title}
                            </p>
                          )}
                          <p className="whitespace-pre-line leading-relaxed text-slate-700">
                            {msg.body}
                          </p>
                          <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400">
                            <span>{msg.footer}</span>
                            <span>{msg.time}</span>
                          </div>
                        </div>

                        {msg.buttons && (
                          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                            {msg.buttons.map((btn) => {
                              const isPicked = selectedAction === btn.action;
                              return (
                                <button
                                  key={btn.label}
                                  type="button"
                                  onClick={() => setSelectedAction(btn.action)}
                                  className={`rounded-xl py-2 px-3 text-xs font-bold border transition-all cursor-pointer ${
                                    isPicked
                                      ? "bg-[#075E54] text-white border-[#075E54]"
                                      : "bg-white text-[#0082CA] border-slate-200 hover:bg-sky-50"
                                  }`}
                                >
                                  {btn.label}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    ))}

                    {activeReply ? (
                      <>
                        {/* Customer Tap Reply */}
                        <div className="flex justify-end">
                          <div className="bg-[#DCF8C6] rounded-2xl rounded-tr-sm px-3.5 py-2 shadow-xs text-xs text-slate-800 inline-flex items-end gap-2">
                            <span className="font-semibold">{activeReply.userText}</span>
                            <CheckCheck className="w-3.5 h-3.5 text-[#0082CA] shrink-0" />
                          </div>
                        </div>
                        {/* Instant Automated Follow-up */}
                        <div className="max-w-[90%]">
                          <div className="bg-white rounded-2xl rounded-tl-sm p-3.5 shadow-xs text-xs text-slate-700 leading-relaxed">
                            <p>{activeReply.botText}</p>
                            <div className="mt-1.5 flex items-center justify-between text-[10px] text-emerald-700 font-semibold">
                              <span className="inline-flex items-center gap-1">
                                <Check className="w-3 h-3" />
                                Synced to CRM / Store
                              </span>
                              <span className="text-slate-400 font-normal">Just now</span>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <p className="text-[11px] text-center text-slate-500 pt-2">
                        Tap a button above to test the instant two-way WhatsApp reply
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Core WhatsApp Automation Workflows */}
      <section className="py-16 sm:py-24 bg-white">
        <Container>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0082CA] block mb-2">
              Core Workflows
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight mb-3">
              Everything You Need to Confirm, Recover &amp; Convert on WhatsApp
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Ready-made workflows for the WhatsApp tasks every business repeats daily —
              from online stores and clinics to coaching centres, service firms, and B2B
              sales teams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WORKFLOW_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 hover:border-[#0082CA]/50 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-[#F0F8FF] border border-[#BAE6FD] text-[#0082CA] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600">
                        {card.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#0D2040] mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 2b. Industries */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-100">
        <Container>
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0082CA] block mb-2">
              Industries
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight mb-3">
              One Platform, Shaped Around Your Business
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Pick the workflows that fit your industry — we set them up on your own
              WhatsApp number.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <div
                  key={ind.name}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#FAFBFD] p-5"
                >
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#BAE6FD] text-[#0082CA] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#0D2040]">{ind.name}</h3>
                    <p className="mt-1 text-xs text-[#475569] leading-relaxed">{ind.flows}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3. How It Works (Interactive 3-Step Pipeline) */}
      <section className="py-16 sm:py-24 bg-[#FAFBFD] border-y border-slate-200/70">
        <Container>
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#F58220] block mb-2">
              How It Works
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight mb-3">
              From Trigger to Confirmed Customer in Seconds
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Every automation runs end-to-end with verified Meta templates, opt-in checks,
              and two-way status writebacks — zero manual copy-pasting.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {PIPELINE_STEPS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activePipelineStep === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActivePipelineStep(idx)}
                  className={`text-left rounded-3xl border p-6 sm:p-7 transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#0D2040] text-white border-[#0D2040] shadow-lg"
                      : "bg-white text-[#0D2040] border-slate-200 hover:border-[#0082CA]/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isActive
                          ? "bg-[#F58220] text-white"
                          : "bg-[#F0F8FF] text-[#0082CA]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-xs font-mono font-extrabold ${
                        isActive ? "text-[#F58220]" : "text-slate-400"
                      }`}
                    >
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                  <p
                    className={`text-xs font-semibold mb-3 ${
                      isActive ? "text-sky-200" : "text-[#0082CA]"
                    }`}
                  >
                    {item.subtitle}
                  </p>
                  <p
                    className={`text-sm leading-relaxed mb-4 ${
                      isActive ? "text-slate-200" : "text-[#475569]"
                    }`}
                  >
                    {item.description}
                  </p>
                  <p
                    className={`block rounded-xl px-3 py-2 text-xs font-semibold ${
                      isActive
                        ? "bg-white/10 text-emerald-300"
                        : "bg-slate-50 text-slate-600 border border-slate-200"
                    }`}
                  >
                    {item.sample}
                  </p>
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3b. Go-live timeline & compliance */}
      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#F58220] block mb-2">
              Typical Timeline
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight mb-3">
              Live on Your Own Number in 1–2 Weeks
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              The main wait is Meta&apos;s review of your account and templates — we handle
              the paperwork.
            </p>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GO_LIVE_STEPS.map((st, idx) => (
              <li key={st.title} className="rounded-2xl border border-slate-200 p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-7 h-7 rounded-full bg-[#0D2040] text-white text-xs font-black flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-bold text-[#F58220]">{st.when}</span>
                </div>
                <h3 className="text-sm font-bold text-[#0D2040]">{st.title}</h3>
                <p className="mt-1 text-xs text-[#475569] leading-relaxed">{st.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-7">
            <h3 className="text-base font-black text-[#0D2040] mb-4">
              Compliant by design — so your number stays healthy
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {COMPLIANCE_POINTS.map((pt) => {
                const Icon = pt.icon;
                return (
                  <div key={pt.title} className="flex items-start gap-2.5">
                    <Icon className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-[#0D2040]">{pt.title}</p>
                      <p className="text-xs text-[#475569] leading-relaxed mt-0.5">{pt.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Integrations */}
      <section className="py-14 bg-[#FAFBFD] border-y border-slate-200/70">
        <Container>
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0082CA] block mb-1.5">
              Plug Into Your Stack
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#0D2040]">
              Connects With the Tools You Already Use
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {INTEGRATION_GROUPS.map((g) => (
              <div key={g.group} className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-3">
                  {g.group}
                </p>
                <div className="flex flex-wrap gap-2">
                  {g.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-[#0D2040]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Deployment Options (Consistent with published INR pricing) */}
      <section className="py-16 sm:py-24 bg-white">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0082CA] block mb-2">
              Done-For-You Setup &amp; Scaling
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight mb-3">
              Start With One Workflow or Automate Your Full Pipeline
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              One-time setup plus a simple monthly fee. Meta&apos;s per-message WhatsApp fees
              are billed directly to your own Meta Business account at cost — no markup from us.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-3xl p-7 flex flex-col justify-between ${
                  plan.featured
                    ? "border-2 border-[#F58220] bg-[#0D2040] text-white shadow-xl"
                    : "border border-slate-200 bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider ${
                        plan.featured ? "text-sky-300" : "text-slate-500"
                      }`}
                    >
                      {plan.label}
                    </span>
                    {plan.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F58220] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                        <Sparkles className="w-3 h-3" />
                        Best Value
                      </span>
                    )}
                  </div>
                  <h3 className={`text-xl font-black mt-1 ${plan.featured ? "" : "text-[#0D2040]"}`}>
                    {plan.name}
                  </h3>
                  <p
                    className={`text-xs mt-2 leading-relaxed ${
                      plan.featured ? "text-slate-300" : "text-[#475569]"
                    }`}
                  >
                    {plan.blurb}
                  </p>
                  <p className={`mt-5 text-3xl font-black ${plan.featured ? "" : "text-[#0D2040]"}`}>
                    {plan.setup}
                    <span
                      className={`text-sm font-normal ${
                        plan.featured ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {" "}setup
                    </span>
                  </p>
                  <p
                    className={`mt-1 text-sm font-bold ${
                      plan.featured ? "text-[#F58220]" : "text-[#0082CA]"
                    }`}
                  >
                    {plan.monthly}
                  </p>
                  <ul
                    className={`mt-5 space-y-2.5 text-xs ${
                      plan.featured ? "text-slate-200" : "text-[#475569]"
                    }`}
                  >
                    {plan.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            plan.featured ? "text-[#F58220]" : "text-[#0082CA]"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7">
                  <Button
                    href="/book"
                    variant={plan.featured ? "orange" : "outline"}
                    size="md"
                    className="w-full justify-center"
                  >
                    {plan.cta}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Prices exclude 18% GST. Meta&apos;s per-message WhatsApp fees are separate and paid
            directly to Meta. Add-ons: extra workflow, extra language, or extra CRM
            integration — quoted on request.
          </p>
        </Container>
      </section>

      {/* 6. FAQs */}
      <section className="py-16 bg-slate-50 border-t border-slate-200/80">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
        />
        <Container className="max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0D2040] mb-6">
            WhatsApp &amp; AI Automation FAQs
          </h2>
          <div className="space-y-3">
            {AUTOMATION_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-slate-200 bg-white p-5 open:bg-[#F0F8FF]/40"
              >
                <summary className="cursor-pointer list-none font-bold text-[#0D2040] flex justify-between gap-4">
                  {faq.q}
                  <span
                    className="text-[#0082CA] text-xl leading-none group-open:rotate-45 transition-transform"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{faq.a}</p>
              </details>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-14 rounded-3xl bg-[#0D2040] p-8 sm:p-10 text-center text-white">
            <h2 className="text-2xl sm:text-3xl font-black mb-3">
              Ready to Automate Your WhatsApp Enquiries &amp; Confirmations?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-6">
              Book a free 30-minute demo. We&apos;ll map your exact triggers,
              templates, and CRM integration — with clear timelines and zero lock-in.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button href="/book" variant="orange" size="lg">
                <span>Book Free 30-Min Demo</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
              <ProtectedWhatsApp
                source="ai_automation_bottom_cta"
                message={siteConfig.whatsapp.messages.service(
                  "WhatsApp Business API Automation"
                )}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm px-6 py-3.5 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Test on WhatsApp</span>
              </ProtectedWhatsApp>
            </div>
            <p className="mt-5 text-xs text-slate-400">
              Also explore our{" "}
              <Link href="/services/website-landing-pages" className="text-sky-300 hover:underline">
                Website &amp; Landing Pages
              </Link>{" "}
              and{" "}
              <Link href="/chennai" className="text-sky-300 hover:underline">
                Chennai Services
              </Link>{" "}
              pages.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
