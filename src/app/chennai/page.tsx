import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { servicesData } from "@/content/services";
import ServicesStickyNav from "@/components/sections/ServicesStickyNav";
import { ProtectedWhatsApp } from "@/components/ui/ProtectedContact";
import { getFaqSchema, siteConfig } from "@/lib/site-config";
import {
  Compass,
  Search,
  Bot,
  Share2,
  TrendingUp,
  Code2,
  Cpu,
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageSquare,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Digital Marketing Services in Chennai | SEO, Ads & Websites",
  description:
    "Digital marketing, SEO, fast business websites, Google & Meta Ads, AI search (GEO), and WhatsApp automation for Chennai businesses across OMR, Guindy, Anna Nagar, Adyar, Ambattur, and T. Nagar.",
  keywords: [
    "digital marketing agency Chennai",
    "digital marketing services Chennai",
    "SEO services Chennai",
    "website for small business Chennai",
    "website development Chennai",
    "Google Ads management Chennai",
    "WhatsApp business automation Chennai",
    "local SEO Chennai",
    "GEO services Chennai",
  ],
  alternates: {
    canonical: "https://www.minmurasu.digital/chennai",
  },
  openGraph: {
    title: "Digital Marketing Services in Chennai | MIN MURASU",
    description:
      "SEO, business websites, Google & Meta Ads, AI search (GEO) and WhatsApp automation for Chennai SMEs, clinics, builders, and B2B teams.",
    url: "https://www.minmurasu.digital/chennai",
    siteName: "MIN MURASU",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Services in Chennai | MIN MURASU",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@minmurasu",
    creator: "@minmurasu",
    title: "Digital Marketing Services in Chennai | MIN MURASU",
    description:
      "SEO, business websites, Google & Meta Ads, AI search (GEO) and WhatsApp automation for Chennai SMEs, clinics, builders, and B2B teams.",
    images: ["/images/og-image.jpg"],
  },
};

const iconMap = {
  "digital-strategy": Compass,
  "seo-local-seo": Search,
  "generative-engine-optimisation": Bot,
  "social-media-content": Share2,
  "google-meta-ads": TrendingUp,
  "website-landing-pages": Code2,
  "ai-business-automation": Cpu,
};

const canonicalOrder = [
  "digital-strategy",
  "seo-local-seo",
  "generative-engine-optimisation",
  "social-media-content",
  "google-meta-ads",
  "website-landing-pages",
  "ai-business-automation",
];

const chennaiZones = [
  "OMR & Sholinganallur",
  "Guindy & Ekkatuthangal",
  "Anna Nagar & Kilpauk",
  "Adyar, Besant Nagar & Velachery",
  "T. Nagar, Nungambakkam & Mylapore",
  "Ambattur & Sriperumbudur Industrial Belt",
  "Porur & Poonamallee",
  "Tambaram & GST Road",
];

const chennaiFaqs = [
  {
    question: "Do you work with businesses across Chennai if your studio is based in Coimbatore?",
    answer:
      "Yes. A large share of our audience and clients are in Chennai. Discovery calls, audits, weekly reviews, and technical delivery run over Google Meet and WhatsApp with fast same-day response, and we schedule in-person Chennai strategy sessions for multi-location and enterprise kickoffs.",
  },
  {
    question: "How much does a small business website or SEO retainer cost in Chennai?",
    answer:
      "Our published plans start at ₹14,999/month for Local Visibility (Google Business Profile, local SEO, and search ads), ₹39,999/month for Growth Engine (SEO, GEO content, Google & Meta Ads, and CRM tracking), and ₹39,999 one-time for a fast Digital Foundation Next.js website with full tracking and 100% ownership.",
  },
  {
    question: "Can you rank my business across specific Chennai neighbourhoods on Google Maps?",
    answer:
      "Yes. We structure Google Business Profile categories, locality landing pages (such as Anna Nagar, Adyar, OMR, Velachery, or Ambattur), local schema markup, and review workflows so you appear in the Google Maps 3-pack for high-intent local searches.",
  },
  {
    question: "Do we keep ownership of our website, domain, Google Ads, and GA4 accounts?",
    answer:
      "Always. Every domain, codebase, Google Analytics 4 property, Google Ads account, and Meta Business Manager stays in your company's name from day one, with zero markup on ad spend.",
  },
];

export default function ChennaiServicesPage() {
  const serviceList = canonicalOrder
    .map((slug) => servicesData[slug])
    .filter(Boolean);

  const faqSchema = getFaqSchema(chennaiFaqs);

  return (
    <div className="py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Container>
        <SectionHeading
          eyebrow="Chennai Digital Growth · SEO, Websites, Ads & AI"
          title="Digital Marketing & Web Development Services in Chennai"
          description="Built for Chennai clinics, real estate developers, B2B manufacturers, SaaS teams, and local businesses — uniting local SEO, fast mobile websites, Google & Meta Ads, AI search (GEO), and WhatsApp automation into one measurable enquiry system."
        />

        {/* Chennai Service Areas Strip */}
        <div className="mb-10 rounded-2xl border border-[#BAE6FD] bg-[#F0F8FF] p-5 sm:p-6">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0082CA] mb-3">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>Serving Businesses Across Greater Chennai</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {chennaiZones.map((zone) => (
              <span
                key={zone}
                className="rounded-full bg-white border border-slate-200 px-3 py-1 text-xs font-semibold text-[#0D2040]"
              >
                {zone}
              </span>
            ))}
          </div>
        </div>

        {/* Sticky Services Jump Bar */}
        <ServicesStickyNav services={serviceList} />

        <div className="space-y-12">
          {serviceList.map((service, index) => {
            const Icon = iconMap[service.slug as keyof typeof iconMap] || Compass;
            return (
              <div
                key={service.slug}
                id={service.slug}
                className="relative overflow-hidden group bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-xs hover:border-[#0082CA]/50 transition-all grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-44 md:scroll-mt-48"
              >
                <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl z-0">
                  <Image
                    src={`/images/services/${service.slug}.jpg`}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 1200px"
                    className="object-cover object-right-top opacity-15 sm:opacity-20 group-hover:opacity-30 transition-all duration-700 ease-out scale-100 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/75" />
                  <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/80" />
                </div>

                <div className="relative z-10 lg:col-span-5 space-y-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="relative block w-full h-44 sm:h-52 rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-900 shadow-sm group/img cursor-pointer"
                    title={`Open ${service.title} Details`}
                  >
                    <Image
                      src={`/images/services/${service.slug}.jpg`}
                      alt={`${service.title} in Chennai`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover object-center transition-transform duration-500 group-hover/img:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80" />
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 bg-[#0D2040]/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-md backdrop-blur-md border border-white/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0082CA] animate-pulse" />
                      <span>Chennai Capability 0{index + 1}</span>
                    </div>
                    <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 bg-black/65 text-white text-[10px] sm:text-[11px] font-semibold px-2.5 py-1 rounded-md backdrop-blur-md border border-white/20 group-hover/img:bg-[#0082CA] transition-colors">
                      <span>View Capability</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </Link>

                  <div className="flex items-center gap-3 pt-1">
                    <div className="w-11 h-11 rounded-xl bg-[#F0F8FF] border border-[#BAE6FD] text-[#0082CA] flex items-center justify-center shrink-0 shadow-2xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                        Service 0{index + 1}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold text-[#0D2040] leading-snug">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-xs font-semibold text-[#0082CA]">
                    {service.subtitle}
                  </p>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {service.heroDescription}
                  </p>
                  <div className="pt-2">
                    <Button
                      href={`/services/${service.slug}`}
                      variant="teal"
                      size="sm"
                      className="inline-flex items-center gap-1.5"
                    >
                      <span>Explore Inclusions &amp; Process</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="relative z-10 lg:col-span-7 bg-white/85 backdrop-blur-xs rounded-2xl p-6 sm:p-7 border border-slate-200/90 space-y-6 shadow-xs">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                      Core Deliverables:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.deliverables.slice(0, 4).map((d) => (
                        <div key={d} className="flex items-start gap-2 text-xs text-[#475569]">
                          <CheckCircle2 className="w-4 h-4 text-[#0082CA] shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="font-bold text-[#0D2040] block mb-1">
                        Business Problem Addressed:
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        {service.problem}
                      </p>
                    </div>
                    <div>
                      <span className="font-bold text-[#0D2040] block mb-1">
                        Best Suited For:
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        {service.whoItsFor[0]}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Helpful Chennai Resources */}
        <section className="mt-16 rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
          <h2 className="text-xl font-black text-[#0D2040] mb-2">
            Helpful Guides for Chennai Business Owners
          </h2>
          <p className="text-sm text-[#475569] mb-5">
            Practical, transparent breakdowns before you spend on a website or agency retainer.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/insights/website-for-small-business-chennai"
              className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-[#0082CA]/50 transition-colors"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0082CA]">
                Web &amp; Conversion Guide
              </span>
              <h3 className="mt-1 font-bold text-[#0D2040] group-hover:text-[#0082CA]">
                Website for Small Business in Chennai: Cost, Features &amp; What Actually Brings Enquiries
              </h3>
            </Link>
            <Link
              href="/insights/local-seo-healthcare-tamil-nadu"
              className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-[#0082CA]/50 transition-colors"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0082CA]">
                Local SEO Playbook
              </span>
              <h3 className="mt-1 font-bold text-[#0D2040] group-hover:text-[#0082CA]">
                Local SEO for Coimbatore &amp; Chennai Clinics: A Medical Practice Playbook
              </h3>
            </Link>
          </div>
        </section>

        {/* Chennai FAQ */}
        <section aria-labelledby="chennai-faq" className="mt-14">
          <h2
            id="chennai-faq"
            className="text-2xl font-black text-[#0D2040] mb-5"
          >
            Chennai Digital Marketing FAQs
          </h2>
          <div className="space-y-3">
            {chennaiFaqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-5 open:bg-slate-50"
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
        </section>

        {/* Bottom CTA */}
        <div className="mt-16 text-center bg-[#F0F8FF] p-8 sm:p-10 rounded-3xl border border-[#BAE6FD]">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0D2040] mb-2">
            Growing a business in Chennai? Let&apos;s audit your digital pipeline.
          </h2>
          <p className="text-sm text-[#475569] max-w-xl mx-auto mb-6">
            Book a free 30-minute consultation or request a 5-point SEO &amp; conversion audit for your Chennai business.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button href="/book" variant="teal" size="md">
              {siteConfig.cta.primary.label}
            </Button>
            <Button href="/free-audit" variant="outline" size="md">
              {siteConfig.cta.audit.label}
            </Button>
            <ProtectedWhatsApp
              source="chennai_services_cta"
              message="Hello MIN MURASU, I'm looking for digital marketing / website services for my business in Chennai."
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-500 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </ProtectedWhatsApp>
          </div>
          <p className="mt-5 text-xs text-slate-500">
            Based in Coimbatore?{" "}
            <Link href="/services" className="font-semibold text-[#0082CA] hover:underline">
              View our Coimbatore services page
            </Link>{" "}
            or{" "}
            <Link href="/pricing" className="font-semibold text-[#0082CA] hover:underline">
              compare published INR plans
            </Link>
            .
          </p>
        </div>
      </Container>
    </div>
  );
}
