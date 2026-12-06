"use client";

import React, { useState } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { ProtectedWhatsApp } from "@/components/ui/ProtectedContact";
import PdfDeckSlideshow from "@/components/ui/PdfDeckSlideshow";
import { getFaqSchema } from "@/lib/site-config";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Download,
  FileText,
  MessageSquare,
  Sparkles,
} from "lucide-react";

export interface ProductStat {
  value: string;
  label: string;
  accent?: "navy" | "blue" | "orange";
}

export interface ProductProblemItem {
  num: string;
  title: string;
  description: string;
}

export interface ProductFeatureItem {
  tag?: string;
  title: string;
  description: string;
}

export interface ProductStepItem {
  step: string;
  title: string;
  pill: string;
  description: string;
}

export interface ProductAudienceItem {
  category: string;
  title: string;
  description: string;
}

export interface ProductTierItem {
  eyebrow: string;
  name: string;
  price?: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  ctaExternal?: boolean;
  featured?: boolean;
  badge?: string;
}

export interface ProductFaqItem {
  question: string;
  answer: string;
}

export interface ProductShowcaseConfig {
  id: string;
  stageBadge: string;
  headline: string;
  headlineAccent: string;
  subtitle: string;
  primaryCta: {
    label: string;
    href: string;
    external?: boolean;
  };
  whatsappCta: {
    label: string;
    message: string;
    source: string;
  };
  stats: ProductStat[];
  deck: {
    eyebrow: string;
    heading: string;
    subheading: string;
    cardEyebrow: string;
    cardTitle: string;
    cardDescription: string;
    bullets: string[];
    pdfUrl: string;
    downloadFileName: string;
    slidesLabel: string;
  };
  problem: {
    eyebrow: string;
    heading: string;
    description: string;
    calloutEyebrow: string;
    calloutStat: string;
    calloutText: string;
    items: ProductProblemItem[];
  };
  features: {
    eyebrow: string;
    heading: string;
    description: string;
    columns?: 2 | 3 | 4;
    items: ProductFeatureItem[];
  };
  steps: {
    eyebrow: string;
    heading: string;
    description: string;
    items: ProductStepItem[];
  };
  audiences: {
    eyebrow: string;
    heading: string;
    description: string;
    items: ProductAudienceItem[];
  };
  tiers: {
    eyebrow: string;
    heading: string;
    description: string;
    footnote?: string;
    items: ProductTierItem[];
  };
  faqs: {
    heading: string;
    items: ProductFaqItem[];
  };
  bottomCta: {
    heading: string;
    description: string;
    primaryLabel: string;
    primaryHref: string;
    primaryExternal?: boolean;
    whatsappLabel: string;
    whatsappMessage: string;
    whatsappSource: string;
    crossLinks: { label: string; href: string }[];
  };
}

interface ProductShowcaseTemplateProps {
  config: ProductShowcaseConfig;
  /** Interactive right-column hero visual (simulator, scorecard, or dashboard mockup). */
  heroVisual: React.ReactNode;
  /** Optional left-column media beside the deck card (e.g. demo video or sample report). */
  deckMedia?: React.ReactNode;
  /** Optional custom section inserted between Audiences and Pricing Tiers. */
  extraSection?: React.ReactNode;
}

const statAccentClass = {
  navy: "text-[#0D2040]",
  blue: "text-[#0082CA]",
  orange: "text-[#F58220]",
} as const;

export default function ProductShowcaseTemplate({
  config,
  heroVisual,
  deckMedia,
  extraSection,
}: ProductShowcaseTemplateProps) {
  const [activeStep, setActiveStep] = useState(0);
  const faqSchema = getFaqSchema(config.faqs.items);

  const featureGridClass =
    config.features.columns === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : config.features.columns === 2
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F0F8FF] via-white to-white pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-slate-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#0D2040] shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#F58220] animate-pulse" />
                <span>{config.stageBadge}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0D2040] tracking-tight leading-[1.08]">
                {config.headline}{" "}
                <span className="text-[#0082CA]">{config.headlineAccent}</span>
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
                {config.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                {config.primaryCta.external ? (
                  <a
                    href={config.primaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F58220] hover:bg-[#e07116] text-white font-bold text-sm px-6 py-3.5 transition-colors shadow-sm"
                  >
                    <span>{config.primaryCta.label}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Button
                    href={config.primaryCta.href}
                    variant="orange"
                    size="lg"
                    className="justify-center"
                  >
                    <span>{config.primaryCta.label}</span>
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Button>
                )}

                <ProtectedWhatsApp
                  source={config.whatsappCta.source}
                  message={config.whatsappCta.message}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm px-6 py-3.5 transition-colors shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{config.whatsappCta.label}</span>
                </ProtectedWhatsApp>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200/80">
                {config.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-white border border-slate-200/80 p-3.5 shadow-2xs"
                  >
                    <p
                      className={`text-xl sm:text-2xl font-black ${
                        statAccentClass[stat.accent ?? "navy"]
                      }`}
                    >
                      {stat.value}
                    </p>
                    <p className="text-[11px] text-[#475569] leading-snug mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">{heroVisual}</div>
          </div>
        </Container>
      </section>

      {/* 2. Deck Slideshow & Optional Demo Media */}
      <section
        id="product-deck"
        className="py-16 sm:py-20 bg-[#0D2040] text-white border-b border-slate-800"
      >
        <Container>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FDBA74] mb-2">
                <Sparkles className="w-4 h-4 text-[#F58220]" />
                <span>{config.deck.eyebrow}</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
                {config.deck.heading}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                {config.deck.subheading}
              </p>
            </div>
            <a
              href={config.deck.pdfUrl}
              download={config.deck.downloadFileName}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 px-4 py-2.5 text-xs font-bold text-white transition-colors shrink-0"
            >
              <Download className="w-4 h-4 text-[#F58220]" />
              <span>Download Deck (PDF)</span>
            </a>
          </div>

          <div
            className={`grid grid-cols-1 ${
              deckMedia ? "lg:grid-cols-12" : ""
            } gap-6 lg:gap-10 items-center`}
          >
            {deckMedia && (
              <div className="lg:col-span-5 flex justify-center">
                {deckMedia}
              </div>
            )}

            <div
              className={`${
                deckMedia ? "lg:col-span-7" : "max-w-4xl"
              } rounded-3xl border border-white/15 bg-white/5 backdrop-blur-xs p-6 sm:p-8 flex flex-col justify-between`}
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F58220]/15 border border-[#F58220]/40 text-[#F58220] flex items-center justify-center">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-300">
                    {config.deck.cardEyebrow}
                  </span>
                  <h3 className="mt-1 text-xl sm:text-2xl font-black text-white">
                    {config.deck.cardTitle}
                  </h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {config.deck.cardDescription}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-200 pt-1">
                  {config.deck.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <PdfDeckSlideshow
                  pdfUrl={config.deck.pdfUrl}
                  title={config.deck.cardTitle}
                  downloadFileName={config.deck.downloadFileName}
                  triggerLabel={`Preview Deck (${config.deck.slidesLabel})`}
                  triggerClassName="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F58220] hover:bg-[#e07116] text-white font-bold text-sm px-5 py-3 transition-colors shadow-lg cursor-pointer"
                />
                <a
                  href={config.deck.pdfUrl}
                  download={config.deck.downloadFileName}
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

      {/* 3. Problem / Shift */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600 block">
                {config.problem.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight">
                {config.problem.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {config.problem.description}
              </p>

              <div className="rounded-2xl bg-[#FFF7ED] border border-[#FDBA74] p-5">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#F58220]">
                  {config.problem.calloutEyebrow}
                </p>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-3xl sm:text-4xl font-black text-[#0D2040] shrink-0">
                    {config.problem.calloutStat}
                  </span>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {config.problem.calloutText}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4">
              {config.problem.items.map((item) => (
                <div
                  key={item.num}
                  className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-5 sm:p-6 flex items-start gap-4"
                >
                  <span className="text-sm font-mono font-black text-[#F58220] bg-white border border-slate-200 rounded-xl px-3 py-1.5 shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#0D2040]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#475569] mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Capabilities / Scored Areas */}
      <section className="py-16 sm:py-24 bg-[#FAFBFD] border-b border-slate-200/70">
        <Container>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0082CA] block mb-2">
              {config.features.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight mb-3">
              {config.features.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {config.features.description}
            </p>
          </div>

          <div className={`grid ${featureGridClass} gap-5`}>
            {config.features.items.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-200/90 bg-white p-6 hover:border-[#0082CA]/50 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {item.tag && (
                    <span className="inline-block rounded-full bg-[#F0F8FF] border border-[#BAE6FD] px-2.5 py-0.5 text-[11px] font-mono font-extrabold text-[#0082CA] mb-3">
                      {item.tag}
                    </span>
                  )}
                  <h3 className="text-base font-bold text-[#0D2040] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. How It Works (4 Interactive Steps) */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#F58220] block mb-2">
              {config.steps.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight mb-3">
              {config.steps.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              {config.steps.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {config.steps.items.map((item, idx) => {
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
                    <span
                      className={`inline-block text-xs font-mono font-extrabold px-2.5 py-1 rounded-lg mb-4 ${
                        isActive
                          ? "bg-[#F58220] text-white"
                          : "bg-[#F0F8FF] text-[#0082CA]"
                      }`}
                    >
                      STEP {item.step}
                    </span>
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

      {/* 6. Who It's For / Industry Packs */}
      <section className="py-16 sm:py-24 bg-[#FAFBFD] border-b border-slate-200/70">
        <Container>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0082CA] block mb-2">
              {config.audiences.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight mb-3">
              {config.audiences.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              {config.audiences.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {config.audiences.items.map((item) => (
              <div
                key={item.category}
                className="rounded-3xl border border-slate-200/90 bg-white p-6 hover:border-[#0082CA]/50 transition-all"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#F58220]">
                  {item.category}
                </p>
                <h3 className="text-base font-bold text-[#0D2040] mt-1 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Optional Product-Specific Section */}
      {extraSection}

      {/* 7. Engagement Options / Packages */}
      <section className="py-16 sm:py-24 bg-white">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0082CA] block mb-2">
              {config.tiers.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0D2040] tracking-tight mb-3">
              {config.tiers.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              {config.tiers.description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {config.tiers.items.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-3xl p-7 flex flex-col justify-between ${
                  tier.featured
                    ? "border-2 border-[#F58220] bg-[#0D2040] text-white shadow-xl"
                    : "border border-slate-200 bg-white text-[#0D2040]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider ${
                        tier.featured ? "text-sky-300" : "text-slate-500"
                      }`}
                    >
                      {tier.eyebrow}
                    </span>
                    {tier.badge && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F58220] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                        <Sparkles className="w-3 h-3" />
                        {tier.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-black mt-1">{tier.name}</h3>
                  {tier.price && (
                    <p
                      className={`text-2xl font-black mt-3 ${
                        tier.featured ? "text-[#FDBA74]" : "text-[#0D2040]"
                      }`}
                    >
                      {tier.price}
                    </p>
                  )}
                  <p
                    className={`text-xs mt-2 leading-relaxed ${
                      tier.featured ? "text-slate-300" : "text-[#475569]"
                    }`}
                  >
                    {tier.description}
                  </p>
                  <ul
                    className={`mt-6 space-y-2.5 text-xs ${
                      tier.featured ? "text-slate-200" : "text-[#475569]"
                    }`}
                  >
                    {tier.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            tier.featured
                              ? "text-[#F58220]"
                              : "text-[#0082CA]"
                          }`}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  {tier.ctaExternal ? (
                    <a
                      href={tier.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-xl font-bold text-sm px-5 py-3 transition-colors ${
                        tier.featured
                          ? "bg-[#F58220] hover:bg-[#e07116] text-white"
                          : "border border-slate-300 bg-white hover:bg-slate-50 text-[#0D2040]"
                      }`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <Button
                      href={tier.ctaHref}
                      variant={tier.featured ? "orange" : "outline"}
                      size="md"
                      className="w-full justify-center"
                    >
                      {tier.ctaLabel}
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {config.tiers.footnote && (
            <p className="text-center text-xs text-slate-500 mt-6">
              {config.tiers.footnote}
            </p>
          )}
        </Container>
      </section>

      {/* 8. FAQs & Final CTA */}
      <section className="py-16 bg-slate-50 border-t border-slate-200/80">
        <Container className="max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0D2040] mb-6">
            {config.faqs.heading}
          </h2>
          <div className="space-y-3">
            {config.faqs.items.map((faq) => (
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

          <div className="mt-14 rounded-3xl bg-[#0D2040] p-8 sm:p-10 text-center text-white">
            <h2 className="text-2xl sm:text-3xl font-black mb-3">
              {config.bottomCta.heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-6">
              {config.bottomCta.description}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              {config.bottomCta.primaryExternal ? (
                <a
                  href={config.bottomCta.primaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F58220] hover:bg-[#e07116] text-white font-bold text-sm px-6 py-3.5 transition-colors"
                >
                  <span>{config.bottomCta.primaryLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ) : (
                <Button href={config.bottomCta.primaryHref} variant="orange" size="lg">
                  <span>{config.bottomCta.primaryLabel}</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              )}

              <ProtectedWhatsApp
                source={config.bottomCta.whatsappSource}
                message={config.bottomCta.whatsappMessage}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm px-6 py-3.5 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{config.bottomCta.whatsappLabel}</span>
              </ProtectedWhatsApp>

              <PdfDeckSlideshow
                pdfUrl={config.deck.pdfUrl}
                title={config.deck.cardTitle}
                downloadFileName={config.deck.downloadFileName}
                triggerLabel="Preview Deck"
                triggerClassName="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 hover:bg-white/10 text-white font-bold text-sm px-5 py-3.5 transition-colors cursor-pointer"
              />
            </div>

            {config.bottomCta.crossLinks.length > 0 && (
              <p className="mt-5 text-xs text-slate-400">
                Part of the MIN MURASU Growth Stack:{" "}
                {config.bottomCta.crossLinks.map((link, i) => (
                  <React.Fragment key={link.href}>
                    {i > 0 && " · "}
                    <Link
                      href={link.href}
                      className="text-sky-300 hover:underline font-semibold"
                    >
                      {link.label}
                    </Link>
                  </React.Fragment>
                ))}
              </p>
            )}
          </div>
        </Container>
      </section>
    </div>
  );
}
