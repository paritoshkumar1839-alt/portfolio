"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* ------------------------------------------------------------------ *
 * Dine-in ordering — the end-to-end service flow, drawn as a Figma
 * canvas. Three swimlanes: the diners' ordering web app, the UrbanPiper
 * POS that everything runs through, and the waiter (the same POS app,
 * signed in with waiter access). Drag to pan, zoom with the controls.
 * All positions are canvas pixels at 100%.
 * ------------------------------------------------------------------ */

const IMG = "/work/dine-in-ordering";
const W = 2440;
const H = 1450;

const BLUE = "#0d99ff"; // Figma prototype noodle — screen to screen
const LIME = "#dcff05"; // through the POS — data between apps

type Side = "l" | "r" | "t" | "b";
type Box = { x: number; y: number; w: number; h: number };

const PHONE = { w: 132, h: 287 };
const ROW1 = 150;
const ROW2 = 520;
const POS_Y = 940;
const WAITER_Y = 1180;

// Diner screens (real designs, cropped from the final screens).
const SCREENS: Record<string, Box & { label: string; src?: string }> = {
  qr: { x: 80, y: ROW1 + 40, w: 132, h: 200, label: "Table tent" },
  login: { x: 280, y: ROW1, ...PHONE, label: "Sign in", src: "login" },
  invite: { x: 480, y: ROW1, ...PHONE, label: "Invite the table", src: "invite" },
  join: { x: 480, y: ROW2, ...PHONE, label: "Friend joins", src: "join" },
  menu: { x: 760, y: ROW1, ...PHONE, label: "Menu", src: "menu" },
  item: { x: 960, y: ROW1, ...PHONE, label: "Item & variants", src: "item" },
  cart: { x: 1160, y: ROW1, ...PHONE, label: "Cart", src: "cart" },
  ordered: { x: 1440, y: ROW1, ...PHONE, label: "Ordered items", src: "ordered" },
  call: { x: 1640, y: ROW2, ...PHONE, label: "Need assistance?", src: "call-waiter" },
  bill: { x: 1840, y: ROW1, ...PHONE, label: "Your bill", src: "bill" },
  tip: { x: 2040, y: ROW1, ...PHONE, label: "Tip", src: "tip" },
  paid: { x: 2240, y: ROW1, ...PHONE, label: "Paid", src: "paid" },
};

// What the POS does at each step.
const POS: Record<string, Box & { title: string; meta: string; who?: string }> = {
  setup: { x: 50, y: POS_Y, w: 190, h: 112, title: "Menu, tables & brand kit", meta: "Set up once: table QR codes, menu, logo, colours, type", who: "Manager" },
  open: { x: 260, y: POS_Y, w: 180, h: 112, title: "Table 17 opened", meta: "Session tied to the host's phone number" },
  guest: { x: 460, y: POS_Y, w: 180, h: 112, title: "Guest added", meta: "Same table, same running bill" },
  order: { x: 1136, y: POS_Y, w: 180, h: 112, title: "Order on Table 17", meta: "Every order adds to one table bill" },
  status: { x: 1416, y: POS_Y, w: 180, h: 112, title: "Item status", meta: "In prep → Served, live on the diner's phone" },
  request: { x: 1616, y: POS_Y, w: 180, h: 112, title: "Request routed", meta: "To the waiter serving Table 17" },
  pay: { x: 2140, y: POS_Y, w: 230, h: 112, title: "Bill settled", meta: "Tip & service charge applied, payment recorded, table freed" },
};

// The waiter's side — wireframes of the POS app with waiter access.
type WaiterNode = Box & { label: string; head: string; rows: [string, string?][]; cta?: string; hot?: number };
const WAITER: Record<string, WaiterNode> = {
  tables: {
    x: 260, y: WAITER_Y, w: 180, h: 210, label: "My tables",
    head: "My tables · 4",
    rows: [["Table 12", "Free"], ["Table 17", "Occupied"], ["Table 18", "Free"], ["Table 21", "Bill"]],
    hot: 1,
  },
  order: {
    x: 1136, y: WAITER_Y, w: 180, h: 210, label: "New order",
    head: "Table 17 · new order",
    rows: [["Choc. Cake Slice", "×1"], ["Banana Pudding", "×1"], ["Mini Choc. Cake", "×1"]],
    cta: "Accept",
  },
  served: {
    x: 1416, y: WAITER_Y, w: 180, h: 210, label: "Mark served",
    head: "Table 17 · 5 items",
    rows: [["Choc. Cake Slice", "Served"], ["Banana Pudding", "In prep"], ["Mocha Cupcake", "Served"]],
    cta: "Mark served", hot: 1,
  },
  request: {
    x: 1616, y: WAITER_Y, w: 180, h: 210, label: "Table request",
    head: "Requests",
    rows: [["Table 17", "Water"], ["Table 21", "Bill"]],
    cta: "On my way", hot: 0,
  },
  bill: {
    x: 2140, y: WAITER_Y, w: 230, h: 210, label: "Bill & payment",
    head: "Table 17 · ₹3,097",
    rows: [["Paid online", "UPI"], ["Tip", "₹50"]],
    cta: "Close table", hot: 0,
  },
};

type Edge = {
  from: string;
  fs: Side;
  to: string;
  ts: Side;
  label?: string;
  kind?: "step" | "pos";
  bend?: number; // pushes the curve out (used for the "order more" loop)
};

const EDGES: Edge[] = [
  { from: "qr", fs: "r", to: "login", ts: "l", label: "Scan" },
  { from: "login", fs: "r", to: "invite", ts: "l" },
  { from: "invite", fs: "b", to: "join", ts: "t", label: "Code or link" },
  { from: "invite", fs: "r", to: "menu", ts: "l" },
  { from: "join", fs: "r", to: "menu", ts: "l", label: "Same menu" },
  { from: "menu", fs: "r", to: "item", ts: "l" },
  { from: "item", fs: "r", to: "cart", ts: "l", label: "Add" },
  { from: "cart", fs: "r", to: "ordered", ts: "l", label: "Place order" },
  { from: "ordered", fs: "t", to: "menu", ts: "t", label: "Order more · same bill", bend: 90 },
  { from: "ordered", fs: "r", to: "call", ts: "t", label: "Need help?" },
  { from: "ordered", fs: "r", to: "bill", ts: "l", label: "View bill" },
  { from: "bill", fs: "r", to: "tip", ts: "l" },
  { from: "tip", fs: "r", to: "paid", ts: "l", label: "Pay" },

  { from: "setup", fs: "t", to: "qr", ts: "b", kind: "pos", label: "Brand & QR" },
  { from: "login", fs: "b", to: "open", ts: "t", kind: "pos" },
  { from: "join", fs: "b", to: "guest", ts: "t", kind: "pos" },
  { from: "cart", fs: "b", to: "order", ts: "t", kind: "pos" },
  { from: "status", fs: "t", to: "ordered", ts: "b", kind: "pos", label: "Live status" },
  { from: "call", fs: "b", to: "request", ts: "t", kind: "pos" },
  { from: "paid", fs: "b", to: "pay", ts: "t", kind: "pos" },

  { from: "open", fs: "b", to: "w:tables", ts: "t", kind: "pos", label: "Occupied" },
  { from: "order", fs: "b", to: "w:order", ts: "t", kind: "pos", label: "Order alert" },
  { from: "w:served", fs: "t", to: "status", ts: "b", kind: "pos", label: "Served" },
  { from: "request", fs: "b", to: "w:request", ts: "t", kind: "pos", label: "Ping" },
  { from: "pay", fs: "b", to: "w:bill", ts: "t", kind: "pos" },
];

function box(id: string): Box {
  if (id.startsWith("w:")) return WAITER[id.slice(2)];
  return SCREENS[id] ?? POS[id];
}

function anchor(b: Box, s: Side): [number, number] {
  if (s === "l") return [b.x, b.y + b.h / 2];
  if (s === "r") return [b.x + b.w, b.y + b.h / 2];
  if (s === "t") return [b.x + b.w / 2, b.y];
  return [b.x + b.w / 2, b.y + b.h];
}

const DIR: Record<Side, [number, number]> = { l: [-1, 0], r: [1, 0], t: [0, -1], b: [0, 1] };

function curve(e: Edge) {
  const [x1, y1] = anchor(box(e.from), e.fs);
  const [x2, y2] = anchor(box(e.to), e.ts);
  const k = e.bend ?? Math.max(36, Math.hypot(x2 - x1, y2 - y1) / 2.4);
  const [d1x, d1y] = DIR[e.fs];
  const [d2x, d2y] = DIR[e.ts];
  const c1 = [x1 + d1x * k, y1 + d1y * k];
  const c2 = [x2 + d2x * k, y2 + d2y * k];
  const mid = [(x1 + 3 * c1[0] + 3 * c2[0] + x2) / 8, (y1 + 3 * c1[1] + 3 * c2[1] + y2) / 8];
  return { d: `M${x1},${y1} C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${x2},${y2}`, start: [x1, y1], mid };
}

/* ---------------- canvas pieces ---------------- */

function FrameLabel({ children }: { children: ReactNode }) {
  return <span className="absolute -top-5 left-0 whitespace-nowrap text-[11px] leading-none text-white/55">{children}</span>;
}

function Lane({ y, h, name, sub, dot }: { y: number; h: number; name: string; sub: string; dot: string }) {
  return (
    <div
      className="absolute rounded-[10px] border border-white/[0.09] bg-white/[0.025]"
      style={{ left: 30, top: y, width: W - 60, height: h }}
    >
      <span className="absolute left-4 top-3 flex items-center gap-2 rounded-[6px] bg-[#383838] px-2.5 py-1 text-[12px] font-semibold text-white">
        <span className="size-2 rounded-full" style={{ background: dot }} />
        {name}
        <span className="font-normal text-white/55">{sub}</span>
      </span>
    </div>
  );
}

function TableTent({ b }: { b: Box }) {
  // A deterministic QR-ish pattern.
  const cells = Array.from({ length: 81 }, (_, i) => ((Math.imul(i + 7, 2654435761) >>> 0) % 7 < 3 ? 1 : 0));
  return (
    <div className="absolute" style={{ left: b.x, top: b.y, width: b.w, height: b.h }}>
      <FrameLabel>Table tent</FrameLabel>
      <div className="flex size-full flex-col items-center justify-center rounded-[12px] bg-[#cdeee0] p-3 text-[#16352a]">
        <div className="grid grid-cols-9 gap-px rounded bg-white p-1.5">
          {cells.map((c, i) => {
            const r = Math.floor(i / 9);
            const col = i % 9;
            const finder = (r < 3 && col < 3) || (r < 3 && col > 5) || (r > 5 && col < 3);
            return <span key={i} className={`size-[7px] ${finder || c ? "bg-[#16352a]" : "bg-white"}`} />;
          })}
        </div>
        <p className="mt-3 text-[13px] font-bold">Table 17</p>
        <p className="text-[10px] opacity-70">Scan to order</p>
      </div>
    </div>
  );
}

function Screen({ b }: { b: Box & { label: string; src?: string } }) {
  return (
    <div className="absolute" style={{ left: b.x, top: b.y, width: b.w, height: b.h }}>
      <FrameLabel>{b.label}</FrameLabel>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${IMG}/${b.src}.png`}
        alt={b.label}
        draggable={false}
        className="size-full rounded-[14px] object-cover shadow-[0_6px_24px_-8px_rgb(0_0_0/0.6)]"
      />
    </div>
  );
}

function PosNode({ b }: { b: Box & { title: string; meta: string; who?: string } }) {
  return (
    <div
      className="absolute flex flex-col justify-between rounded-[10px] border border-[#dcff05]/30 bg-[#262626] p-3"
      style={{ left: b.x, top: b.y, width: b.w, height: b.h }}
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#dcff05]">
          <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden>
            <path d="M5 0l5 5-5 5-5-5z" fill="currentColor" />
          </svg>
          POS
        </span>
        {b.who && <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/70">{b.who}</span>}
      </div>
      <div>
        <p className="text-[13px] font-semibold leading-[17px] text-white">{b.title}</p>
        <p className="mt-1 text-[11px] leading-[14px] text-white/55">{b.meta}</p>
      </div>
    </div>
  );
}

function WaiterScreen({ n }: { n: WaiterNode }) {
  return (
    <div className="absolute" style={{ left: n.x, top: n.y, width: n.w, height: n.h }}>
      <FrameLabel>{n.label}</FrameLabel>
      <div className="flex size-full flex-col rounded-[14px] border border-white/10 bg-[#f6f6f4] p-2.5 text-[#1e1e1e] shadow-[0_6px_24px_-8px_rgb(0_0_0/0.6)]">
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#1e1e1e]/50">POS · Waiter</span>
          <span className="size-4 rounded-full bg-[#ffb35c]" />
        </div>
        <p className="mt-1.5 text-[12px] font-bold leading-[15px]">{n.head}</p>
        <div className="mt-2 flex-1 space-y-1">
          {n.rows.map(([a, b], i) => (
            <div
              key={a}
              className={`flex items-center justify-between rounded-[6px] px-2 py-1.5 text-[10px] ${
                i === n.hot ? "bg-[#ffe6c7] font-semibold" : "bg-white"
              }`}
            >
              <span>{a}</span>
              {b && <span className="text-[#1e1e1e]/60">{b}</span>}
            </div>
          ))}
        </div>
        {n.cta && (
          <span className="mt-2 rounded-[6px] bg-[#1e1e1e] py-1.5 text-center text-[10px] font-semibold text-white">
            {n.cta}
          </span>
        )}
      </div>
    </div>
  );
}

const STAGES: { n: string; t: string; x: number; w: number }[] = [
  { n: "01", t: "Arrive & sign in", x: 60, w: 380 },
  { n: "02", t: "Gather the table", x: 460, w: 190 },
  { n: "03", t: "Browse & order", x: 740, w: 570 },
  { n: "04", t: "During the meal", x: 1420, w: 370 },
  { n: "05", t: "Bill, tip & pay", x: 1820, w: 560 },
];

function Canvas() {
  return (
    <div className="relative select-none" style={{ width: W, height: H }}>
      {STAGES.map((s) => (
        <div key={s.n} className="absolute top-[30px] border-b border-dashed border-white/20 pb-2" style={{ left: s.x, width: s.w }}>
          <span className="text-[12px] font-semibold text-[#0d99ff]">{s.n}</span>
          <span className="ml-2 text-[14px] font-semibold text-white">{s.t}</span>
        </div>
      ))}

      <Lane y={90} h={770} name="Diners" sub="Ordering web app · scan the QR, no install" dot={BLUE} />
      <Lane y={890} h={190} name="UrbanPiper POS" sub="The hub every app talks to" dot={LIME} />
      <Lane y={1120} h={300} name="Waiter" sub="Same POS app · waiter access" dot="#ffb35c" />

      {/* sub-row label for the friends' phones */}
      <span className="absolute text-[11px] text-white/45" style={{ left: 300, top: ROW2 + 110 }}>
        Friends &amp; anyone
        <br />
        at the table →
      </span>

      <svg className="pointer-events-none absolute inset-0" width={W} height={H} aria-hidden>
        <defs>
          {[["blue", BLUE], ["lime", LIME]].map(([id, c]) => (
            <marker key={id} id={`arrow-${id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill={c} />
            </marker>
          ))}
        </defs>
        {EDGES.map((e) => {
          const { d, start } = curve(e);
          const pos = e.kind === "pos";
          const c = pos ? LIME : BLUE;
          return (
            <g key={`${e.from}-${e.to}`}>
              <path
                d={d}
                fill="none"
                stroke={c}
                strokeWidth={2}
                strokeDasharray={pos ? "6 5" : undefined}
                markerEnd={`url(#arrow-${pos ? "lime" : "blue"})`}
                opacity={pos ? 0.85 : 1}
              />
              <circle cx={start[0]} cy={start[1]} r={4} fill={c} />
            </g>
          );
        })}
      </svg>

      <TableTent b={SCREENS.qr} />
      {Object.entries(SCREENS)
        .filter(([id]) => id !== "qr")
        .map(([id, b]) => (
          <Screen key={id} b={b} />
        ))}
      {Object.entries(POS).map(([id, b]) => (
        <PosNode key={id} b={b} />
      ))}
      {Object.entries(WAITER).map(([id, n]) => (
        <WaiterScreen key={id} n={n} />
      ))}

      {/* noodle labels sit above everything */}
      {EDGES.filter((e) => e.label).map((e) => {
        const { mid } = curve(e);
        const pos = e.kind === "pos";
        return (
          <span
            key={`l-${e.from}-${e.to}`}
            className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold"
            style={{ left: mid[0], top: mid[1], background: pos ? LIME : BLUE, color: pos ? "#111" : "#fff" }}
          >
            {e.label}
          </span>
        );
      })}

      {/* a collaborator's cursor, Figma style */}
      <span className="pointer-events-none absolute flex items-start" style={{ left: 1010, top: 560 }} aria-hidden>
        <svg width="16" height="16" viewBox="0 0 16 16">
          <path d="M1 1l5.5 13 2-5.5L14 6.5z" fill="#7b61ff" stroke="white" strokeWidth="1.2" />
        </svg>
        <span className="ml-0.5 mt-3 rounded-[4px] bg-[#7b61ff] px-1.5 py-0.5 text-[11px] font-semibold text-white">Paritosh</span>
      </span>
    </div>
  );
}

const ZOOMS = [0.35, 0.5, 0.65, 0.8, 1];

export default function DineInFlow() {
  const scroller = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(0.5);
  const drag = useRef<{ x: number; y: number; l: number; t: number } | null>(null);

  // Start at a zoom that shows the first stages comfortably for the screen size.
  useEffect(() => {
    const w = scroller.current?.clientWidth ?? 1000;
    setZoom(w < 640 ? 0.35 : w < 1000 ? 0.5 : 0.65);
  }, []);

  function step(dir: 1 | -1) {
    const i = ZOOMS.findIndex((z) => z >= zoom - 0.001);
    setZoom(ZOOMS[Math.min(ZOOMS.length - 1, Math.max(0, (i < 0 ? 0 : i) + dir))]);
  }

  function fit() {
    const el = scroller.current;
    if (el) setZoom(Math.min(1, el.clientWidth / W));
  }

  return (
    <div className="overflow-hidden rounded-[12px] border border-white/10 bg-[#1e1e1e]">
      {/* Figma-ish top bar */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#2c2c2c] px-3 py-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <svg width="14" height="20" viewBox="0 0 38 57" aria-hidden className="shrink-0">
            <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1abcfe" />
            <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0acf83" />
            <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#ff7262" />
            <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#f24e1e" />
            <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#a259ff" />
          </svg>
          <span className="truncate text-[13px] text-white/60">
            Dine-in ordering <span className="text-white/30">/</span> <span className="text-white">Service flow</span>
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1 text-[12px] text-white/80">
          <button type="button" onClick={() => step(-1)} className="rounded px-2 py-0.5 hover:bg-white/10" aria-label="Zoom out">
            −
          </button>
          <span className="w-10 text-center tabular-nums">{Math.round(zoom * 100)}%</span>
          <button type="button" onClick={() => step(1)} className="rounded px-2 py-0.5 hover:bg-white/10" aria-label="Zoom in">
            +
          </button>
          <button type="button" onClick={fit} className="ml-1 rounded px-2 py-0.5 hover:bg-white/10">
            Fit
          </button>
        </div>
      </div>

      <div
        ref={scroller}
        data-lenis-prevent
        className="h-[min(78vh,760px)] cursor-grab overflow-auto overscroll-contain active:cursor-grabbing"
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") return; // touch scrolls natively
          const el = scroller.current!;
          drag.current = { x: e.clientX, y: e.clientY, l: el.scrollLeft, t: el.scrollTop };
          el.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          const el = scroller.current;
          if (!d || !el) return;
          el.scrollLeft = d.l - (e.clientX - d.x);
          el.scrollTop = d.t - (e.clientY - d.y);
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        <div style={{ width: W * zoom, height: H * zoom }}>
          <div style={{ transform: `scale(${zoom})`, transformOrigin: "0 0" }}>
            <Canvas />
          </div>
        </div>
      </div>

      {/* legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 bg-[#2c2c2c] px-3 py-2 text-[12px] text-white/70">
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-6 rounded bg-[#0d99ff]" /> Screen to screen
        </span>
        <span className="flex items-center gap-2">
          <span className="h-0 w-6 border-t-2 border-dashed border-[#dcff05]" /> Through the POS
        </span>
        <span className="ml-auto hidden text-white/40 sm:inline">Drag to pan</span>
      </div>
    </div>
  );
}
