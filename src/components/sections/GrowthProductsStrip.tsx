import React from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";
import PdfDeckSlideshow from "@/components/ui/PdfDeckSlideshow";
import DemoVideoButton from "@/components/ui/DemoVideoButton";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  KanbanSquare,
  MessageSquare,
  SearchCheck,
} from "lucide-react";

/**
 * demoVideo: path to a 15–20 sec screen recording in /public/videos.
 * When set, the card shows "Watch 20-sec demo" instead of the deck preview.
 * Leave "" until the recording exists.
 */
const GROWTH_PRODUCTS: {
  stage: string;
  name: string;
  subtitle: string;
  description: string;
  bullets: string[];
  priceTag: string;
  href: string;
  external?: boolean;
  ctaLabel: string;
  secondaryLink?: { href: string; label: string };
  demoVideo: string;
  deckUrl: string;
  deckTitle: string;
  deckFileName: string;
  slides: string;
  icon: typeof SearchCheck;
  accent: string;
  featured?: boolean;
}[] = [
  {
    stage: "01 · FIND",
    name: "Murasu Score",
    subtitle: "Free SEO & AI Search (GEO) Audit",
    description:
      "Find out in ~15 seconds whether customers can discover your business on Google Search and inside ChatGPT, Gemini & Claude.",
    bullets: [
      "12 audit areas & 95 automated checks",
      "SEO, AI visibility (GEO) & conversion score",
      "Prioritised fixes before spending on ads",
    ],
    priceTag: "Free · No signup needed",
    href: siteConfig.cta.seoAuditTool.href,
    external: true,
    ctaLabel: "Run Free Audit Now",
    secondaryLink: { href: "/murasu-score", label: "Explore all 95 checks" },
    demoVideo: "", // e.g. "/videos/murasu-score-demo.mp4"
    deckUrl: "/docs/SEO and AI Search Audit - MIN MURASU (v2).pdf",
    deckTitle: "Murasu Score — SEO & AI Search Audit Deck",
    deckFileName: "Murasu-Score-SEO-AI-Audit-Deck.pdf",
    slides: "14 slides",
    icon: SearchCheck,
    accent: "text-[#0082CA] bg-[#F0F8FF] border-[#BAE6FD]",
  },
  {
    stage: "02 · CONVERT",
    name: "FlowReach AI",
    subtitle: "Official WhatsApp Business Automation",
    description:
      "Turn every ad click and website enquiry into a qualified lead automatically with < 3s replies, PDFs, scoring, and human handover.",
    bullets: [
      "Official Meta WhatsApp Cloud API — no grey-market tools",
      "Industry-ready templates + automated follow-ups",
      "Shared inbox, hot-lead alerts & fast go-live",
    ],
    priceTag: "AI & WhatsApp Automation plan · from ₹89,999/mo + GST",
    href: "/services/ai-business-automation",
    ctaLabel: "Explore FlowReach AI",
    demoVideo: "", // e.g. "/videos/flowreach-demo.mp4"
    deckUrl: "/docs/FlowReach-AI-Sales-Deck.pdf",
    deckTitle: "FlowReach AI — Client Sales Deck",
    deckFileName: "FlowReach-AI-Sales-Deck.pdf",
    slides: "10 slides",
    icon: MessageSquare,
    accent: "text-emerald-700 bg-emerald-50 border-emerald-200",
    featured: true,
  },
  {
    stage: "03 · RETAIN",
    name: "Murasu Desk",
    subtitle: "Leads, Approvals & Billing in One Portal",
    description:
      "Keep every lead, WhatsApp chat, approval and invoice in one place — so no customer is forgotten after the first enquiry.",
    bullets: [
      "FlowReach AI leads land in your pipeline automatically",
      "One-tap approvals & GST invoices in ₹",
      "Runs on your own brand & domain — agencies can white-label it",
    ],
    priceTag: "From ₹3,999/mo + GST · white-label for agencies",
    href: "/crm",
    ctaLabel: "Explore Murasu Desk",
    demoVideo: "", // e.g. "/videos/murasu-desk-demo.mp4"
    deckUrl: "/docs/MIN MURASU CRM Sales Deck v2.pdf",
    deckTitle: "Murasu Desk — Sales Deck (v2)",
    deckFileName: "Murasu-Desk-Sales-Deck-v2.pdf",
    slides: "12 slides",
    icon: KanbanSquare,
    accent: "text-[#F58220] bg-orange-50 border-orange-200",
  },
];

export default function GrowthProductsStrip() {
  return (
    <section
      id="growth-stack"
      aria-labelledby="growth-stack-heading"
      className="scroll-mt-24 py-16 lg:py-24 bg-[#FAFBFD] border-y border-slate-200/70"
    >
      <Container>
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#0082CA] block mb-2">
            Our Own Growth Tools · Find → Convert → Retain
          </span>
          <h2
            id="growth-stack-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight mb-3"
          >
            Three tools that get you found, turn chats into customers, and
            keep them coming back.
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            We don&apos;t just run your campaigns — we build the tools behind
            them. Start with a free 15-second audit, then add WhatsApp
            automation and a CRM as you grow.
          </p>
          <Link
            href="/products"
            className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#0082CA] hover:text-[#F58220] transition-colors"
          >
            See how they connect &amp; what you get
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {GROWTH_PRODUCTS.map((product) => {
            const Icon = product.icon;
            return (
              <div
                key={product.name}
                className={`rounded-3xl border p-6 sm:p-7 flex flex-col justify-between transition-all ${
                  product.featured
                    ? "bg-[#0D2040] text-white border-[#0D2040] shadow-xl"
                    : "bg-white text-[#0D2040] border-slate-200/90 shadow-xs hover:border-[#0082CA]/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-mono font-extrabold ${
                        product.featured
                          ? "bg-[#F58220] text-white"
                          : "bg-slate-100 text-[#0D2040]"
                      }`}
                    >
                      {product.stage}
                    </span>
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center ${
                        product.featured
                          ? "bg-white/10 border-white/15 text-[#25D366]"
                          : product.accent
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-xl font-black tracking-tight">
                    {product.name}
                  </h3>
                  <p
                    className={`text-xs font-bold mt-0.5 ${
                      product.featured ? "text-sky-300" : "text-[#0082CA]"
                    }`}
                  >
                    {product.subtitle}
                  </p>

                  <p
                    className={`text-sm leading-relaxed mt-3 ${
                      product.featured ? "text-slate-300" : "text-[#475569]"
                    }`}
                  >
                    {product.description}
                  </p>

                  <ul
                    className={`mt-5 space-y-2 text-xs ${
                      product.featured ? "text-slate-200" : "text-[#475569]"
                    }`}
                  >
                    {product.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            product.featured
                              ? "text-[#F58220]"
                              : "text-[#0082CA]"
                          }`}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <p
                    className={`mt-5 inline-flex rounded-lg px-3 py-1.5 text-[11px] font-bold ${
                      product.featured
                        ? "bg-white/10 text-orange-200"
                        : "bg-slate-50 border border-slate-200 text-[#0D2040]"
                    }`}
                  >
                    {product.priceTag}
                  </p>
                </div>

                <div
                  className={`mt-6 pt-5 border-t space-y-2.5 ${
                    product.featured ? "border-white/10" : "border-slate-100"
                  }`}
                >
                  {(() => {
                    const ctaClass = `w-full inline-flex items-center justify-center gap-2 rounded-xl font-bold text-sm px-5 py-3 transition-colors ${
                      product.featured
                        ? "bg-[#F58220] hover:bg-[#e07116] text-white"
                        : "bg-[#0D2040] hover:bg-[#16305c] text-white"
                    }`;
                    return product.external ? (
                      <a
                        href={product.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={ctaClass}
                      >
                        <span>{product.ctaLabel}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <Link href={product.href} className={ctaClass}>
                        <span>{product.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    );
                  })()}

                  {product.demoVideo ? (
                    <DemoVideoButton
                      src={product.demoVideo}
                      title={`${product.name} demo`}
                      className={
                        product.featured
                        ? "w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs px-4 py-2.5 transition-colors cursor-pointer"
                        : "w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[#0D2040] font-semibold text-xs px-4 py-2.5 transition-colors cursor-pointer"
                      }
                    />
                  ) : (
                  <PdfDeckSlideshow
                      pdfUrl={product.deckUrl}
                      title={product.deckTitle}
                      downloadFileName={product.deckFileName}
                      triggerLabel={`Preview Deck (${product.slides})`}
                      triggerClassName={
                        product.featured
                          ? "w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs px-4 py-2.5 transition-colors cursor-pointer"
                          : "w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[#0D2040] font-semibold text-xs px-4 py-2.5 transition-colors cursor-pointer"
                      }
                    />
                  )}

                  {product.secondaryLink && (
                    <Link
                      href={product.secondaryLink.href}
                      className="flex items-center justify-center gap-1 pt-1 text-xs font-bold text-[#0D2040] hover:text-[#0082CA] transition-colors"
                    >
                      <span>{product.secondaryLink.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
