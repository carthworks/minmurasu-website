"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Loader2,
  Presentation,
  X,
} from "lucide-react";

interface PdfDeckSlideshowProps {
  pdfUrl: string;
  title: string;
  downloadFileName?: string;
  triggerLabel?: string;
  triggerClassName?: string;
}

type PdfDocumentProxy = {
  numPages: number;
  getPage: (pageNumber: number) => Promise<{
    getViewport: (opts: { scale: number }) => { width: number; height: number };
    render: (opts: {
      canvasContext: CanvasRenderingContext2D;
      viewport: { width: number; height: number };
      canvas?: HTMLCanvasElement;
    }) => { promise: Promise<void>; cancel: () => void };
  }>;
  destroy?: () => Promise<void>;
};

export default function PdfDeckSlideshow({
  pdfUrl,
  title,
  downloadFileName,
  triggerLabel = "Preview Deck in Browser",
  triggerClassName = "w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs px-4 py-2.5 transition-colors cursor-pointer",
}: PdfDeckSlideshowProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rendering, setRendering] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [page, setPage] = useState(1);

  const pdfRef = useRef<PdfDocumentProxy | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const renderTaskRef = useRef<{ cancel: () => void } | null>(null);
  const touchStartX = useRef<number | null>(null);

  const goPrev = useCallback(() => {
    setPage((p) => Math.max(1, p - 1));
  }, []);

  const goNext = useCallback(() => {
    setPage((p) => (numPages > 0 ? Math.min(numPages, p + 1) : p));
  }, [numPages]);

  const openModal = useCallback(() => {
    setLoading(true);
    setError(null);
    setPage(1);
    setNumPages(0);
    setOpen(true);
    trackEvent("deck_preview_open", { deck_title: title });
  }, [title]);

  const closeModal = useCallback(() => {
    setOpen(false);
  }, []);

  // Load PDF document when modal opens
  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const loadingTask = pdfjs.getDocument({ url: pdfUrl });
        const doc = (await loadingTask.promise) as unknown as PdfDocumentProxy;
        if (cancelled) {
          doc.destroy?.();
          return;
        }
        pdfRef.current = doc;
        setNumPages(doc.numPages);
      } catch {
        if (!cancelled) {
          setError("Could not load the slide deck preview. You can still download or open the PDF directly.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
      renderTaskRef.current?.cancel();
      renderTaskRef.current = null;
      pdfRef.current?.destroy?.();
      pdfRef.current = null;
    };
  }, [open, pdfUrl]);

  // Render active page onto HiDPI canvas
  const renderCurrentPage = useCallback(async () => {
    const doc = pdfRef.current;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!doc || !canvas || !stage || numPages === 0) return;

    renderTaskRef.current?.cancel();

    try {
      const pdfPage = await doc.getPage(page);
      setRendering(true);
      const baseViewport = pdfPage.getViewport({ scale: 1 });

      const availW = Math.max(280, stage.clientWidth - 24);
      const availH = Math.max(220, stage.clientHeight - 24);
      const fitScale = Math.min(
        availW / baseViewport.width,
        availH / baseViewport.height
      );

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const renderViewport = pdfPage.getViewport({ scale: fitScale * dpr });

      canvas.width = Math.floor(renderViewport.width);
      canvas.height = Math.floor(renderViewport.height);
      canvas.style.width = `${Math.floor(renderViewport.width / dpr)}px`;
      canvas.style.height = `${Math.floor(renderViewport.height / dpr)}px`;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const task = pdfPage.render({
        canvasContext: ctx,
        viewport: renderViewport,
        canvas,
      });
      renderTaskRef.current = task;
      await task.promise;
    } catch (err: unknown) {
      // Ignore cancelled renders when user flips slides rapidly
      if (
        !(
          err &&
          typeof err === "object" &&
          "name" in err &&
          (err as { name?: string }).name === "RenderingCancelledException"
        )
      ) {
        setError("Could not render this slide.");
      }
    } finally {
      setRendering(false);
    }
  }, [numPages, page]);

  useEffect(() => {
    if (!open || loading || error || numPages === 0) return;
    const frame = requestAnimationFrame(() => {
      void renderCurrentPage();
    });
    return () => cancelAnimationFrame(frame);
  }, [open, loading, error, numPages, page, renderCurrentPage]);

  // Re-fit slide on window resize
  useEffect(() => {
    if (!open || numPages === 0) return;
    let timer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => renderCurrentPage(), 120);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, [open, numPages, renderCurrentPage]);

  // Lock body scroll & keyboard navigation
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      else if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "Home") {
        setPage(1);
      } else if (e.key === "End" && numPages > 0) {
        setPage(numPages);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, closeModal, goNext, goPrev, numPages]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 40) return;
    if (dx < 0) goNext();
    else goPrev();
  };

  const fileName =
    downloadFileName || pdfUrl.split("/").pop() || "sales-deck.pdf";

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className={triggerClassName}
      >
        <Presentation className="w-3.5 h-3.5 shrink-0" />
        <span>{triggerLabel}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} slideshow preview`}
          className="fixed inset-0 z-50 flex flex-col bg-[#071122]/95 backdrop-blur-md text-white"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#0D2040]/90 shrink-0">
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-white truncate">
                {title}
              </h2>
              {numPages > 0 && (
                <p className="text-[11px] text-slate-300 font-mono">
                  Slide {page} of {numPages} · Use ← / → keys or swipe
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={pdfUrl}
                download={fileName}
                onClick={() => trackEvent("deck_download", { deck_title: title })}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#F58220] hover:bg-[#e07116] px-3 py-1.5 text-xs font-bold text-white transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Download PDF</span>
              </a>
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors"
                title="Open raw PDF in new tab"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close slideshow"
                className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 p-1.5 text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Slide Stage */}
          <div
            ref={stageRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative flex-1 flex items-center justify-center overflow-hidden p-3 sm:p-6 select-none"
          >
            {loading ? (
              <div className="flex flex-col items-center gap-3 text-slate-300 text-sm">
                <Loader2 className="w-7 h-7 animate-spin text-[#F58220]" />
                <span>Loading deck slides…</span>
              </div>
            ) : error ? (
              <div className="max-w-md text-center space-y-4 bg-white/5 border border-white/15 rounded-2xl p-6">
                <p className="text-sm text-slate-200">{error}</p>
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F58220] px-4 py-2.5 text-xs font-bold text-white"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open PDF Directly
                </a>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={page <= 1}
                  aria-label="Previous slide"
                  className="hidden sm:inline-flex absolute left-4 z-10 items-center justify-center w-11 h-11 rounded-full bg-[#0D2040]/90 border border-white/20 text-white hover:bg-[#F58220] disabled:opacity-25 disabled:hover:bg-[#0D2040]/90 transition-colors cursor-pointer shadow-lg"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/15 bg-white">
                  <canvas ref={canvasRef} className="block" />
                  {rendering && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
                      <Loader2 className="w-6 h-6 animate-spin text-white" />
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  disabled={page >= numPages}
                  aria-label="Next slide"
                  className="hidden sm:inline-flex absolute right-4 z-10 items-center justify-center w-11 h-11 rounded-full bg-[#0D2040]/90 border border-white/20 text-white hover:bg-[#F58220] disabled:opacity-25 disabled:hover:bg-[#0D2040]/90 transition-colors cursor-pointer shadow-lg"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Bottom Scrubber / Slide Dots */}
          {numPages > 0 && !error && (
            <div className="px-4 sm:px-6 py-3 border-t border-white/10 bg-[#0D2040]/90 flex items-center justify-between gap-4 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                disabled={page <= 1}
                className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 disabled:opacity-30 px-3 py-1.5 text-xs font-bold text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Prev
              </button>

              <div className="flex items-center gap-1.5 overflow-x-auto max-w-full py-1">
                {Array.from({ length: numPages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPage(n)}
                    aria-label={`Go to slide ${n}`}
                    className={`h-7 min-w-7 px-2 rounded-lg text-[11px] font-mono font-bold transition-all cursor-pointer ${
                      n === page
                        ? "bg-[#F58220] text-white shadow-sm"
                        : "bg-white/10 text-slate-300 hover:bg-white/20"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={goNext}
                disabled={page >= numPages}
                className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 disabled:opacity-30 px-3 py-1.5 text-xs font-bold text-white transition-colors cursor-pointer"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
