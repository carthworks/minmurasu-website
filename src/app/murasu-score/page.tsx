import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import ProductShowcaseTemplate, {
  type ProductShowcaseConfig,
} from "@/components/products/ProductShowcaseTemplate";
import MurasuScoreHeroCard from "@/components/products/MurasuScoreHeroCard";
import { siteConfig } from "@/lib/site-config";
import { Bot, CheckCircle2, ChevronRight, Code2, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Murasu Score | Free SEO & AI Search (GEO) Audit",
  description:
    "Find out in ~15 seconds if customers can find your website on Google and in ChatGPT, Gemini & Claude. 12 weighted areas, 95 automated checks, and plain-English fixes.",
  keywords: [
    "Murasu Score",
    "free SEO audit India",
    "AI search audit",
    "GEO audit tool",
    "ChatGPT visibility check",
    "SEO audit Coimbatore",
    "SEO audit Chennai",
    "MIN MURASU",
  ],
  alternates: {
    canonical: `${siteConfig.url}/murasu-score`,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.seo.locale,
    siteName: siteConfig.name,
    url: `${siteConfig.url}/murasu-score`,
    title: "Murasu Score | Free SEO & AI Search (GEO) Audit | MIN MURASU",
    description:
      "12 areas, 95 automated checks, results in ~15 seconds. See where your website stands on Google and in ChatGPT, Gemini & Claude.",
    images: [
      {
        url: siteConfig.brand.ogImage,
        width: 1200,
        height: 630,
        alt: "Murasu Score — Free SEO & AI Search Audit",
      },
    ],
  },
};

const murasuScoreConfig: ProductShowcaseConfig = {
  id: "murasu-score",
  stageBadge: "Murasu Score · Free SEO & AI Search (GEO) Audit",
  headline: "Find Out If Customers Can Find You on Google &",
  headlineAccent: "in ChatGPT, Gemini & Claude.",
  subtitle:
    "One audit, one clear grade. Murasu Score checks 12 weighted business-impact areas across 95 automated checks in ~15 seconds — then gives you a plain-English fix list ordered by highest impact.",
  primaryCta: {
    label: "Run Free Instant Audit",
    href: siteConfig.cta.seoAuditTool.href,
    external: true,
  },
  whatsappCta: {
    label: "Request Full PDF Audit",
    message: siteConfig.whatsapp.messages.audit,
    source: "murasu_score_hero",
  },
  stats: [
    { value: "12 Areas", label: "Weighted by business impact", accent: "navy" },
    { value: "95 Checks", label: "SEO, GEO, speed & tracking", accent: "blue" },
    { value: "~15 sec", label: "To your first live score", accent: "orange" },
  ],
  deck: {
    eyebrow: "Murasu Score · 14-Slide Client Deck",
    heading: "See What Every 25-Page Branded Audit Report Uncovers",
    subheading:
      "Browse the full 14-slide Murasu Score presentation right in your browser — including the 12 weighted areas, LLM Visibility Scanner, real A-grade sample findings, and VibeCode fix prompts.",
    cardEyebrow: "14-Slide Interactive Presentation",
    cardTitle: "Murasu Score — SEO & AI Search Audit Deck",
    cardDescription:
      "Built for founders, marketing leads, and agencies evaluating why traffic is flat, ads cost more every month, or AI assistants never cite their domain.",
    bullets: [
      "12 weighted scoring areas (On-Page 22% to CRO 5%)",
      "LLM Visibility Scanner + 13 AI crawler checks",
      "Real sample: how an A-94 site was still losing leads",
      "VibeCode Prompt Generator & 2027 SEO Checklist",
    ],
    pdfUrl: "/docs/SEO and AI Search Audit - MIN MURASU (v2).pdf",
    downloadFileName: "Murasu-Score-SEO-AI-Audit-Deck.pdf",
    slidesLabel: "14 slides",
  },
  problem: {
    eyebrow: "The Shift",
    heading: "Your Customers Don't Just Google Anymore. They Ask AI.",
    description:
      "Search now happens in two places: Google results pages and AI assistants that recommend businesses directly. Most websites are built only for the first — and still lose the visitors they already get.",
    calloutEyebrow: "Why You Need an Audit Now",
    calloutStat: "2×",
    calloutText:
      "Search surfaces to win: traditional Google Search/Maps AND AI answers in ChatGPT, Gemini & Claude.",
    items: [
      {
        num: "AI",
        title: "AI tools can't read your site, so they never recommend you",
        description:
          "Blocked AI crawlers, missing llms.txt, and JS-only content keep ChatGPT, Gemini, and Claude from citing your brand.",
      },
      {
        num: "SEO",
        title: "Small technical issues quietly push you down Google",
        description:
          "Duplicate titles, missing canonicals, slow mobile loads, and broken links erode rankings without obvious visual errors.",
      },
      {
        num: "LEADS",
        title: "Visitors arrive but find no easy way to contact you",
        description:
          "Weak CTAs, missing forms, and buried click-to-call or WhatsApp links leak high-intent buyers every day.",
      },
      {
        num: "DATA",
        title: "Tracking is missing, so you can't see what's working",
        description:
          "Without GA4 conversion events and clean UTM tags, you cannot tell which posts, ads, or pages actually produce enquiries.",
      },
    ],
  },
  features: {
    eyebrow: "What We Check · 12 Weighted Areas",
    heading: "12 Scored Areas, Weighted by Business Impact",
    description:
      "Each percentage weight represents that area's share of your overall 0–100 Murasu Score.",
    columns: 4,
    items: [
      { tag: "22%", title: "On-Page SEO", description: "Titles, headings, content clarity, canonicals, and structured markup." },
      { tag: "13%", title: "Performance", description: "Load speed, Core Web Vitals, page weight, and HTTP/2–3 delivery." },
      { tag: "9%", title: "Usability", description: "Mobile responsiveness, tap targets, readability, and UX friction." },
      { tag: "9%", title: "Security", description: "HTTPS, HSTS headers, CSP safety, and SPF/DMARC email authentication." },
      { tag: "9%", title: "Links", description: "Broken internal/external links, anchor clarity, and crawlable structure." },
      { tag: "7%", title: "Social", description: "OpenGraph share previews for WhatsApp/LinkedIn and verified social profiles." },
      { tag: "6%", title: "AI Search (GEO)", description: "Whether ChatGPT, Gemini & Claude crawlers can read and cite your site." },
      { tag: "5%", title: "Local SEO", description: "LocalBusiness schema, NAP consistency, and Google Maps signals." },
      { tag: "5%", title: "Accessibility", description: "WCAG contrast, alt text, landmarks, and keyboard usability for everyone." },
      { tag: "5%", title: "Trust & E-E-A-T", description: "Authorship, privacy/refund policies, real contact info, and legitimacy." },
      { tag: "5%", title: "Analytics & Tracking", description: "GA4, GTM, conversion pixels, and compliant consent setup." },
      { tag: "5%", title: "CRO & Lead Capture", description: "Above-the-fold CTAs, lead forms, WhatsApp chat, and click-to-call." },
    ],
  },
  steps: {
    eyebrow: "How It Works",
    heading: "Four Simple Steps From URL to Measurable Uplift",
    description:
      "Start with a 15-second instant scorecard, then turn every failed check into fast fixes.",
    items: [
      {
        step: "01",
        title: "Share Your URL",
        pill: "Instant Tool · Form · WhatsApp",
        description:
          "Paste your website URL into the free tool, submit our 60-second audit form, or send it on WhatsApp.",
      },
      {
        step: "02",
        title: "We Run 95 Checks",
        pill: "12 Weighted Areas",
        description:
          "Automated and strategist checks inspect SEO, speed, security, AI search readiness, tracking, and lead capture.",
      },
      {
        step: "03",
        title: "Review Together",
        pill: "Branded PDF + Walkthrough",
        description:
          "Receive your clear baseline grade, high/medium/low priorities, and a plain-English walkthrough of what to fix first.",
      },
      {
        step: "04",
        title: "Fix & Re-Score",
        pill: "Proof of Progress",
        description:
          "Your developers (using VibeCode prompts) or our team implements the fixes — then we re-audit to prove the uplift.",
      },
    ],
  },
  audiences: {
    eyebrow: "Who It's For",
    heading: "Built for Businesses That Win Customers Online",
    description:
      "You need this if traffic is flat or falling, ads cost more every month, you're redesigning, or you've never had an audit.",
    items: [
      {
        category: "Local Businesses",
        title: "Clinics, Restaurants, Salons & Shops",
        description:
          "Businesses that rely on Google Maps 3-pack visibility, local search rankings, and direct calls or WhatsApp enquiries.",
      },
      {
        category: "B2B & Professional Services",
        title: "IT, Cybersecurity, Consulting & Finance",
        description:
          "High-trust firms that need strong E-E-A-T signals, fast pages, and clean lead capture for RFQs and consultations.",
      },
      {
        category: "Startups & SaaS",
        title: "Founders Targeting AI Recommendations",
        description:
          "Product teams who want to be the brand ChatGPT, Gemini, and Claude cite when buyers ask for category recommendations.",
      },
      {
        category: "E-Commerce & D2C",
        title: "Online Stores Scaling Paid & Organic",
        description:
          "Stores where mobile load speed, tracking pixels, and checkout friction directly decide return on ad spend.",
      },
      {
        category: "Colleges & Training",
        title: "Institutes Driving Admissions",
        description:
          "Coaching centres and institutions that need steady admissions enquiries from both Google Search and AI answers.",
      },
      {
        category: "Agencies & Dev Teams",
        title: "Pre-Launch & Redesign QA",
        description:
          "Teams shipping a new site who want an independent 95-point check plus developer-ready VibeCode fix prompts.",
      },
    ],
  },
  tiers: {
    eyebrow: "Engagement Options",
    heading: "Start Free. Go As Deep As You Need.",
    description:
      "100% confidential, zero obligation — start with the instant free score and upgrade only if you want hands-on help.",
    footnote:
      "All audits are 100% confidential. Need help fixing your website, SEO, or WhatsApp funnel afterward? We handle end-to-end execution too.",
    items: [
      {
        eyebrow: "Starter",
        name: "Free Murasu Score",
        price: "Free",
        description:
          "Instant self-serve scorecard for any page on your website — no signup required.",
        bullets: [
          "Overall 0–100 grade & 12 area grades",
          "Top high-priority issues at a glance",
          "Results in about 15 seconds",
        ],
        ctaLabel: "Run Free Score Now",
        ctaHref: siteConfig.cta.seoAuditTool.href,
        ctaExternal: true,
      },
      {
        eyebrow: "Full Report",
        name: "Full Audit + Strategy",
        price: "On Request",
        badge: "MOST POPULAR",
        featured: true,
        description:
          "Complete 25-page branded report reviewed by a strategist with competitor comparison.",
        bullets: [
          "Branded PDF report covering all 95 checks",
          "AI visibility (GEO) & competitor comparison",
          "Prioritised fix list & 90-day roadmap",
          "1-on-1 walkthrough call with our team",
        ],
        ctaLabel: "Request Full Audit",
        ctaHref: "/free-audit",
      },
      {
        eyebrow: "Done For You",
        name: "Audit + Implementation",
        price: "Custom Quote",
        description:
          "We fix every high-impact technical, SEO, tracking, and conversion bottleneck for you.",
        bullets: [
          "Everything in Full Audit + Strategy",
          "We implement the technical, SEO & GEO fixes",
          "GA4 conversion tracking & lead-capture setup",
          "Re-audit to prove the score uplift",
        ],
        ctaLabel: "Book Strategy Call",
        ctaHref: "/book",
      },
    ],
  },
  faqs: {
    heading: "Murasu Score & AI Search Audit FAQs",
    items: [
      {
        question: "What makes Murasu Score different from a standard SEO checker?",
        answer:
          "Most free checkers only inspect basic meta tags or speed. Murasu Score evaluates 12 weighted areas (95 checks) including AI Search / GEO readiness (13 AI crawlers, llms.txt, and LLM visibility), security headers, analytics tracking, and lead-capture CRO — and generates developer-ready VibeCode prompts to fix failed checks fast.",
      },
      {
        question: "Is the instant Murasu Score really free with no signup?",
        answer:
          "Yes. You can paste your URL into open-seo-minmurasu.vercel.app and get your overall grade, 12 area grades, and top issues in about 15 seconds with zero signup. If you want the full 25-page branded PDF + strategist walkthrough, request it via /free-audit.",
      },
      {
        question: "What is Generative Engine Optimisation (GEO) and why does it matter?",
        answer:
          "GEO ensures AI assistants like ChatGPT, Gemini, and Claude can crawl your site, understand your services and entity details, and cite your domain when buyers ask who to hire. Our audit checks 13 AI crawlers, llms.txt, semantic HTML, and publisher identity.",
      },
      {
        question: "Can our own developer fix the issues found in the report?",
        answer:
          "Absolutely. Every issue includes a plain-English how-to-fix guide, and our VibeCode Prompt Generator converts failed checks into ready-to-run prompts for Cursor, Claude Code, v0, or Antigravity.",
      },
    ],
  },
  bottomCta: {
    heading: "Get Your Free Murasu Score Today",
    description:
      "See where your website stands on Google and in AI search, and what to fix first — 100% confidential, no obligation.",
    primaryLabel: "Run Free Instant Audit",
    primaryHref: siteConfig.cta.seoAuditTool.href,
    primaryExternal: true,
    whatsappLabel: "Request Full PDF on WhatsApp",
    whatsappMessage: siteConfig.whatsapp.messages.audit,
    whatsappSource: "murasu_score_bottom_cta",
    crossLinks: [
      { label: "FlowReach AI (WhatsApp Automation)", href: "/services/ai-business-automation" },
      { label: "Murasu Desk (CRM & Client Portal)", href: "/crm" },
      { label: "SEO & GEO Services", href: "/services/generative-engine-optimisation" },
    ],
  },
};

export default function MurasuScorePage() {
  const geoAndToolsSection = (
    <section className="py-16 sm:py-20 bg-[#0D2040] text-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Slide 6: GEO */}
          <div className="rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-8 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-300">
              <Bot className="w-4 h-4" />
              <span>AI Search · GEO</span>
            </span>
            <h2 className="text-2xl font-black text-white">
              Get Found — and Quoted — by AI Assistants
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Generative Engine Optimisation (GEO) makes sure AI tools can read
              your site, understand your business, and cite your domain.
            </p>
            <ul className="space-y-3 text-sm text-slate-200 pt-1">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">LLM Visibility Scanner:</strong>{" "}
                  See how ChatGPT, Gemini, and Claude describe your brand and
                  whether they cite your site.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">AI Crawler Access Check:</strong>{" "}
                  13 AI search &amp; training crawlers checked, with
                  ready-to-paste <code>robots.txt</code> rules.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">AI-Readiness Signals:</strong>{" "}
                  Content without JavaScript, publisher identity,{" "}
                  <code>llms.txt</code>, semantic HTML, and dates.
                </span>
              </li>
            </ul>
          </div>

          {/* Slide 11: From Report to Results */}
          <div className="rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-8 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FDBA74]">
              <Code2 className="w-4 h-4 text-[#F58220]" />
              <span>From Report to Results</span>
            </span>
            <h2 className="text-2xl font-black text-white">
              We Don&apos;t Just Find Problems. We Make Fixing Them Fast.
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Built-in developer utilities turn audit findings into shipped
              improvements in days instead of months.
            </p>
            <ul className="space-y-3 text-sm text-slate-200 pt-1">
              <li className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-[#F58220] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">
                    VibeCode Prompt Generator:
                  </strong>{" "}
                  Turns failed checks into a ready-to-run prompt for Cursor,
                  Claude Code, v0, or Antigravity.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-[#F58220] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Live SEO Utilities:</strong>{" "}
                  SERP simulator, Schema JSON-LD generator, and{" "}
                  <code>robots.txt</code> rules for AI crawlers.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-[#F58220] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">2027 SEO Checklist:</strong> An
                  18-point roadmap across Technical, Local, AI Search, Speed,
                  and WCAG with progress tracking.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );

  return (
    <div>
      {/* Breadcrumbs */}
      <div className="bg-slate-50 border-b border-slate-200 py-3 text-xs text-slate-500">
        <Container>
          <div className="flex items-center gap-1.5">
            <Link href="/" className="hover:text-[#0082CA]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-500">Products</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#0D2040] font-semibold">Murasu Score</span>
          </div>
        </Container>
      </div>

      <ProductShowcaseTemplate
        config={murasuScoreConfig}
        heroVisual={<MurasuScoreHeroCard />}
        extraSection={geoAndToolsSection}
      />
    </div>
  );
}
