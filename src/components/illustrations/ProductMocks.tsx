"use client";

import React, { useEffect, useRef, useState } from "react";
import { FileText, CheckCircle2, Flame, IndianRupee } from "lucide-react";

/** Adds `mm-run` once the element scrolls into view, so animations start when seen. */
function useRunWhenVisible<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setRun(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRun(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, run };
}

function CountUp({ to, run }: { to: number; run: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setN(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1800);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{n}</>;
}

const frame =
  "w-full max-w-[260px] rounded-2xl bg-white border border-slate-200 shadow-lg shadow-slate-900/5 overflow-hidden select-none";

/* ---------------- Murasu Score: gauge + checks ---------------- */
export function ScoreMock({ className = "" }: { className?: string }) {
  const { ref, run } = useRunWhenVisible<HTMLDivElement>();
  return (
    <div ref={ref} aria-hidden="true" className={`${frame} ${run ? "mm-run" : ""} ${className}`}>
      <div className="px-4 py-2 bg-sky-50 border-b border-sky-100 text-[10px] font-bold text-[#0082CA] flex justify-between">
        <span>Murasu Score</span>
        <span className="text-slate-400 font-mono">yourbusiness.in</span>
      </div>
      <div className="p-4 flex items-center gap-4">
        <div className="relative w-20 h-20 shrink-0">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#E2E8F0" strokeWidth="10" />
            <circle className="mm-gauge-arc" cx="50" cy="50" r="40" fill="none" stroke="#0082CA" strokeWidth="10" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-black text-[#0D2040] leading-none">
              <CountUp to={82} run={run} />
            </span>
            <span className="text-[9px] font-bold text-slate-400">/100</span>
          </div>
        </div>
        <ul className="space-y-1.5 text-[10px] font-semibold text-[#334155]">
          {["Google SEO", "AI search (GEO)", "Speed", "WhatsApp button"].map((l, i) => (
            <li key={l} className="mm-check flex items-center gap-1.5">
              <CheckCircle2 className={`w-3 h-3 ${i === 3 ? "text-[#F58220]" : "text-emerald-500"}`} />
              {l}
              {i === 3 && <span className="text-[#F58220]">· fix</span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------- FlowReach AI: WhatsApp chat ---------------- */
export function ChatMock({ className = "" }: { className?: string }) {
  const { ref, run } = useRunWhenVisible<HTMLDivElement>();
  return (
    <div ref={ref} aria-hidden="true" className={`${frame} ${run ? "mm-run" : ""} ${className}`}>
      <div className="px-4 py-2 bg-[#075E54] text-white text-[10px] font-bold flex items-center gap-2">
        <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[9px]">YB</span>
        <span>Your Business</span>
        <span className="ml-auto font-normal text-emerald-100">online</span>
      </div>
      <div className="p-3 space-y-1.5 bg-[#ECE5DD] min-h-[150px] text-[10px] leading-snug relative">
        <div className="mm-msg mm-msg-1 ml-auto w-fit max-w-[80%] rounded-lg rounded-tr-none bg-[#DCF8C6] px-2.5 py-1.5 text-[#0D2040]">
          Hi, can I get your price list?
        </div>
        <div className="mm-msg mm-msg-2 w-fit max-w-[85%] rounded-lg rounded-tl-none bg-white px-2.5 py-1.5 text-[#0D2040]">
          Hi! 👋 Here it is
          <span className="mt-1 flex items-center gap-1 rounded bg-slate-100 px-1.5 py-1 font-semibold">
            <FileText className="w-3 h-3 text-red-500" /> Price-list.pdf
          </span>
        </div>
        <div className="mm-msg mm-msg-3 flex gap-1">
          <span className="rounded-full bg-white border border-emerald-300 px-2 py-0.5 font-bold text-emerald-700">Book a call</span>
          <span className="rounded-full bg-white border border-slate-200 px-2 py-0.5 text-slate-500">Visit us</span>
        </div>
        <div className="mm-msg mm-msg-4 ml-auto w-fit rounded-lg rounded-tr-none bg-[#DCF8C6] px-2.5 py-1.5 text-[#0D2040]">
          Book a call
        </div>
        <div className="mm-msg mm-msg-5 mx-auto w-fit flex items-center gap-1 rounded-full bg-[#0D2040] text-white px-2.5 py-1 font-bold">
          <Flame className="w-3 h-3 text-[#F58220]" /> Hot lead · sent to your team
        </div>
        <span className="mm-typing absolute bottom-2 left-3 rounded-full bg-white px-2 py-0.5 text-slate-400">typing…</span>
      </div>
      <div className="px-3 py-1.5 text-[9px] font-bold text-emerald-700 bg-emerald-50 border-t border-emerald-100">
        Replied in under 3 seconds
      </div>
    </div>
  );
}

/* ---------------- Murasu Desk: pipeline ---------------- */
export function DeskMock({ className = "" }: { className?: string }) {
  const { ref, run } = useRunWhenVisible<HTMLDivElement>();
  return (
    <div ref={ref} aria-hidden="true" className={`${frame} ${run ? "mm-run" : ""} ${className}`}>
      <div className="px-4 py-2 bg-orange-50 border-b border-orange-100 text-[10px] font-bold text-[#F58220] flex justify-between">
        <span>Murasu Desk</span>
        <span className="text-slate-400">Pipeline</span>
      </div>
      <div className="p-3">
        <div className="grid grid-cols-3 text-[9px] font-bold text-slate-400 mb-1.5">
          <span className="px-1">New</span>
          <span className="px-1">Qualified</span>
          <span className="px-1">Won</span>
        </div>
        <div className="relative grid grid-cols-3 h-[62px] rounded-lg bg-slate-50 border border-slate-100">
          <div className="border-r border-dashed border-slate-200" />
          <div className="border-r border-dashed border-slate-200" />
          <div />
          <div className="mm-lead absolute top-1.5 left-0 w-1/3 px-1">
            <div className="rounded-md bg-white border border-[#0082CA]/40 shadow-sm p-1.5 text-[9px] leading-tight">
              <p className="font-bold text-[#0D2040]">New enquiry</p>
              <p className="text-slate-500">via WhatsApp</p>
              <p className="mt-0.5 font-bold text-[#F58220]">Score 82</p>
            </div>
          </div>
        </div>
        <div className="mm-invoice mt-2 flex items-center justify-between rounded-md bg-emerald-50 border border-emerald-200 px-2 py-1 text-[9px] font-bold text-emerald-700">
          <span className="flex items-center gap-1">
            <IndianRupee className="w-3 h-3" /> Invoice sent
          </span>
          <span>Paid ✓</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- The whole flow ---------------- */
function Connector({ label }: { label: string }) {
  return (
    <div className="flex lg:flex-col items-center justify-center gap-2 lg:w-28 shrink-0 py-2 lg:py-0">
      {/* horizontal on desktop */}
      <div className="hidden lg:block relative w-full h-2">
        <div className="absolute top-1/2 left-0 right-0 border-t-2 border-dashed border-slate-300" />
        <span className="mm-dot absolute top-0 w-2 h-2 rounded-full bg-[#F58220]" />
        <span className="mm-dot mm-dot-delay absolute top-0 w-2 h-2 rounded-full bg-[#F58220]" />
      </div>
      {/* vertical on mobile */}
      <div className="lg:hidden relative h-10 w-2">
        <div className="absolute left-1/2 top-0 bottom-0 border-l-2 border-dashed border-slate-300" />
        <span className="mm-dot-y absolute left-0 w-2 h-2 rounded-full bg-[#F58220]" />
      </div>
      <span className="text-[10px] font-bold text-slate-500 text-center leading-tight">{label}</span>
    </div>
  );
}

export function ProductFlowDiagram() {
  const { ref, run } = useRunWhenVisible<HTMLDivElement>();
  const node = (stage: string, name: string, mock: React.ReactNode, tone: string) => (
    <div className="flex flex-col items-center gap-3 flex-1 min-w-0">
      <span className={`mm-pulse rounded-full px-3 py-1 text-[11px] font-extrabold ${tone}`}>
        {stage} · {name}
      </span>
      {mock}
    </div>
  );
  return (
    <div ref={ref} className={`${run ? "mm-run" : ""}`}>
      <div className="flex flex-col lg:flex-row items-center lg:items-start">
        {node("01 Find", "Murasu Score", <ScoreMock />, "bg-sky-100 text-[#0082CA]")}
        <Connector label="Fix list → site gets found" />
        {node("02 Convert", "FlowReach AI", <ChatMock />, "bg-emerald-100 text-emerald-700")}
        <Connector label="Hot leads, synced live" />
        {node("03 Retain", "Murasu Desk", <DeskMock />, "bg-orange-100 text-[#F58220]")}
      </div>
      <div className="mt-6 mx-auto max-w-xl rounded-full border border-dashed border-slate-300 px-4 py-2 text-center text-xs font-semibold text-slate-500">
        ↺ Monthly report → we re-run Murasu Score → improve the funnel → repeat
      </div>
    </div>
  );
}
