import React from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import PdfDeckSlideshow from "@/components/ui/PdfDeckSlideshow";
import {
  ArrowRight,
  CheckCircle2,
  KanbanSquare,
  MessageSquare,
  SearchCheck,
} from "lucide-react";

const GROWTH_PRODUCTS = [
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
    href: "/murasu-score",
    ctaLabel: "Explore Murasu Score",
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
      "Official Meta WhatsApp Cloud API (zero ban risk)",
      "6 industry packs + automated follow-up timers",
      "Shared Inbox, Score 50 alerts & 7-day go-live",
    ],
    href: "/services/ai-business-automation",
    ctaLabel: "Explore FlowReach AI",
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
    name: "MIN MURASU CRM",
    subtitle: "White-Label Agency & Growth Portal",
    description:
      "Run leads, one-tap client approvals, INR billing, and WhatsApp CRM under your own brand in one client-isolated workspace.",
    bullets: [
      "Client-isolated portal on your brand & domain",
      "One-tap approvals, pipeline & GST billing in ₹",
      "Live webhook sync with FlowReach AI leads",
    ],
    href: "/crm",
    ctaLabel: "Explore Agency CRM",
    deckUrl: "/docs/MIN MURASU CRM Sales Deck v2.pdf",
    deckTitle: "MIN MURASU CRM — Sales Deck (v2)",
    deckFileName: "MIN-MURASU-CRM-Sales-Deck-v2.pdf",
    slides: "12 slides",
    icon: KanbanSquare,
    accent: "text-[#F58220] bg-orange-50 border-orange-200",
  },
];

export default function GrowthProductsStrip() {
  return (
    <section
      aria-labelledby="growth-stack-heading"
      className="py-16 lg:py-24 bg-[#FAFBFD] border-y border-slate-200/70"
    >
      <Container>
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#0082CA] block mb-2">
            Our Proprietary Growth Stack · Find → Convert → Retain
          </span>
          <h2
            id="growth-stack-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight mb-3"
          >
            Three Backend Systems Built to Power Real Business Growth
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Beyond agency services, we build and deploy our own audit, WhatsApp
            automation, and CRM systems — preview any deck slide-by-slide right
            in your browser.
          </p>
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
                </div>

                <div
                  className={`mt-6 pt-5 border-t space-y-2.5 ${
                    product.featured ? "border-white/10" : "border-slate-100"
                  }`}
                >
                  <Link
                    href={product.href}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-xl font-bold text-sm px-5 py-3 transition-colors ${
                      product.featured
                        ? "bg-[#F58220] hover:bg-[#e07116] text-white"
                        : "bg-[#0D2040] hover:bg-[#16305c] text-white"
                    }`}
                  >
                    <span>{product.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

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
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
