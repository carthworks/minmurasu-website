"use client";

import { useState } from "react";
import { Check, Copy, Link2 } from "lucide-react";
import { buildUtmUrl, UTM_CHANNEL_PRESETS } from "@/lib/analytics";
import { siteConfig } from "@/lib/site-config";

const TARGET_PAGES = [
  { label: "Homepage (/)", value: "/" },
  { label: "Murasu Score (/murasu-score)", value: "/murasu-score" },
  { label: "FlowReach AI WhatsApp (/services/ai-business-automation)", value: "/services/ai-business-automation" },
  { label: "MIN MURASU CRM (/crm)", value: "/crm" },
  { label: "Free Audit Form (/free-audit)", value: "/free-audit" },
  { label: "Book Consultation (/book)", value: "/book" },
  { label: "Contact (/contact)", value: "/contact" },
  { label: "Services (/services)", value: "/services" },
  { label: "Chennai Services (/chennai)", value: "/chennai" },
  { label: "Pricing (/pricing)", value: "/pricing" },
  { label: "Insights (/insights)", value: "/insights" },
];

export default function UtmLinkBuilder() {
  const [path, setPath] = useState("/");
  const [source, setSource] = useState<string>(UTM_CHANNEL_PRESETS[0].source);
  const [medium, setMedium] = useState<string>(UTM_CHANNEL_PRESETS[0].medium);
  const [campaign, setCampaign] = useState<string>(UTM_CHANNEL_PRESETS[0].campaign);
  const [content, setContent] = useState("");
  const [copied, setCopied] = useState(false);

  const taggedUrl = buildUtmUrl(
    path,
    { source, medium, campaign, content: content || undefined },
    siteConfig.url
  );

  const applyPreset = (preset: (typeof UTM_CHANNEL_PRESETS)[number]) => {
    setSource(preset.source);
    setMedium(preset.medium);
    setCampaign(preset.campaign);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(taggedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-sky-50 text-[#0082CA] flex items-center justify-center">
            <Link2 className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[#0D2040]">
              UTM Shared Link Builder
            </h2>
            <p className="text-xs text-slate-500">
              Tag every LinkedIn, WhatsApp, Facebook, and email-signature link so traffic is attributed instead of Direct.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {UTM_CHANNEL_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                source === preset.source && medium === preset.medium
                  ? "border-[#0D2040] bg-[#0D2040] text-white"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <label className="block text-xs">
          <span className="font-semibold text-slate-600 block mb-1">Page</span>
          <select
            value={path}
            onChange={(e) => {
              setPath(e.target.value);
              setCopied(false);
            }}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800"
          >
            {TARGET_PAGES.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-xs">
          <span className="font-semibold text-slate-600 block mb-1">utm_source</span>
          <input
            type="text"
            value={source}
            onChange={(e) => {
              setSource(e.target.value);
              setCopied(false);
            }}
            placeholder="linkedin"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800"
          />
        </label>

        <label className="block text-xs">
          <span className="font-semibold text-slate-600 block mb-1">utm_medium</span>
          <input
            type="text"
            value={medium}
            onChange={(e) => {
              setMedium(e.target.value);
              setCopied(false);
            }}
            placeholder="social"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800"
          />
        </label>

        <label className="block text-xs">
          <span className="font-semibold text-slate-600 block mb-1">utm_campaign</span>
          <input
            type="text"
            value={campaign}
            onChange={(e) => {
              setCampaign(e.target.value);
              setCopied(false);
            }}
            placeholder="nov_post"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800"
          />
        </label>

        <label className="block text-xs">
          <span className="font-semibold text-slate-600 block mb-1">
            utm_content <span className="text-slate-400 font-normal">(optional)</span>
          </span>
          <input
            type="text"
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              setCopied(false);
            }}
            placeholder="founder_bio"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800"
          />
        </label>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
        <code className="flex-1 text-xs text-[#0D2040] break-all select-all">
          {taggedUrl}
        </code>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0D2040] hover:bg-[#16305c] text-white px-3 py-1.5 text-xs font-semibold transition-colors shrink-0 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Copy URL
            </>
          )}
        </button>
      </div>
    </section>
  );
}
