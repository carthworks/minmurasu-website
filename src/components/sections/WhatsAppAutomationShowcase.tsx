"use client";

import React, { useState } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { ProtectedWhatsApp } from "@/components/ui/ProtectedContact";
import PdfDeckSlideshow from "@/components/ui/PdfDeckSlideshow";
import { siteConfig, getFaqSchema } from "@/lib/site-config";
import {
  AlertTriangle,
  ArrowRight,
  BellRing,
  Briefcase,
  Building2,
  CalendarCheck,
  Check,
  CheckCheck,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  GitBranch,
  GraduationCap,
  Inbox,
  Layers,
  Lock,
  MessageSquare,
  PackageCheck,
  PlayCircle,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Sparkles,
  Store,
  Table2,
  Users,
  Webhook,
  Zap,
} from "lucide-react";

type ScenarioId = "lead" | "cod" | "clinic" | "realestate";

interface ChatMessage {
  sender: "bot" | "user";
  time: string;
  title?: string;
  body: string;
  attachment?: string;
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
  scoreLabel: string;
  initialMessages: ChatMessage[];
  confirmReply: { userText: string; botText: string; attachment?: string; syncNote: string };
  altReply: { userText: string; botText: string; attachment?: string; syncNote: string };
}

const SCENARIOS: Scenario[] = [
  {
    id: "lead",
    tabLabel: "Price List & Call",
    badge: "Flagship Funnel · Score 50",
    triggerLabel: "Trigger: Instagram Ad / Website Click",
    contactName: "Your Business Official",
    contactSubtitle: "WhatsApp Business Account",
    scoreLabel: "Lead Score: 50 · Hot",
    initialMessages: [
      {
        sender: "user",
        time: "10:01 AM",
        body: "Hi, saw your Instagram ad. Can you share details?",
      },
      {
        sender: "bot",
        time: "10:01 AM",
        body: "Hi Priya, thanks for your enquiry! Would you like our details now, or a quick call with our team?",
        footer: "Replied in < 3 sec · FlowReach AI",
        buttons: [
          { label: "Send Price List", action: "confirm" },
          { label: "Book a Call", action: "alt" },
        ],
      },
    ],
    confirmReply: {
      userText: "Send Price List",
      attachment: "Price-List-2026.pdf · 1.2 MB",
      botText:
        "Here are our latest packages. Ready to book a quick call? Reply with a time (e.g. Tomorrow 11 AM) and our team will confirm right here.",
      syncNote: "PDF delivered · Lead Score 50 synced to Murasu Desk",
    },
    altReply: {
      userText: "Book a Call",
      botText:
        "Great! Reply with your preferred day & time (e.g. Tomorrow 11 AM). We'll lock your slot and alert our team in Shared Inbox.",
      syncNote: "Marked Needs Reply in Shared Inbox · CRM webhook fired",
    },
  },
  {
    id: "cod",
    tabLabel: "COD Confirm",
    badge: "E-Commerce & D2C · Cut RTO",
    triggerLabel: "Trigger: New COD Order #MM-4821",
    contactName: "Your Store Official",
    contactSubtitle: "WhatsApp Business Account",
    scoreLabel: "COD Verified",
    initialMessages: [
      {
        sender: "bot",
        time: "02:14 PM",
        title: "Order #MM-4821 Received",
        body: "Hi Arjun, thanks for your COD order (₹1,899). Tap below to confirm your address for same-day dispatch — or update it in 1 tap.",
        footer: "60m auto-reminder if unanswered",
        buttons: [
          { label: "Confirm Order", action: "confirm" },
          { label: "Update Address", action: "alt" },
        ],
      },
    ],
    confirmReply: {
      userText: "Confirm Order",
      botText:
        "Confirmed! Order #MM-4821 is queued for dispatch. We'll send your tracking update here automatically once picked up.",
      syncNote: "Order tagged COD_CONFIRMED · RTO risk reduced",
    },
    altReply: {
      userText: "Update Address",
      botText:
        "Please reply with your corrected street address and PIN code — we'll update Order #MM-4821 before packing.",
      syncNote: "Address update flagged in Shared Inbox",
    },
  },
  {
    id: "clinic",
    tabLabel: "Clinic Booking",
    badge: "Clinics & Diagnostics",
    triggerLabel: "Trigger: Treatment Enquiry / QR Scan",
    contactName: "City Care Clinic",
    contactSubtitle: "WhatsApp Business Account",
    scoreLabel: "Slot Captured",
    initialMessages: [
      {
        sender: "bot",
        time: "09:10 AM",
        title: "Appointment & Fee Guide",
        body: "Hello Karthik, welcome to City Care Clinic. Would you like our treatment & fee guide PDF, or book a consultation slot?",
        footer: "Reply STOP to opt out anytime",
        buttons: [
          { label: "Get Fee Guide PDF", action: "confirm" },
          { label: "Book Consultation", action: "alt" },
        ],
      },
    ],
    confirmReply: {
      userText: "Get Fee Guide PDF",
      attachment: "Treatment-Fee-Guide.pdf · 840 KB",
      botText:
        "Shared above! Reply with your preferred visit slot (Morning / Evening) and reception will confirm immediately.",
      syncNote: "Lead logged · Reception alerted in Shared Inbox",
    },
    altReply: {
      userText: "Book Consultation",
      botText:
        "Tomorrow's open slots are 11:30 AM or 5:00 PM. Reply with your preferred time and we'll send your confirmation + reminder.",
      syncNote: "Appointment request synced to reception desk",
    },
  },
  {
    id: "realestate",
    tabLabel: "Site Visit",
    badge: "Real Estate & Builders",
    triggerLabel: "Trigger: Meta Click-to-WhatsApp Ad",
    contactName: "Prime Homes Official",
    contactSubtitle: "WhatsApp Business Account",
    scoreLabel: "BHK & Budget Qualified",
    initialMessages: [
      {
        sender: "bot",
        time: "06:42 PM",
        title: "Project Brochure & Floor Plans",
        body: "Hi Ramesh, thanks for your interest in our 3BHK Villas. Tap below to receive the brochure PDF or schedule a guided weekend site visit.",
        footer: "24/7 Instant Reply · FlowReach AI",
        buttons: [
          { label: "Send Brochure PDF", action: "confirm" },
          { label: "Book Site Visit", action: "alt" },
        ],
      },
    ],
    confirmReply: {
      userText: "Send Brochure PDF",
      attachment: "Villa-FloorPlans-2026.pdf · 2.4 MB",
      botText:
        "Brochure attached! Are you looking for a 3BHK or 4BHK unit? Share your preferred weekend slot for a guided site visit.",
      syncNote: "Brochure sent · Qualified lead pushed to CRM",
    },
    altReply: {
      userText: "Book Site Visit",
      botText:
        "We have guided site-visit slots on Saturday 11 AM and Sunday 4 PM. Reply with your choice and your advisor will confirm.",
      syncNote: "Advisor notified · Score 50 Hot Lead",
    },
  },
];

const REVENUE_LEAKS = [
  {
    num: "01",
    title: "Slow Replies Kill Buying Intent",
    description:
      "Leads messaging after 7 PM or during busy hours wait hours for a reply — by then, they have already messaged two competitors.",
  },
  {
    num: "02",
    title: "Zero Follow-Up Discipline",
    description:
      "80% of sales happen after the 2nd–4th touchpoint, yet busy sales teams rarely follow up with enquiries that stopped replying.",
  },
  {
    num: "03",
    title: "Repetitive Manual Copy-Pasting",
    description:
      "Staff waste hours every day sending the same price lists, brochures, and location pins to unqualified window-shoppers.",
  },
];

const SOLUTION_CARDS = [
  {
    icon: Zap,
    tag: "Instant Engagement",
    title: "Interactive Guided Replies",
    description:
      "Greets leads by name in under 3 seconds with tap-friendly buttons (Price List, Book a Call, Talk to Team) — zero typing friction.",
  },
  {
    icon: FileText,
    tag: "Document Delivery",
    title: "Auto-Send PDFs & Catalogues",
    description:
      "Instantly delivers your latest price list, brochure, or course syllabus PDF directly inside WhatsApp the moment a customer asks.",
  },
  {
    icon: Clock,
    tag: "Smart Nurturing",
    title: "Automated Follow-Up Timers",
    description:
      "If a prospect stops replying, FlowReach automatically sends a polite reminder after 60–120 minutes — using approved Meta templates after 24h.",
  },
  {
    icon: Webhook,
    tag: "Real-Time CRM Sync",
    title: "Instant CRM & Webhook Sync",
    description:
      "Automatically pushes qualified leads, scores, call slots, and opt-outs to Murasu Desk, HubSpot, Zoho, or n8n via signed webhooks.",
  },
  {
    icon: Inbox,
    tag: "Human Takeover",
    title: "Shared Team Inbox",
    description:
      "Customers can type “agent” anytime to reach a human. Your team replies from one shared inbox and hands back to automation with 1 click.",
  },
  {
    icon: GitBranch,
    tag: "Zero Code Edits",
    title: "Visual Workflow Editor",
    description:
      "Customize messages, buttons, scores, and follow-up timers anytime with immutable versioning and safe 1-click rollback.",
  },
];

const FOUR_STEPS = [
  {
    step: "01",
    title: "Lead Enters",
    pill: "Instagram · Google · QR",
    description:
      "Prospects click your Meta Click-to-WhatsApp Ad, Google Ad, website widget, or in-store QR code and send a message.",
  },
  {
    step: "02",
    title: "Auto-Qualify",
    pill: "Buttons · PDFs · Scoring",
    description:
      "FlowReach sends interactive buttons, delivers your PDF brochure/price list, and asks key qualifying questions automatically.",
  },
  {
    step: "03",
    title: "Smart Follow-Up",
    pill: "60m / 120m / 24h+",
    description:
      "Non-responders receive timed reminder nudges (and approved Meta templates after 24 hours) — recovering leads automatically.",
  },
  {
    step: "04",
    title: "Team Closes & CRM Sync",
    pill: "Shared Inbox · CRM Sync",
    description:
      "Qualified leads & bookings appear in your Shared Inbox and sync automatically to Murasu Desk (or n8n/Zoho/HubSpot) with 1-click chat links.",
  },
];

const INDUSTRY_PACKS = [
  {
    icon: CalendarCheck,
    industry: "Clinics & Diagnostics",
    funnel: "Appointment Booking Funnel",
    description:
      "Shares treatment & fee guides, captures consultation type and preferred visit slot, and alerts reception for instant confirmation.",
  },
  {
    icon: PackageCheck,
    industry: "E-Commerce & D2C",
    funnel: "COD Order Confirmation",
    description:
      "Slashes RTO losses with one-tap COD confirmation, address correction capture, cancellation reason logging, and 60m reminders.",
  },
  {
    icon: Building2,
    industry: "Real Estate & Builders",
    funnel: "Inquiry to Site Visit",
    description:
      "Delivers project brochures & floor plans, qualifies BHK/budget range, and schedules guided site visits with advisor alerts.",
  },
  {
    icon: GraduationCap,
    industry: "Education & Coaching",
    funnel: "Course to Counseling",
    description:
      "Sends syllabus & fee PDFs, identifies target course or exam, and books 10-minute counseling sessions with academic advisors.",
  },
  {
    icon: Briefcase,
    industry: "B2B & SaaS",
    funnel: "Lead to Demo Qualification",
    description:
      "Shares product decks, qualifies company & team size, books live demo slots, and routes high-value prospects to sales reps.",
  },
  {
    icon: Store,
    industry: "Local & Service Businesses",
    funnel: "Instant Lead Reply",
    description:
      "Our flagship starter funnel for salons, agencies, interiors, and consultants — price list delivery, call booking, and follow-up nudges.",
  },
];

const PLATFORM_MODULES = [
  {
    num: "01",
    icon: BellRing,
    badge: "Needs Reply Alerts",
    title: "Shared Inbox & Live Handover",
    description:
      "See every WhatsApp conversation in one place. Conversations needing human help are highlighted immediately. Replying pauses automation; clicking Hand back resumes it.",
  },
  {
    num: "02",
    icon: Table2,
    badge: "Auto-Scored",
    title: "Built-In Leads & Scoring Table",
    description:
      "Track every enquiry's status (Active, Handover, Done, Opted Out), funnel step, lead score, source attribution, and captured fields like preferred call slot or budget.",
  },
  {
    num: "03",
    icon: Layers,
    badge: "Versioned",
    title: "Visual Workflow Editor",
    description:
      "Switch industry templates, edit message copy, update buttons, adjust follow-up timing, and publish new versions safely — with 1-click rollback to any previous version.",
  },
  {
    num: "04",
    icon: Users,
    badge: "Live Sync + Mobile",
    title: "CRM Webhooks, Simulator & Mobile UX",
    description:
      "Push leads in real time to Murasu Desk or n8n with 1-click test delivery, preview journeys safely in Simulator, and manage chats from a mobile-ready workspace.",
  },
];

const LAUNCH_TIMELINE = [
  {
    days: "DAYS 1–2",
    title: "Discovery & Blueprint",
    description:
      "Map your offers, FAQs, price PDFs, and lead qualification questions.",
  },
  {
    days: "DAYS 3–4",
    title: "Meta API & Templates",
    description:
      "Connect official WhatsApp Cloud API and approve follow-up templates.",
  },
  {
    days: "DAYS 5–6",
    title: "Simulator QA & Training",
    description:
      "Test every button, PDF, handover, and opt-out path with your team.",
  },
  {
    days: "DAY 7",
    title: "Live Launch",
    description:
      "Connect ads & website — watch leads qualify & book automatically.",
  },
];

const AUTOMATION_FAQS = [
  {
    question: "Does FlowReach AI use the official Meta WhatsApp Cloud API?",
    answer:
      "Yes. FlowReach AI runs strictly on Meta's official WhatsApp Cloud API — never unofficial scraping tools that risk permanent number bans. The 24-hour customer service window, approved utility templates, and STOP/START opt-out rules are enforced automatically.",
  },
  {
    question: "How does human takeover work when a buyer wants to talk to our team?",
    answer:
      "Customers can tap “Talk to Team” or type “agent” anytime. The conversation is immediately highlighted in your Shared Inbox. The moment your team replies, automation pauses — and clicking Hand Back resumes the workflow in one click.",
  },
  {
    question: "Can FlowReach AI sync leads with Murasu Desk, Zoho, HubSpot, or n8n?",
    answer:
      "Yes. Qualified leads, lead scores, preferred call slots, and opt-outs are pushed in real time via HMAC-SHA256 signed webhooks to Murasu Desk, HubSpot, Zoho, Google Sheets, or n8n.",
  },
  {
    question: "How long does it take to go live, and how are Meta fees billed?",
    answer:
      "Most funnels go live within a couple of weeks of discovery, depending mainly on Meta template approval (blueprint, Meta Cloud API & template approval, simulator QA, and launch). Meta WhatsApp conversation fees are billed transparently at actuals with zero markup.",
  },
];

export default function WhatsAppAutomationShowcase() {
  const [activeScenarioId, setActiveScenarioId] = useState<ScenarioId>("lead");
  const [selectedAction, setSelectedAction] = useState<"confirm" | "alt" | null>(
    null
  );
  const [activeStep, setActiveStep] = useState(0);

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

  const faqSchema = getFaqSchema(AUTOMATION_FAQS);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* SLIDE 1 + SLIDE 4: Hero + Real-Time Interactive Simulator */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F0F8FF] via-white to-white pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-slate-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-extrabold text-emerald-800">
                <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                <span>Introducing FlowReach AI · Official Meta WhatsApp Cloud API</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0D2040] tracking-tight leading-[1.08]">
                Turn Every WhatsApp Enquiry Into a Qualified Customer —{" "}
                <span className="text-[#0082CA]">Automatically.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
                Instant 24/7 replies, interactive price lists &amp; brochures,
                automated follow-up nudges, lead scoring, and seamless human
                handover — built specifically for high-growth businesses.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Button
                  href="/book"
                  variant="orange"
                  size="lg"
                  className="justify-center"
                >
                  <span>Book Free 15-Min Live Demo</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
                <ProtectedWhatsApp
                  source="flowreach_hero"
                  message="Hello MIN MURASU, I'd like a live 15-minute walkthrough of FlowReach AI WhatsApp Automation."
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm px-6 py-3.5 transition-colors shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </ProtectedWhatsApp>
              </div>

              {/* Slide 1 Key Stats */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200/80">
                <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5 shadow-2xs">
                  <p className="text-xl sm:text-2xl font-black text-[#0D2040]">
                    &lt; 3 sec
                  </p>
                  <p className="text-[11px] text-[#475569] leading-snug mt-0.5">
                    Automated first response, 24/7
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5 shadow-2xs">
                  <p className="text-xl sm:text-2xl font-black text-[#0082CA]">
                    98%
                  </p>
                  <p className="text-[11px] text-[#475569] leading-snug mt-0.5">
                    WhatsApp open rate vs 20% email
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5 shadow-2xs">
                  <p className="text-xl sm:text-2xl font-black text-[#F58220]">
                    7 Days
                  </p>
                  <p className="text-[11px] text-[#475569] leading-snug mt-0.5">
                    Discovery to live sales funnel
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive Simulator */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                    Real-Time Customer Experience · Tap a button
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

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mb-3.5">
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

                <div className="mb-3 flex items-center justify-between rounded-xl bg-[#F0F8FF] border border-[#BAE6FD] px-3 py-2 text-[11px]">
                  <span className="font-mono font-bold text-[#0D2040]">
                    {scenario.triggerLabel}
                  </span>
                  <span className="hidden sm:inline font-semibold text-[#0082CA]">
                    {scenario.badge}
                  </span>
                </div>

                {/* WhatsApp Frame */}
                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-inner">
                  <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center font-black text-xs">
                        MM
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
                      {scenario.scoreLabel}
                    </span>
                  </div>

                  <div className="bg-[#ECE5DD] p-4 space-y-2.5 min-h-[290px]">
                    {scenario.initialMessages.map((msg, i) =>
                      msg.sender === "user" ? (
                        <div key={i} className="flex justify-end">
                          <div className="bg-[#DCF8C6] rounded-2xl rounded-tr-sm px-3.5 py-2 shadow-xs text-xs text-slate-800 max-w-[85%]">
                            <p>{msg.body}</p>
                            <span className="block text-right text-[10px] text-slate-500 mt-0.5">
                              {msg.time}
                            </span>
                          </div>
                        </div>
                      ) : (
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
                      )
                    )}

                    {activeReply ? (
                      <>
                        <div className="flex justify-end">
                          <div className="bg-[#DCF8C6] rounded-2xl rounded-tr-sm px-3.5 py-2 shadow-xs text-xs text-slate-800 inline-flex items-end gap-2">
                            <span className="font-semibold">
                              {activeReply.userText}
                            </span>
                            <CheckCheck className="w-3.5 h-3.5 text-[#0082CA] shrink-0" />
                          </div>
                        </div>
                        <div className="max-w-[90%]">
                          <div className="bg-white rounded-2xl rounded-tl-sm p-3.5 shadow-xs text-xs text-slate-700 space-y-2 leading-relaxed">
                            {activeReply.attachment && (
                              <div className="flex items-center gap-2 rounded-xl bg-slate-100 border border-slate-200 px-3 py-2 text-[11px] font-bold text-[#0D2040]">
                                <FileText className="w-4 h-4 text-[#F58220] shrink-0" />
                                <span>{activeReply.attachment}</span>
                              </div>
                            )}
                            <p>{activeReply.botText}</p>
                            <div className="pt-1 flex items-center justify-between text-[10px] text-emerald-700 font-semibold">
                              <span className="inline-flex items-center gap-1">
                                <Check className="w-3 h-3" />
                                {activeReply.syncNote}
                              </span>
                              <span className="text-slate-400 font-normal">
                                Just now
                              </span>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <p className="text-[11px] text-center text-slate-500 pt-1">
                        Tap a button above to test the instant guided reply &amp;
                        PDF delivery
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* LIVE DEMO VIDEO (536x720 portrait) + INTERACTIVE SLIDESHOW DECK */}
      <section
        id="workflow-demo"
        className="py-16 sm:py-20 bg-[#0D2040] text-white border-b border-slate-800"
      >
        <Container>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FDBA74] mb-2">
                <PlayCircle className="w-4 h-4 text-[#F58220]" />
                <span>FlowReach AI · Live Walkthrough &amp; Client Deck</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
                Watch the WhatsApp Workflow in Action
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                See an actual FlowReach AI conversation from ad click to guided
                buttons, PDF delivery, and CRM handover — or browse the 10-slide
                sales deck right in your browser.
              </p>
            </div>
            <a
              href="/docs/FlowReach-AI-Sales-Deck.pdf"
              download="FlowReach-AI-Sales-Deck.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 px-4 py-2.5 text-xs font-bold text-white transition-colors shrink-0"
            >
              <Download className="w-4 h-4 text-[#F58220]" />
              <span>Download Sales Deck (PDF)</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Portrait 536x720 Video Player */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[330px] rounded-3xl overflow-hidden border border-white/15 bg-[#08152B] shadow-2xl flex flex-col">
                <div className="relative aspect-[536/720] w-full bg-black">
                  <video
                    src="/video/flowReachAi_whatsapp-demo.mp4"
                    controls
                    preload="metadata"
                    playsInline
                    className="w-full h-full object-contain"
                  >
                    Your browser does not support embedded MP4 playback.{" "}
                    <a
                      href="/video/flowReachAi_whatsapp-demo.mp4"
                      className="underline text-[#F58220]"
                    >
                      Download the demo video
                    </a>
                    .
                  </video>
                </div>
                <div className="px-4 py-3 bg-[#12294F] border-t border-white/10 text-center">
                  <p className="text-xs font-semibold text-white">
                    FlowReach AI — WhatsApp Workflow Demo
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Official Meta Cloud API · Auto-Triage &amp; CRM Sync
                  </p>
                </div>
              </div>
            </div>

            {/* FlowReach AI Sales Deck Card */}
            <div className="lg:col-span-7 rounded-3xl border border-white/15 bg-white/5 backdrop-blur-xs p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F58220]/15 border border-[#F58220]/40 text-[#F58220] flex items-center justify-center">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-300">
                    10-Slide Interactive Presentation
                  </span>
                  <h3 className="mt-1 text-xl sm:text-2xl font-black text-white">
                    FlowReach AI Client Sales Deck
                  </h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Share with your founders or sales leads: covers the 60%+ lead
                  leak, 4-step automation flow, ready-to-launch industry templates,
                  Meta compliance &amp; AES-256 security, packages, and the
                  launch plan.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-200 pt-1">
                  {[
                    "Real-time customer experience & Score 50 alerts",
                    "6 tailored industry funnel blueprints",
                    "Meta 24h window, STOP/START & AES-256 security",
                    "Starter, Growth & Enterprise Managed packages",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <PdfDeckSlideshow
                  pdfUrl="/docs/FlowReach-AI-Sales-Deck.pdf"
                  title="FlowReach AI — Client Sales Deck"
                  downloadFileName="FlowReach-AI-Sales-Deck.pdf"
                  triggerLabel="Preview Deck in Browser"
                  triggerClassName="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F58220] hover:bg-[#e07116] text-white font-bold text-sm px-5 py-3 transition-colors shadow-lg cursor-pointer"
                />
                <a
                  href="/docs/FlowReach-AI-Sales-Deck.pdf"
                  download="FlowReach-AI-Sales-Deck.pdf"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold text-sm px-5 py-3 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SLIDE 2: The Hidden Revenue Leak */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-600">
                <AlertTriangle className="w-4 h-4" />
                <span>The Hidden Revenue Leak</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight">
                Why Businesses Lose 60%+ of Their Best Leads
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                You spend heavily on Instagram Ads, Google Ads, and referrals —
                yet most enquiries slip away inside chaotic WhatsApp chats.
              </p>

              {/* 21x Speed-to-Lead Card */}
              <div className="rounded-2xl bg-[#FFF7ED] border border-[#FDBA74] p-5">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#F58220]">
                  The Speed-to-Lead Reality
                </p>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-4xl font-black text-[#0D2040]">21×</span>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    More likely to qualify a lead when you respond within{" "}
                    <strong className="text-[#0D2040]">5 minutes</strong>{" "}
                    instead of 30 minutes.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4">
              {REVENUE_LEAKS.map((leak) => (
                <div
                  key={leak.num}
                  className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-5 sm:p-6 flex items-start gap-4"
                >
                  <span className="text-sm font-mono font-black text-[#F58220] bg-white border border-slate-200 rounded-xl px-3 py-1.5 shrink-0">
                    {leak.num}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#0D2040]">
                      {leak.title}
                    </h3>
                    <p className="text-sm text-[#475569] mt-1 leading-relaxed">
                      {leak.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* SLIDE 3: The Solution — Complete WhatsApp Sales Funnel */}
      <section className="py-16 sm:py-24 bg-[#FAFBFD] border-b border-slate-200/70">
        <Container>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0082CA] block mb-2">
              The Solution · FlowReach AI
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight mb-3">
              Not a Basic Chatbot — A Complete WhatsApp Sales Funnel
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              FlowReach AI guides every prospect from first message to booked
              appointment, confirmed order, or qualified sales call on autopilot.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOLUTION_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 hover:border-[#0082CA]/50 hover:shadow-md transition-all"
                >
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
              );
            })}
          </div>
        </Container>
      </section>

      {/* SLIDE 5: How It Works — 4 Automated Steps */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#F58220] block mb-2">
              How It Works
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight mb-3">
              From Ad Click to Booked Revenue in 4 Automated Steps
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Connect your existing marketing channels — FlowReach AI handles
              capture, qualification, follow-up, and handoff seamlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FOUR_STEPS.map((item, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`text-left rounded-3xl border p-6 transition-all cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? "bg-[#0D2040] text-white border-[#0D2040] shadow-lg"
                      : "bg-white text-[#0D2040] border-slate-200 hover:border-[#0082CA]/50"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`text-xs font-mono font-extrabold px-2.5 py-1 rounded-lg ${
                          isActive
                            ? "bg-[#F58220] text-white"
                            : "bg-[#F0F8FF] text-[#0082CA]"
                        }`}
                      >
                        STEP {item.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isActive ? "text-slate-200" : "text-[#475569]"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                  <p
                    className={`mt-5 pt-3 border-t text-[11px] font-mono font-bold ${
                      isActive
                        ? "border-white/15 text-sky-300"
                        : "border-slate-100 text-[#0082CA]"
                    }`}
                  >
                    {item.pill}
                  </p>
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      {/* SLIDE 6: 6 Ready-to-Launch Industry Packs */}
      <section className="py-16 sm:py-24 bg-[#FAFBFD] border-b border-slate-200/70">
        <Container>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0082CA] block mb-2">
              Ready-to-Launch Templates
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight mb-3">
              Tailored Funnels Built for Every Industry
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Start from a proven industry blueprint and customize every message,
              PDF, button, and follow-up rule to match your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRY_PACKS.map((pack) => {
              const Icon = pack.icon;
              return (
                <div
                  key={pack.industry}
                  className="rounded-3xl border border-slate-200/90 bg-white p-6 hover:border-[#0082CA]/50 transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F0F8FF] border border-[#BAE6FD] text-[#0082CA] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#F58220]">
                        {pack.industry}
                      </p>
                      <h3 className="text-base font-bold text-[#0D2040]">
                        {pack.funnel}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {pack.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* SLIDE 8: Inside the Platform */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0082CA] block mb-2">
              Inside the Platform
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight mb-3">
              Everything Your Sales Team Needs in One Clean Workspace
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              No bloated software to learn. Your team manages live chats,
              qualified leads, PDFs, and workflows from a single browser tab.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PLATFORM_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.num}
                  className="rounded-3xl border border-slate-200 bg-slate-50/60 p-6 sm:p-7 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#0D2040] text-white flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#F58220]" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <h3 className="text-base font-bold text-[#0D2040]">
                        {mod.title}
                      </h3>
                      <span className="rounded-full bg-[#F0F8FF] border border-[#BAE6FD] px-2.5 py-0.5 text-[10px] font-extrabold text-[#0082CA]">
                        {mod.badge}
                      </span>
                    </div>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {mod.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* SLIDE 7: Official & Compliant — Zero Ban Risk */}
      <section className="py-16 sm:py-20 bg-[#0D2040] text-white">
        <Container>
          <div className="max-w-2xl mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#25D366] mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Official &amp; Compliant</span>
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
              Your WhatsApp Number. Your Customer Data. Zero Ban Risk.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-300">
              Unofficial WhatsApp scraping tools risk permanent number bans.
              FlowReach AI runs strictly on Meta&apos;s official Cloud API with
              built-in compliance guardrails.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-7 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#25D366]" />
                Built-In WhatsApp Policy Safeguards
              </h3>
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">
                      24-Hour Window Enforced:
                    </strong>{" "}
                    Free-form replies only send inside Meta&apos;s 24-hour
                    window; approved utility templates take over afterward.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Opt-Out Is Final:</strong>{" "}
                    Customers typing <code>STOP</code> are immediately logged
                    and suppressed until they opt back in with{" "}
                    <code>START</code>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Consent Audit Trail:</strong>{" "}
                    Every opt-in, opt-out, and message status is logged for
                    complete regulatory accountability.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-7 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Lock className="w-5 h-5 text-[#F58220]" />
                Enterprise Security &amp; Reliability
              </h3>
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#F58220] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">
                      Encrypted Credentials &amp; Signed Webhooks:
                    </strong>{" "}
                    Meta tokens &amp; CRM secrets encrypted with AES-256-GCM;
                    every CRM webhook signed with HMAC-SHA256.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#F58220] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">
                      Complete Client Isolation:
                    </strong>{" "}
                    Separate workspace, contacts, leads, PDFs, webhooks, and
                    dedicated client-owner logins per business.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#F58220] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">
                      Cloud &amp; Serverless Ready:
                    </strong>{" "}
                    Runs on Vercel Serverless + managed Postgres or dedicated
                    Docker/Redis infrastructure with automatic retries.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* SLIDE 9: Flexible Packages */}
      <section className="py-16 sm:py-24 bg-white">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0082CA] block mb-2">
              Flexible Packages · FlowReach AI
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight mb-3">
              Choose the Plan That Matches Your Growth Stage
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Available as self-service SaaS or fully managed by MIN MURASU —
              including funnel design, Meta approval, and monthly optimization.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Starter Flow */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Instant Lead Capture
                </span>
                <h3 className="text-xl font-black text-[#0D2040] mt-1">
                  Starter Flow
                </h3>
                <p className="text-xs text-[#475569] mt-2 leading-relaxed">
                  Ideal for local businesses &amp; clinics getting started with
                  official WhatsApp automation.
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-[#475569]">
                  {[
                    "1 Official WhatsApp number connected",
                    "1 Customized Industry Sales Funnel",
                    "Instant replies, buttons & PDF delivery",
                    "Shared Inbox & Human Takeover",
                    "Automated follow-up & STOP compliance",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0082CA] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7">
                <Button
                  href="/book"
                  variant="outline"
                  size="md"
                  className="w-full justify-center"
                >
                  Request Starter Flow
                </Button>
              </div>
            </div>

            {/* Growth Automation — MOST POPULAR */}
            <div className="rounded-3xl border-2 border-[#F58220] bg-[#0D2040] text-white p-7 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-300">
                    Multi-Funnel + AI Ready
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F58220] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                    <Sparkles className="w-3 h-3" />
                    MOST POPULAR
                  </span>
                </div>
                <h3 className="text-xl font-black mt-1">Growth Automation</h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  For active advertisers scaling leads, bookings, and CRM
                  pipeline across channels.
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-slate-200">
                  {[
                    "Everything in Starter Flow",
                    "Multiple customizable workflows & industry templates",
                    "Real-time Murasu Desk & webhook lead sync",
                    "Lead scoring, pipeline tracking & client portal login",
                    "Monthly MIN MURASU funnel optimization",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#F58220] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7">
                <Button
                  href="/book"
                  variant="orange"
                  size="md"
                  className="w-full justify-center"
                >
                  Book Growth Demo
                </Button>
              </div>
            </div>

            {/* Enterprise Managed */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Custom Scale &amp; CRM Sync
                </span>
                <h3 className="text-xl font-black text-[#0D2040] mt-1">
                  Enterprise Managed
                </h3>
                <p className="text-xs text-[#475569] mt-2 leading-relaxed">
                  For multi-branch teams &amp; high-volume brands needing custom
                  routing and strategy.
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-[#475569]">
                  {[
                    "Everything in Growth Automation",
                    "CRM & Google Sheets / n8n webhook sync",
                    "Multi-branch / multi-agent routing",
                    "Custom Meta templates & campaign management",
                    "Dedicated MIN MURASU automation strategist",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0082CA] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7">
                <Button
                  href="/book"
                  variant="outline"
                  size="md"
                  className="w-full justify-center"
                >
                  Scope Enterprise Plan
                </Button>
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-slate-500 mt-6">
            * Meta WhatsApp conversation fees billed transparently at actuals.
            Custom one-time onboarding &amp; setup included.{" "}
            <Link
              href="/pricing"
              className="text-[#0082CA] font-semibold hover:underline"
            >
              View agency retainer plans
            </Link>
            .
          </p>
        </Container>
      </section>

      {/* SLIDE 10: Go Live in 7 Days + FAQs + Final CTA */}
      <section className="py-16 bg-slate-50 border-t border-slate-200/80">
        <Container className="max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#F58220] mb-2">
              <Rocket className="w-4 h-4" />
              <span>Go Live in 7 Days</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0D2040]">
              From Discovery to Live WhatsApp Funnel in One Week
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {LAUNCH_TIMELINE.map((phase) => (
              <div
                key={phase.days}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <span className="inline-block text-[11px] font-mono font-extrabold text-[#F58220] bg-orange-50 border border-orange-200 px-2.5 py-0.5 rounded-full mb-3">
                  {phase.days}
                </span>
                <h3 className="text-sm font-bold text-[#0D2040] mb-1.5">
                  {phase.title}
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>

          {/* FAQs */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0D2040] mb-6">
              FlowReach AI &amp; WhatsApp Automation FAQs
            </h2>
            <div className="space-y-3">
              {AUTOMATION_FAQS.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 open:bg-[#F0F8FF]/40"
                >
                  <summary className="cursor-pointer list-none font-bold text-[#0D2040] flex justify-between gap-4">
                    {faq.question}
                    <span
                      className="text-[#0082CA] text-xl leading-none group-open:rotate-45 transition-transform"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-14 rounded-3xl bg-[#0D2040] p-8 sm:p-10 text-center text-white">
            <h2 className="text-2xl sm:text-3xl font-black mb-3">
              Ready to Automate Your WhatsApp Sales Funnel?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-6">
              Book a free 15-minute live walkthrough — we&apos;ll simulate your
              exact customer journey on FlowReach AI before you spend a rupee.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button href="/book" variant="orange" size="lg">
                <span>Book Your Free Live Demo</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
              <ProtectedWhatsApp
                source="flowreach_bottom_cta"
                message={siteConfig.whatsapp.messages.service(
                  "FlowReach AI WhatsApp Automation"
                )}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm px-6 py-3.5 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Test on WhatsApp</span>
              </ProtectedWhatsApp>
              <PdfDeckSlideshow
                pdfUrl="/docs/FlowReach-AI-Sales-Deck.pdf"
                title="FlowReach AI — Client Sales Deck"
                downloadFileName="FlowReach-AI-Sales-Deck.pdf"
                triggerLabel="Preview Deck"
                triggerClassName="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 hover:bg-white/10 text-white font-bold text-sm px-5 py-3.5 transition-colors cursor-pointer"
              />
            </div>
            <p className="mt-5 text-xs text-slate-400">
              Also explore{" "}
              <Link href="/crm" className="text-sky-300 hover:underline">
                Murasu Desk
              </Link>
              ,{" "}
              <Link
                href="/services/website-landing-pages"
                className="text-sky-300 hover:underline"
              >
                Website &amp; Landing Pages
              </Link>
              , and{" "}
              <Link href="/chennai" className="text-sky-300 hover:underline">
                Chennai Services
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
