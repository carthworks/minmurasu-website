"use client";

import React, { useState } from "react";
import { siteConfig } from "@/lib/site-config";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const STRONG_SIGNALS = [
  { area: "AI Search (GEO)", score: "100%", detail: "All 13 AI crawlers allowed, llms.txt live" },
  { area: "Performance", score: "100%", detail: "1.1s download, HTTP/2 & HTTP/3 enabled" },
  { area: "Security", score: "97%", detail: "HSTS preload, SPF & DMARC enforced" },
  { area: "Trust & E-E-A-T", score: "100%", detail: "Policies, About & Contact verified" },
];

const PRIORITY_FIXES = [
  { severity: "HIGH", label: "No analytics or conversion tracking installed" },
  { severity: "HIGH", label: "No lead or contact form on the landing page" },
  { severity: "HIGH", label: "Title tag too long for Google search results" },
  { severity: "MED", label: "No Google Maps embed, testimonials, or reviews" },
];

export default function MurasuScoreHeroCard() {
  const [tab, setTab] = useState<"fixes" | "strong">("fixes");

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xl space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-[#0082CA] block">
            Inside a Real Murasu Report
          </span>
          <p className="text-sm font-bold text-[#0D2040] mt-0.5">
            Sample: Cybersecurity Company Website
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-2xl bg-[#0D2040] text-white px-3.5 py-2 shrink-0">
          <div className="text-right">
            <span className="block text-[10px] font-mono text-sky-300 leading-none">
              MURASU SCORE
            </span>
            <span className="text-xl font-black leading-tight">94</span>
          </div>
          <span className="w-8 h-8 rounded-xl bg-emerald-500 text-white font-black text-base flex items-center justify-center">
            A
          </span>
        </div>
      </div>

      {/* Insight Banner */}
      <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 flex items-start gap-2.5">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-xs text-amber-900 leading-relaxed">
          <strong>Even an A-grade site was losing leads:</strong> 9 issues found
          (3 high priority) — Analytics &amp; Tracking scored{" "}
          <strong>C · 63</strong>.
        </p>
      </div>

      {/* Interactive Toggle */}
      <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1">
        <button
          type="button"
          onClick={() => setTab("fixes")}
          className={`rounded-lg py-2 text-xs font-bold transition-all cursor-pointer ${
            tab === "fixes"
              ? "bg-[#0D2040] text-white shadow-xs"
              : "text-slate-600 hover:text-[#0D2040]"
          }`}
        >
          What Needed Fixing (4)
        </button>
        <button
          type="button"
          onClick={() => setTab("strong")}
          className={`rounded-lg py-2 text-xs font-bold transition-all cursor-pointer ${
            tab === "strong"
              ? "bg-[#0D2040] text-white shadow-xs"
              : "text-slate-600 hover:text-[#0D2040]"
          }`}
        >
          Already Strong (4)
        </button>
      </div>

      {tab === "fixes" ? (
        <ul className="space-y-2.5">
          {PRIORITY_FIXES.map((fix) => (
            <li
              key={fix.label}
              className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 flex items-center gap-2.5 text-xs"
            >
              <span
                className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-extrabold shrink-0 ${
                  fix.severity === "HIGH"
                    ? "bg-rose-100 text-rose-700"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {fix.severity}
              </span>
              <span className="font-medium text-[#0D2040]">{fix.label}</span>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="space-y-2.5">
          {STRONG_SIGNALS.map((sig) => (
            <li
              key={sig.area}
              className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
            >
              <div className="flex items-start gap-2 min-w-0">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="font-bold text-[#0D2040] block">
                    {sig.area}
                  </span>
                  <span className="text-[11px] text-slate-600 block truncate">
                    {sig.detail}
                  </span>
                </div>
              </div>
              <span className="font-mono font-extrabold text-emerald-700 shrink-0">
                {sig.score}
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* Launch Instant Tool CTA */}
      <div className="pt-2 border-t border-slate-100 space-y-2">
        <a
          href={siteConfig.cta.seoAuditTool.href}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0082CA] hover:bg-[#006ca8] text-white font-bold text-xs sm:text-sm px-4 py-3 transition-colors shadow-sm"
        >
          <Sparkles className="w-4 h-4" />
          <span>Run Free Instant Murasu Score Now</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
        <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>100% confidential · No signup required · Results in ~15 seconds</span>
        </p>
      </div>
    </div>
  );
}
