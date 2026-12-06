import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";
import {
  ProtectedEmail,
  ProtectedPhone,
  ProtectedWhatsApp,
} from "@/components/ui/ProtectedContact";
import {
  CheckCircle2,
  ClipboardCheck,
  SearchCheck,
  Presentation,
  MessageSquare,
  CalendarCheck,
  Phone,
  Mail,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Audit Request Received | Thank You",
  description:
    "Your free 5-point digital presence, SEO, and conversion audit request has been received by MIN MURASU.",
  robots: {
    index: false,
    follow: false,
  },
};

const auditNextSteps = [
  {
    step: "01",
    icon: SearchCheck,
    title: "5-Point Technical & SEO Review",
    description:
      "We inspect your website speed, Google Business Profile, local SEO rankings, AI search visibility (GEO), and lead conversion flow.",
  },
  {
    step: "02",
    icon: ClipboardCheck,
    title: "Prioritised Findings Within 24 Hours",
    description:
      "We compile the top bottlenecks costing you enquiries along with quick wins you can act on immediately — no generic auto-generated PDF.",
  },
  {
    step: "03",
    icon: Presentation,
    title: "Walkthrough & 90-Day Action Plan",
    description:
      "We send your audit via your preferred channel and offer a free 20-minute walkthrough so every recommendation is crystal clear.",
  },
];

export default function AuditThankYouPage() {
  return (
    <div className="py-16 sm:py-24 bg-gradient-to-b from-[#F0F8FF] via-white to-white">
      <Container className="max-w-4xl">
        <div className="relative bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-lg overflow-hidden text-center">
          <div
            className="absolute top-0 left-0 w-20 h-14 bg-[#F58220] pointer-events-none"
            style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 right-0 w-28 h-10 bg-[#0D2040] pointer-events-none"
            style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
            aria-hidden="true"
          />

          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-xs">
            <CheckCircle2 className="w-9 h-9 sm:w-10 sm:h-10" />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F0F8FF] border border-[#BAE6FD] text-xs font-extrabold uppercase tracking-wider text-[#0082CA] mb-3">
            <span>Free Audit Confirmed</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0D2040] tracking-tight mb-4">
            Your Free Digital Audit Is Underway.
          </h1>

          <div className="w-24 h-1.5 bg-[#F58220] mx-auto rounded-full mb-5" />

          <p className="text-base sm:text-lg text-[#475569] max-w-2xl mx-auto leading-relaxed mb-8">
            We&apos;ve received your audit request at <strong>{siteConfig.name}</strong>.{" "}
            {siteConfig.businessHours.responseTime}
          </p>

          <div className="text-left bg-slate-50/80 border border-slate-200/80 rounded-2xl p-6 sm:p-8 mb-8">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0D2040] mb-5 text-center sm:text-left">
              What Happens Next
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {auditNextSteps.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="bg-white p-5 rounded-xl border border-slate-200/80 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-9 h-9 rounded-lg bg-[#F0F8FF] border border-[#BAE6FD] text-[#0082CA] flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-mono font-extrabold text-[#F58220]">
                          STEP {item.step}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-[#0D2040] mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#475569] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-8">
            <ProtectedWhatsApp
              source="audit_thank_you"
              message="Hello MIN MURASU, I just requested a Free Digital Presence Audit on your website and would like to fast-track my review."
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-500 transition-colors shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Fast-Track on WhatsApp</span>
            </ProtectedWhatsApp>

            <Button
              href="/book"
              variant="outline"
              size="md"
              className="w-full sm:w-auto"
            >
              <CalendarCheck className="w-4 h-4 mr-1.5" />
              <span>Book a 30-Min Walkthrough</span>
            </Button>

            <Link
              href="/"
              className="text-xs font-bold text-[#0082CA] hover:text-[#0D2040] underline underline-offset-4 px-3 py-2"
            >
              Return to Homepage
            </Link>
          </div>

          {/* Next-Step Cross-Sell: FlowReach AI */}
          <div className="mb-8 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                While You Wait · Convert More Leads Automatically
              </p>
              <p className="text-sm font-bold text-[#0D2040] mt-0.5">
                Fixing SEO brings more enquiries — reply to every WhatsApp lead in under 3 seconds with FlowReach AI.
              </p>
            </div>
            <Link
              href="/services/ai-business-automation"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0D2040] hover:bg-[#16305c] text-white font-bold text-xs px-4 py-2.5 shrink-0 transition-colors"
            >
              Explore FlowReach AI →
            </Link>
          </div>

          <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#0082CA]" />
              <ProtectedPhone
                variant="primary"
                className="font-semibold text-[#0D2040] hover:text-[#0082CA]"
              />
            </span>
            <span className="hidden sm:inline text-slate-300">&bull;</span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#0082CA]" />
              <ProtectedEmail
                variant="primary"
                className="font-semibold text-[#0D2040] hover:text-[#0082CA]"
              />
            </span>
            <span className="hidden sm:inline text-slate-300">&bull;</span>
            <span>
              {siteConfig.businessHours.days}: {siteConfig.businessHours.hours}
            </span>
          </div>
        </div>
      </Container>
    </div>
  );
}
