"use client";

import { useEffect, useRef, useState } from "react";
import { Source_Sans_3 } from "next/font/google";

/* ------------------------------------------------------------------ *
 * PlatformIntro — a dummy screen: the Platforms page in Atlas, with the
 * popup that opens when a platform is clicked. It sets out the steps, what
 * to fill in and where to find it, with a short video and a link to the
 * docs. Drawn at the screens' 1600 × 1040 and scaled to fit, in the
 * UrbanPiper design system (Source Sans 3, Primary40, 2px corners).
 * ------------------------------------------------------------------ */

const sans = Source_Sans_3({ subsets: ["latin"], weight: ["400", "600"] });

const W = 1600;
const H = 1040;
const DIR = "/work/self-serve-go-live";

// design-system tokens
const P05 = "#F2F5FF";
const P20 = "#C6D2FF";
const P40 = "#3B5FEB";
const B10 = "#EAEAEA";
const B20 = "#D0D0D0";
const B60 = "#646464";
const B100 = "#171717";

type Platform = {
  id: string;
  name: string;
  /** Card on the Platforms page, in px of the 1600 × 1040 screen. */
  box: [number, number, number, number];
  idLabel: string;
  idWhere: string;
  urlWhere: string;
};

const PLATFORMS: Platform[] = [
  {
    id: "zomato",
    name: "Zomato",
    box: [30, 367, 755, 120],
    idLabel: "Zomato Restaurant ID",
    idWhere: "In the Zomato Restaurant Partner app, go to Outlet settings → Outlet info",
    urlWhere: "Open your restaurant on zomato.com and copy the link from your browser",
  },
  {
    id: "doordash",
    name: "DoorDash",
    box: [815, 367, 755, 120],
    idLabel: "DoorDash Store ID",
    idWhere: "In the DoorDash Merchant Portal, go to Settings → Store details",
    urlWhere: "Open your store on doordash.com and copy the link from your browser",
  },
  {
    id: "ubereats",
    name: "Uber Eats",
    box: [30, 517, 755, 120],
    idLabel: "Uber Eats Store ID",
    idWhere: "In Uber Eats Manager, go to Settings → Store information",
    urlWhere: "Open your store on ubereats.com and copy the link from your browser",
  },
  {
    id: "swiggy",
    name: "Swiggy",
    box: [815, 517, 755, 120],
    idLabel: "Swiggy Restaurant ID",
    idWhere: "In the Swiggy Partner app, go to Outlet → Outlet details",
    urlWhere: "Open your restaurant on swiggy.com and copy the link from your browser",
  },
];

// the "video": the shipped flow's screens, played in order
const CLIP = [2, 3, 4, 5, 6, 8, 9, 16, 17, 21];
const STEP_MS = 1600;

function Video({ name }: { name: string }) {
  const [playing, setPlaying] = useState(false);
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((k) => (k + 1) % CLIP.length), STEP_MS);
    return () => clearInterval(t);
  }, [playing]);

  const total = (CLIP.length * STEP_MS) / 1000;
  const now = (i * STEP_MS) / 1000;
  const fmt = (s: number) => `0:${String(Math.floor(s)).padStart(2, "0")}`;

  return (
    <div>
      <div className="relative overflow-hidden rounded-[2px] border bg-black" style={{ borderColor: B10, aspectRatio: "1600 / 1040" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${DIR}/demo/${String(CLIP[i]).padStart(2, "0")}.webp`}
          alt={`How to go live on ${name}, step ${i + 1}`}
          className="absolute inset-0 h-full w-full object-cover object-top"
          style={{ opacity: playing ? 1 : 0.55 }}
        />
        {!playing && (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label="Play video"
            className="absolute inset-0 flex items-center justify-center"
          >
            <span className="flex size-[72px] items-center justify-center rounded-full shadow-lg" style={{ background: P40 }}>
              <svg viewBox="0 0 24 24" className="ml-1 size-8" fill="#fff">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
        {/* controls */}
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-8 text-[15px] text-white">
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause" : "Play"}>
            <svg viewBox="0 0 24 24" className="size-6" fill="#fff">
              {playing ? <path d="M7 5h4v14H7zM13 5h4v14h-4z" /> : <path d="M8 5v14l11-7z" />}
            </svg>
          </button>
          <div className="h-[4px] flex-1 overflow-hidden rounded-full bg-white/30">
            <div className="h-full transition-[width] duration-300" style={{ width: `${((i + 1) / CLIP.length) * 100}%`, background: P40 }} />
          </div>
          <span className="tabular-nums">
            {fmt(now)} / {fmt(total)}
          </span>
        </div>
      </div>
      <p className="mt-3 text-[16px]" style={{ color: B60 }}>
        A quick walkthrough of the whole setup
      </p>
    </div>
  );
}

function External() {
  return (
    <svg viewBox="0 0 24 24" className="inline size-[0.9em] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

/** A field name that links out to where it's found on the platform (dummy link; the path shows on hover). */
function Find({ label, where }: { label: string; where: string }) {
  return (
    <a
      href="#"
      onClick={(e) => e.preventDefault()}
      title={`Where to find it: ${where}`}
      className="inline-flex items-baseline gap-1 font-semibold underline decoration-1 underline-offset-[3px] hover:no-underline"
      style={{ color: P40 }}
    >
      {label}
      <External />
    </a>
  );
}

function Modal({ p, onClose }: { p: Platform; onClose: () => void }) {
  const steps = [
    {
      t: `Add each store's ${p.name} details`,
      d: (
        <>
          Your stores are already listed. For each one, just add its <Find label={p.idLabel} where={p.idWhere} /> and{" "}
          <Find label="restaurant link" where={p.urlWhere} />.
        </>
      ),
    },
    { t: "Choose a menu for each store", d: <>We check every menu against {p.name}&rsquo;s rules, so you can fix any problems before you submit.</> },
    { t: "Submit — we take it from here", d: <>See each store&rsquo;s progress on this page. We&rsquo;ll email you as soon as your stores are live.</> },
  ];

  return (
    <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgb(23 23 23 / 0.5)" }} onClick={onClose}>
      <div
        role="dialog"
        aria-label={`Connect your stores to ${p.name}`}
        className="w-[1120px] rounded-[4px] bg-white"
        style={{ boxShadow: "0 8px 32px rgb(0 0 0 / 0.24)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* header */}
        <div className="flex items-start gap-4 border-b px-8 py-6" style={{ borderColor: B10 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${DIR}/intro/${p.id}.png`} alt="" className="size-14 rounded-[2px] border" style={{ borderColor: B10 }} />
          <div className="flex-1">
            <h2 className="text-[28px] font-semibold leading-[36px]" style={{ color: B100 }}>
              Connect your stores to {p.name}
            </h2>
            <p className="mt-1 text-[18px] leading-[26px]" style={{ color: B60 }}>
              Takes about 5 minutes. Most stores are live on {p.name} the same day.
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="flex size-10 items-center justify-center rounded-[2px] hover:bg-[#F5F5F5]">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke={B60} strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* body */}
        <div className="grid grid-cols-[1fr_1fr] gap-10 px-8 py-7">
          <Video key={p.id} name={p.name} />

          <div>
            <p className="text-[14px] font-semibold uppercase tracking-[0.08em]" style={{ color: B60 }}>
              How it works
            </p>
            <ol className="mt-4 space-y-5">
              {steps.map((s, k) => (
                <li key={s.t} className="flex gap-4">
                  <span
                    className="flex size-8 shrink-0 items-center justify-center rounded-full text-[16px] font-semibold"
                    style={{ background: P05, color: P40, border: `1px solid ${P20}` }}
                  >
                    {k + 1}
                  </span>
                  <div>
                    <p className="text-[18px] font-semibold leading-[26px]" style={{ color: B100 }}>{s.t}</p>
                    <p className="mt-0.5 text-[16px] leading-[24px]" style={{ color: B60 }}>{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="ml-12 mt-6 text-[16px]" style={{ color: B60 }}>
              Need help?{" "}
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="inline-flex items-center gap-1.5 font-semibold hover:underline"
                style={{ color: P40 }}
              >
                View help doc
                <External />
              </a>
            </p>
          </div>
        </div>

        {/* footer: CTA group, 12px apart */}
        <div className="flex items-center gap-3 border-t px-8 py-5" style={{ borderColor: B10 }}>
          <label className="mr-auto flex items-center gap-2 text-[16px]" style={{ color: B60 }}>
            <input type="checkbox" className="size-4" style={{ accentColor: P40 }} />
            Don&rsquo;t show this again
          </label>
          <button type="button" onClick={onClose} className="rounded-[2px] border bg-white px-5 py-2.5 text-[16px] font-semibold" style={{ borderColor: B20, color: B100 }}>
            Cancel
          </button>
          <button type="button" onClick={onClose} className="rounded-[2px] px-5 py-2.5 text-[16px] font-semibold text-white" style={{ background: P40 }}>
            Get started
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PlatformIntro({ still = false }: {
  /** A frozen frame for the video and explainer: Zomato's intro open, nothing clickable, no frame around it. */
  still?: boolean;
} = {}) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const [open, setOpen] = useState<Platform | null>(PLATFORMS[0]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={box}
      className={still ? "pointer-events-none absolute inset-0 overflow-hidden bg-white" : "relative w-full overflow-hidden rounded-[10px] border border-line bg-white"}
      style={still ? undefined : { aspectRatio: `${W} / ${H}` }}
      aria-hidden={still || undefined}
    >
      <div className={`${sans.className} absolute left-0 top-0 origin-top-left`} style={{ width: W, height: H, transform: `scale(${scale})` }}>
        {/* the Platforms page, with each card clickable */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${DIR}/demo/01.webp`} alt="Platforms page in Atlas" className="absolute inset-0 h-full w-full" />
        {!still &&
          PLATFORMS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-label={`Open ${p.name}`}
              onClick={() => setOpen(p)}
              className="absolute rounded-[2px] outline-offset-0 hover:outline hover:outline-2"
              style={{ left: p.box[0], top: p.box[1], width: p.box[2], height: p.box[3], outlineColor: P40 }}
            />
          ))}
        {!open && (
          <p className="absolute left-1/2 top-[720px] -translate-x-1/2 rounded-full px-5 py-2 text-[18px] font-semibold text-white" style={{ background: P40 }}>
            Click a platform to see its intro
          </p>
        )}
        {open && <Modal p={open} onClose={() => setOpen(null)} />}
      </div>
    </div>
  );
}
