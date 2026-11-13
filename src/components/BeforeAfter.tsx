"use client";

import { useCallback, useRef, useState } from "react";

/* ------------------------------------------------------------------ *
 * BeforeAfter — two versions of a screen stacked, with a handle to drag
 * between them (before on the left, after on the right). When a screen
 * went through more than one earlier version, chips switch which one
 * is compared against the shipped screen.
 * ------------------------------------------------------------------ */

export type Version = { label: string; src: string };

export default function BeforeAfter({
  before,
  after,
  alt,
  aspect = "1600 / 1040",
}: {
  /** Earlier versions, oldest first. */
  before: Version[];
  after: string;
  alt: string;
  aspect?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50); // % from the left
  const [v, setV] = useState(0);
  const [drag, setDrag] = useState(false);

  const move = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  return (
    <div>
      {before.length > 1 && (
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-text-faint">Compare</span>
          {before.map((b, k) => (
            <button
              key={b.src}
              type="button"
              aria-pressed={v === k}
              onClick={() => setV(k)}
              className={`rounded-full border px-3 py-1 text-[13px] font-semibold transition-colors ${
                v === k ? "border-cta bg-cta text-cta-ink" : "border-line-strong text-text-muted hover:text-text"
              }`}
            >
              {b.label}
            </button>
          ))}
          <span className="text-[13px] text-text-faint">→ Shipped</span>
        </div>
      )}

      <div
        ref={box}
        className={`relative touch-pan-y select-none overflow-hidden rounded-[10px] border border-line bg-white ${drag ? "cursor-grabbing" : "cursor-ew-resize"}`}
        style={{ aspectRatio: aspect }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDrag(true);
          move(e.clientX);
        }}
        onPointerMove={(e) => drag && move(e.clientX)}
        onPointerUp={() => setDrag(false)}
        onPointerCancel={() => setDrag(false)}
      >
        {/* after underneath, before clipped on top */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={after} alt={`After: ${alt}`} draggable={false} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={before[v].src}
          alt={`Before: ${alt}`}
          draggable={false}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)`, filter: "grayscale(1) contrast(0.92) brightness(0.96)" }}
        />
        {/* the before side reads as an older, muted print — same layout, so the comparison still lines up */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            clipPath: `inset(0 ${100 - pos}% 0 0)`,
            background: "rgb(20 20 30 / 0.06)",
            boxShadow: "inset 0 0 0 3px rgb(0 0 0 / 0.55)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[10px]"
          style={{ clipPath: `inset(0 0 0 ${pos}%)`, boxShadow: "inset 0 0 0 3px var(--color-cta, #dcff05)" }}
        />

        <span
          className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/80 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-opacity"
          style={{ opacity: pos < 12 ? 0 : 1 }}
        >
          Before{before.length > 1 ? ` · ${before[v].label}` : ""}
        </span>
        <span
          className="pointer-events-none absolute right-3 top-3 rounded-full bg-cta px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-cta-ink transition-opacity"
          style={{ opacity: pos > 88 ? 0 : 1 }}
        >
          After · Shipped
        </span>

        {/* the handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-cta"
          style={{ left: `${pos}%`, boxShadow: "0 0 0 1px rgb(0 0 0 / 0.35), 0 0 18px rgb(0 0 0 / 0.35)" }}
        >
          <button
            type="button"
            aria-label="Drag to compare before and after"
            role="slider"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
              if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
            }}
            className="pointer-events-auto absolute left-1/2 top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cta text-cta-ink shadow-lg"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
