"use client";

import React, { useEffect, useState } from "react";
import { PlayCircle, X } from "lucide-react";

/** Opens a short product demo (an .mp4 in /public/videos) in a simple overlay. */
export default function DemoVideoButton({
  src,
  title,
  label = "Watch 20-sec demo",
  className,
}: {
  src: string;
  title: string;
  label?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        <PlayCircle className="w-4 h-4" />
        <span>{label}</span>
      </button>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close demo"
              className="absolute -top-10 right-0 text-white/80 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
            <video
              src={src}
              controls
              autoPlay
              muted
              playsInline
              className="w-full rounded-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
}
