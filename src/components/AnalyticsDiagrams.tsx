import type { ReactNode } from "react";

/* ------------------------------------------------------------------ *
 * Atlas Analytics — process diagrams drawn the way they'd sit on a
 * Figma canvas: dotted board, named frames, nodes and connectors.
 * Content comes from the hand-off file; the drawing is a recreation.
 * ------------------------------------------------------------------ */

const INK = "#1e1e1e";
const BLUE = "#0d99ff"; // Figma selection blue
const GREEN = "#14ae5c";
const RED = "#f24822";

/** The dotted Figma board everything sits on. */
export function Canvas({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[14px] border border-line p-4 md:p-8 ${className}`}
      style={{
        color: INK,
        backgroundColor: "#f5f5f5",
        backgroundImage: "radial-gradient(rgb(0 0 0 / 0.12) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      }}
    >
      {children}
    </div>
  );
}

/** A named Figma frame: grey "# name" label above a white artboard. */
export function Frame({
  name,
  note,
  children,
  className = "",
}: {
  name: string;
  note?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-black/45">
        <span aria-hidden>#</span>
        {name}
      </p>
      <div className="h-[calc(100%-1.4rem)] rounded-[4px] bg-white p-4 shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_2px_6px_rgb(0_0_0/0.06)] md:p-5">
        {note && <p className="mb-4 text-[12px] leading-[17px] text-black/55">{note}</p>}
        {children}
      </div>
    </div>
  );
}

type Tone = "default" | "start" | "pain" | "good" | "ask" | "focus" | "later";

const TONES: Record<Tone, string> = {
  default: "border-black/15 bg-white",
  start: "border-transparent bg-[#1e1e1e] text-white",
  pain: "border-[#f24822]/40 bg-[#fff1ee]",
  good: "border-[#14ae5c]/50 bg-[#ebfff3]",
  ask: "border-[#ffc700] bg-[#fff8db]",
  focus: "border-[#0d99ff] bg-white ring-2 ring-[#0d99ff]/20",
  later: "border-dashed border-black/30 bg-white/60",
};

export function Node({ children, tone = "default", sub, className = "" }: { children: ReactNode; tone?: Tone; sub?: string; className?: string }) {
  return (
    <span
      className={`inline-flex flex-col rounded-[8px] border px-3 py-2 text-[12px] font-semibold leading-[16px] ${TONES[tone]} ${className}`}
    >
      {children}
      {sub && <span className={`mt-0.5 text-[11px] font-normal leading-[14px] ${tone === "start" ? "text-white/60" : "text-black/50"}`}>{sub}</span>}
    </span>
  );
}

/** Connector: points down on small screens, right from md up. */
export function Arrow({ label, color = INK }: { label?: string; color?: string }) {
  return (
    <span className="flex shrink-0 flex-col items-center justify-center gap-0.5 py-1 md:px-1 md:py-0">
      {label && <span className="text-[10px] font-semibold leading-none" style={{ color }}>{label}</span>}
      <svg width="34" height="10" viewBox="0 0 34 10" aria-hidden className="rotate-90 md:rotate-0">
        <path d="M0 5h30" stroke={color} strokeOpacity="0.55" strokeWidth="1.2" />
        <path d="M27 1.5 31.5 5 27 8.5" fill="none" stroke={color} strokeOpacity="0.7" strokeWidth="1.2" />
      </svg>
    </span>
  );
}

function Row({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`flex flex-col items-center md:flex-row ${className}`}>{children}</div>;
}

/* ---------------- 1 · The problem: how data travelled before ---------------- */

export function BeforeFlow() {
  return (
    <Frame name="Today · how a manager reads their business">
      <Row className="md:items-center">
        <Node tone="start" sub="Swiggy, Zomato, POS…">Every order</Node>
        <Arrow />
        <Node sub="passes through UrbanPiper">Atlas</Node>
        <Arrow />
        <Node sub="+ some in Prime">A few basic KPIs</Node>
        <Arrow label="not enough" color={RED} />
        <Node tone="pain" sub="per platform, per outlet">Download reports</Node>
        <Arrow />
        <Node tone="pain" sub="stitched by hand">Excel</Node>
        <Arrow />
        <Node tone="pain" sub="Atlas is just a data pipe">Decisions made elsewhere</Node>
      </Row>
    </Frame>
  );
}

/* ---------------- 2 · The tension ---------------- */

export function Tension() {
  return (
    <div className="grid items-stretch gap-6 md:grid-cols-[1fr_auto_1fr]">
      <Frame name="What managers asked for" className="h-full">
        <div className="grid max-w-[15rem] grid-cols-10 gap-1" aria-hidden>
          {Array.from({ length: 50 }).map((_, i) => (
            <span key={i} className="aspect-square rounded-[2px] bg-black/[0.08]" style={i % 7 === 3 ? { background: "#0d99ff33" } : undefined} />
          ))}
        </div>
        <p className="mt-4 text-[28px] font-bold leading-none tracking-[-0.02em]">50+ metrics</p>
        <p className="mt-1 text-[12px] text-black/55">Operations, lost orders, items, comparisons</p>
      </Frame>
      <span className="self-center text-center text-[13px] font-semibold text-black/40">vs</span>
      <Frame name="What the business needed" className="h-full">
        <div className="rounded-[6px] border border-black/10 p-3" aria-hidden>
          <span className="block h-1.5 w-16 rounded-full bg-black/20" />
          <span className="mt-2 block h-4 w-24 rounded-full bg-black/70" />
          <span className="mt-1.5 block h-1.5 w-8 rounded-full" style={{ background: GREEN }} />
          <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="mt-3 h-10 w-full">
            <polyline points="0,24 15,20 30,22 45,13 60,16 75,8 100,4" fill="none" stroke={BLUE} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <p className="mt-4 text-[28px] font-bold leading-none tracking-[-0.02em]">1 glance</p>
        <p className="mt-1 text-[12px] text-black/55">Know how the business is doing, without effort</p>
      </Frame>
    </div>
  );
}

/* ---------------- 3 · Information architecture ---------------- */

// Report tabs and drill-downs as named in the hand-off file.
type IASection = { name: string; color: string; reports: string[]; drill?: string[]; phase?: 2 };

const IA: IASection[] = [
  { name: "Analytics Home", color: "#1e1e1e", reports: ["Search across all metrics", "Metric cards by section", "Restricted → request access"] },
  {
    name: "Revenue",
    color: "#14ae5c",
    reports: ["Net Revenue", "Revenue Breakdown", "Avg Order Value", "Revenue by Location", "Revenue by Item", "Lost Revenue", "Lost Revenue Breakdown"],
    drill: ["Location specific", "Item specific"],
  },
  {
    name: "Orders",
    color: "#0d99ff",
    reports: ["Orders Received", "Order Performance", "Orders Breakdown", "Orders by Location", "Order Distribution", "Orders by Item", "Lost Orders", "Lost Orders Breakdown"],
    drill: ["Location specific", "Item specific"],
  },
  {
    name: "Operations",
    color: "#ff8a00",
    reports: ["Order Completion Time", "Order Completion Funnel", "Restaurant Availability", "Lost Orders", "Orders by Items", "Lost Orders Breakdown"],
  },
  {
    name: "Catalogue",
    color: "#e5b100",
    reports: ["Item Performance"],
    drill: ["Revenue Trend", "Units Sold", "Order Distribution", "Location Performance", "Popular Add-ons", "Variant Performance", "Offline Count", "Item Availability"],
  },
  {
    name: "Compare",
    color: "#9747ff",
    phase: 2,
    reports: ["Locations", "Items", "Platforms", "Brands", "Saved comparisons", "Recent comparisons"],
    drill: ["Location groups"],
  },
];

const LATER = ["Customers", "Feedback", "Campaigns", "Promos"];

/** One item hanging off a section's spine, sitemap style. */
function Leaf({ children, color, dashed }: { children: ReactNode; color: string; dashed?: boolean }) {
  return (
    <li className="relative pl-3">
      <span aria-hidden className="absolute left-0 top-1/2 h-px w-3 bg-black/25" />
      <span
        className={`block rounded-[4px] border bg-white px-2 py-1 text-[11px] leading-[14px] ${dashed ? "border-dashed border-black/30 text-black/60" : "border-black/12"}`}
        style={dashed ? undefined : { borderLeft: `3px solid ${color}` }}
      >
        {children}
      </span>
    </li>
  );
}

export function IATree() {
  return (
    <Frame name="Information architecture · Atlas Analytics">
      {/* legend */}
      <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-black/60">
        <span className="flex items-center gap-1.5"><span className="size-3 rounded-[3px] bg-[#1e1e1e]" />L2 · Section</span>
        <span className="flex items-center gap-1.5"><span className="h-3 w-4 rounded-[3px] border border-black/15 border-l-[3px] border-l-[#14ae5c] bg-white" />L3 · Report tab</span>
        <span className="flex items-center gap-1.5"><span className="h-3 w-4 rounded-[3px] border border-dashed border-black/35 bg-white" />L4 · Drill-down page</span>
        <span className="flex items-center gap-1.5"><span className="h-3 w-4 rounded-[3px] border-2 border-dashed border-[#9747ff]" />Phase 2</span>
      </div>

      <div>
        <div className="min-w-0">
          {/* L1 */}
          <div className="flex justify-center">
            <Node tone="start" sub="L1 · in the Atlas sidebar">Atlas Analytics</Node>
          </div>
          <div aria-hidden className="mx-auto h-4 w-px bg-black/30" />

          {/* L2 → L3 → L4 */}
          <div className="relative grid grid-cols-2 gap-x-3 gap-y-6 pt-4 md:grid-cols-3 lg:grid-cols-6">
            <span aria-hidden className="absolute left-[8.33%] right-[8.33%] top-0 hidden h-px bg-black/30 lg:block" />
            {IA.map((s) => (
              <div key={s.name} className={`relative ${s.phase ? "rounded-[8px] border-2 border-dashed border-[#9747ff]/60 p-1.5" : ""}`}>
                <span aria-hidden className={`absolute left-1/2 hidden h-4 w-px bg-black/30 lg:block ${s.phase ? "-top-[22px] h-[22px]" : "-top-4"}`} />
                {s.phase && <span className="absolute -top-2.5 right-2 rounded bg-[#9747ff] px-1.5 text-[9px] font-bold uppercase leading-[16px] text-white">Phase 2</span>}
                <span className="block rounded-[6px] px-2 py-2 text-center text-[12px] font-semibold text-white" style={{ background: s.color }}>
                  {s.name}
                </span>
                <ul className="ml-2 mt-2 space-y-1 border-l border-black/25 pb-0.5">
                  {s.reports.map((r) => (
                    <Leaf key={r} color={s.color}>{r}</Leaf>
                  ))}
                </ul>
                {s.drill && (
                  <ul className="ml-6 mt-1 space-y-1 border-l border-dashed border-black/25">
                    {s.drill.map((r) => (
                      <Leaf key={r} color={s.color} dashed>{r}</Leaf>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* global layer + cross-links */}
      <div className="mt-6 grid gap-3 border-t border-dashed border-black/15 pt-4 md:grid-cols-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-black/45">On every report</p>
          <p className="mt-1 text-[12px] leading-[17px]">Brand · Location · Platform filters, and a time comparison (default: vs previous period)</p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-black/45">Cross-links</p>
          <p className="mt-1 text-[12px] leading-[17px]">Revenue ⇄ Orders · Orders page stats strip → Analytics</p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-black/45">Added later, same structure</p>
          <p className="mt-1 flex flex-wrap gap-1">
            {LATER.map((n) => (
              <span key={n} className="rounded-[4px] border border-dashed border-black/30 px-1.5 py-0.5 text-[11px] text-black/60">{n}</span>
            ))}
          </p>
        </div>
      </div>
    </Frame>
  );
}

/* ---------------- 4 · User flows ---------------- */

export function ReadFlow() {
  return (
    <Frame name="Flow 1 · Reading a metric">
      <Row className="md:items-center">
        <Node tone="start" sub="Home, nav or Orders">Way in</Node>
        <Arrow />
        <Node sub="with trend vs previous period">Headline numbers</Node>
        <Arrow label="need more?" />
        <Node sub="related metrics">Tabs</Node>
        <Arrow />
        <Node sub="simplest that answers">One chart</Node>
        <Arrow />
        <Node sub="for the detail">Table</Node>
        <Arrow />
        <Node tone="good" sub="against an earlier one">Change the period</Node>
      </Row>
    </Frame>
  );
}

export function CompareFlow() {
  return (
    <Frame name="Flow 2 · Comparing performance">
      <Row className="md:items-center">
        <Node tone="start" sub="or reopen saved / recent">Compare home</Node>
        <Arrow />
        <Node sub="location, item, platform, brand">Pick a type</Node>
        <Arrow />
        <Node sub="data shows at once">Add 1st</Node>
        <Arrow label="next opens itself" color={BLUE} />
        <Node tone="good" sub="green marks the better one">Add 2nd</Node>
        <Arrow label="up to 4" />
        <Node tone="ask">Admin?</Node>
        <span className="flex flex-col items-center gap-2 md:ml-1 md:items-start">
          <span className="flex items-center gap-1"><Arrow label="yes" color={GREEN} /><Node tone="good">Save</Node></span>
          <span className="flex items-center gap-1"><Arrow label="no" /><Node>View only</Node></span>
        </span>
      </Row>
    </Frame>
  );
}

/* ---------------- 5 · System specs ---------------- */

/** Wireframe of the standard report, with Figma-style numbered annotation pins. */
export function ReportAnatomy() {
  const pin = (n: number) => (
    <span className="absolute -left-2 -top-2 flex size-5 items-center justify-center rounded-full text-[10px] font-bold text-white" style={{ background: BLUE }}>
      {n}
    </span>
  );
  return (
    <Frame name="Spec · Report template" note="Most reports share one layout, so learning one teaches them all.">
      <div className="space-y-3 rounded-[6px] border border-black/10 p-3" aria-hidden>
        <div className="relative grid grid-cols-3 gap-2">
          {pin(1)}
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-[4px] bg-black/[0.04] p-2">
              <span className="block h-1.5 w-2/3 rounded-full bg-black/20" />
              <span className="mt-1.5 block h-2.5 w-1/2 rounded-full bg-black/60" />
              <span className="mt-1 block h-1.5 w-5 rounded-full" style={{ background: GREEN }} />
            </div>
          ))}
        </div>
        <div className="relative flex gap-2">
          {pin(2)}
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2 w-10 rounded-full" style={{ background: i ? "rgb(0 0 0 / 0.15)" : BLUE }} />
          ))}
        </div>
        <div className="relative h-16 rounded-[4px] bg-black/[0.04]">
          {pin(3)}
          <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="size-full p-2">
            <polyline points="0,24 15,20 30,22 45,13 60,16 75,8 100,4" fill="none" stroke={BLUE} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <polyline points="0,26 15,25 30,21 45,20 60,19 75,15 100,13" fill="none" stroke={BLUE} strokeOpacity="0.45" strokeDasharray="3 3" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className="relative space-y-1">
          {pin(4)}
          {[0, 1, 2].map((i) => <span key={i} className="block h-1.5 rounded-full bg-black/15" />)}
        </div>
      </div>
      <ol className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px] leading-[15px] text-black/65">
        {["Numbers + trend", "Related tabs", "One chart, previous period dashed", "Table for detail"].map((t, i) => (
          <li key={t}><span className="font-bold" style={{ color: BLUE }}>{i + 1}</span> {t}</li>
        ))}
      </ol>
    </Frame>
  );
}

export function LoadingSpec() {
  const steps = [
    { t: "0 – 3.5s", what: "Skeleton + shimmer", w: "35%", tone: "bg-black/[0.06]" },
    { t: "3.5 – 7.5s", what: "“Taking longer than expected”", w: "40%", tone: "bg-[#fff8db]" },
    { t: "7.5s +", what: "Try again, this section only", w: "25%", tone: "bg-[#fff1ee]" },
  ];
  return (
    <Frame name="Spec · Loading" note="Each section loads on its own; one slow chart never blocks the page.">
      <div className="flex overflow-hidden rounded-[6px] border border-black/10">
        {steps.map((s) => (
          <div key={s.t} className={`${s.tone} border-l border-black/10 p-2.5 first:border-l-0`} style={{ width: s.w }}>
            <p className="text-[10px] font-bold uppercase tracking-[0.06em] text-black/45">{s.t}</p>
            <p className="mt-1 text-[11px] font-semibold leading-[14px]">{s.what}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-black/55">Order: numbers first → chart → table. Default date ranges keep common queries quick.</p>
    </Frame>
  );
}

export function EmptySpec() {
  const rows: [string, string, Tone][] = [
    ["Has access?", "Request access", "default"],
    ["Account set up?", "Finish setup", "default"],
    ["Enough data yet?", "Banner + help article", "default"],
    ["Full period has data?", "Grey “–” trend, reason on hover", "default"],
  ];
  return (
    <Frame name="Spec · Empty & restricted states" note="Never a broken report or a misleading zero.">
      <ol className="space-y-2">
        {rows.map(([q, out]) => (
          <li key={q} className="flex flex-wrap items-center gap-1">
            <Node tone="ask" className="min-w-[9.5rem]">{q}</Node>
            <span className="flex items-center"><Arrow label="no" color={RED} /></span>
            <Node>{out}</Node>
          </li>
        ))}
        <li className="flex items-center gap-1 pt-1">
          <span className="text-[11px] font-semibold" style={{ color: GREEN }}>All yes →</span>
          <Node tone="good">Full report</Node>
        </li>
      </ol>
    </Frame>
  );
}

export function ChartRules() {
  const ranges: [string, string][] = [
    ["1 day", "Hourly"],
    ["≤ 30 days", "Daily"],
    ["30–60 days", "Every 2nd day"],
    ["60–180 days", "Weekly"],
    ["180+ days", "Monthly"],
  ];
  return (
    <Frame name="Spec · Chart rules" note="Written once, so 3–4 engineers built 50+ charts the same way.">
      <div className="grid grid-cols-5 gap-1.5">
        {ranges.map(([r, g]) => (
          <div key={r} className="rounded-[4px] bg-black/[0.04] p-2 text-center">
            <p className="text-[10px] font-semibold text-black/45">{r}</p>
            <p className="mt-1 text-[11px] font-bold leading-[13px]">{g}</p>
          </div>
        ))}
      </div>
      <ul className="mt-3 space-y-1 text-[11px] leading-[15px] text-black/65">
        <li>Heatmaps use a relative scale; availability reads reversed (red = bad)</li>
        <li>Overlapping location groups count shared outlets once</li>
        <li>Compare: up to 4 columns, green only once there are 2+</li>
      </ul>
    </Frame>
  );
}

/* ---------------- Research: where the metric list came from ---------------- */

export function MetricSources() {
  const sources: [string, string][] = [
    ["Manager interviews", "Ranked by how often managers asked for each one"],
    ["Competitor review", "What restaurants already expected from other tools"],
    ["PM + data team", "Checked the data actually exists in UrbanPiper"],
  ];
  return (
    <Frame name="How the metric list was built">
      <Row className="md:items-center">
        <div className="flex w-full flex-col gap-2 md:w-auto">
          {sources.map(([s, d]) => (
            <Node key={s} sub={d} className="md:w-60">{s}</Node>
          ))}
        </div>
        <Arrow />
        <Node tone="ask" sub="dropped what was rare or not trackable">Filter</Node>
        <Arrow />
        <Node tone="good" sub="grouped by affinity mapping">50+ metrics</Node>
        <Arrow />
        <Node tone="start" sub="Revenue, Orders, Operations, Catalogue…">Information architecture</Node>
      </Row>
    </Frame>
  );
}

/* ---------------- Research: competitor benchmarking ---------------- */

type Level = 2 | 1 | 0; // ● strong · ◐ partial · ○ not found

export const COMPETITORS: { name: string; type: string; strength: string; gap: string; took: string }[] = [
  {
    name: "PetPooja",
    type: "POS · India",
    strength: "Very deep reporting: 80+ reports, item-wise sales, all outlets on one screen.",
    gap: "Report lists to dig through. Built around billing, not delivery-platform orders.",
    took: "Depth on items and outlets, but readable, not a report list.",
  },
  {
    name: "Deliverect",
    type: "Online-order integrator · Global",
    strength: "Revenue, orders and AOV split by channel, location and brand, with order issues.",
    gap: "Little on kitchen timings and why orders are lost.",
    took: "Brand · location · platform filters on every report.",
  },
  {
    name: "Takealytics",
    type: "Delivery analytics · UK",
    strength: "Delivery time, reviews, menu and promotions across platforms in one place.",
    gap: "A market view across restaurants, not the operator’s own kitchen.",
    took: "Delivery and prep time as first-class metrics.",
  },
  {
    name: "Toast",
    type: "POS · US",
    strength: "Clear sales summary, product mix, labour, and benchmarking against peers.",
    gap: "Built around the in-store POS, not aggregator orders.",
    took: "One organised summary instead of exports.",
  },
];

const MATRIX: [string, Level[]][] = [
  // PetPooja, Deliverect, Takealytics, Toast, Atlas
  ["Sales & revenue", [2, 2, 1, 2, 2]],
  ["Split by delivery platform", [1, 2, 2, 1, 2]],
  ["Item & menu performance", [2, 2, 2, 2, 2]],
  ["Lost orders, with reasons", [0, 1, 0, 0, 2]],
  ["Kitchen & delivery timings", [0, 0, 1, 1, 2]],
  ["Compare outlets, brands, platforms", [1, 2, 0, 2, 2]],
  ["Every number vs a previous period", [0, 1, 0, 1, 2]],
];

function Dot({ v }: { v: Level }) {
  const label = ["Not found", "Partial", "Strong"][v];
  return (
    <span title={label} aria-label={label} className="inline-block size-3.5 rounded-full border-[1.5px]" style={{
      borderColor: v ? INK : "rgb(0 0 0 / 0.25)",
      background: v === 2 ? INK : v === 1 ? `linear-gradient(90deg, ${INK} 50%, transparent 50%)` : "transparent",
    }} />
  );
}

export function CompetitorMatrix() {
  const cols = [...COMPETITORS.map((c) => c.name), "Atlas (goal)"];
  return (
    <Frame name="Benchmark · feature coverage">
      <div className="-mx-1 overflow-x-auto px-1">
        <table className="w-full min-w-[560px] border-collapse text-[12px]">
          <thead>
            <tr className="text-left">
              <th className="py-2 pr-3 font-semibold text-black/45">Capability</th>
              {cols.map((c, i) => (
                <th key={c} className={`px-2 py-2 text-center font-semibold ${i === cols.length - 1 ? "rounded-t-[6px] bg-[#0d99ff]/10 text-[#0d99ff]" : ""}`}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MATRIX.map(([cap, vals]) => {
              const gap = vals.slice(0, 4).every((v) => v < 2);
              return (
                <tr key={cap} className="border-t border-black/10">
                  <td className="py-2.5 pr-3 font-medium">
                    {cap}
                    {gap && <span className="ml-2 rounded bg-[#fff1ee] px-1.5 py-0.5 text-[10px] font-semibold text-[#f24822]">Gap</span>}
                  </td>
                  {vals.map((v, i) => (
                    <td key={i} className={`px-2 py-2.5 text-center ${i === vals.length - 1 ? "bg-[#0d99ff]/10" : ""}`}><Dot v={v} /></td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[11px] text-black/55">
        <span className="flex items-center gap-1.5"><Dot v={2} /> Strong</span>
        <span className="flex items-center gap-1.5"><Dot v={1} /> Partial</span>
        <span className="flex items-center gap-1.5"><Dot v={0} /> Not found</span>
        <span>· From each product’s public pages</span>
      </div>
    </Frame>
  );
}

export function CompetitorCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {COMPETITORS.map((c) => (
        <Frame key={c.name} name={c.name} className="h-full">
          <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-black/45">{c.type}</p>
          <dl className="mt-3 space-y-3 text-[12px] leading-[17px]">
            <div>
              <dt className="font-semibold" style={{ color: GREEN }}>Does well</dt>
              <dd className="mt-0.5 text-black/70">{c.strength}</dd>
            </div>
            <div>
              <dt className="font-semibold" style={{ color: RED }}>Falls short</dt>
              <dd className="mt-0.5 text-black/70">{c.gap}</dd>
            </div>
            <div className="rounded-[6px] bg-[#0d99ff]/[0.07] p-2">
              <dt className="font-semibold" style={{ color: BLUE }}>What we took</dt>
              <dd className="mt-0.5 text-black/75">{c.took}</dd>
            </div>
          </dl>
        </Frame>
      ))}
    </div>
  );
}

/* ---------------- Research: affinity mapping (FigJam) ---------------- */

const AFFINITY: { group: string; tone: string; notes: string[] }[] = [
  { group: "Revenue", tone: "bg-[#c9f0c4] text-[#16361a]", notes: ["Net Revenue", "Revenue Breakdown", "Average Order Value", "Revenue by Location", "Revenue by Item", "Lost Revenue"] },
  { group: "Orders", tone: "bg-[#bfe0fb] text-[#10304d]", notes: ["Orders Received", "Completed Orders", "Orders Breakdown", "Orders by Location", "Lost Orders", "Cancelled Orders"] },
  { group: "Operations", tone: "bg-[#ffd7a8] text-[#4a2a07]", notes: ["Avg Delivery Time", "Preparing Time", "Dispatching Time", "Order Funnel", "Order Failure Rate", "Availability"] },
  { group: "Catalogue", tone: "bg-[#fbe7a1] text-[#433507]", notes: ["Item Performance", "Category Performance", "Variant Performance", "Units Sold", "Offline Items", "Popular Add-ons"] },
];

const SHADOW = "0 1px 2px rgb(0 0 0 / 0.12), 0 6px 14px -6px rgb(0 0 0 / 0.22)";

function Sticky({ text, tone, tilt = 0 }: { text: string; tone: string; tilt?: number }) {
  return (
    <span
      className={`flex size-[72px] shrink-0 rounded-[3px] p-1.5 text-[10px] font-medium leading-[13px] ${tone}`}
      style={{ boxShadow: SHADOW, transform: tilt ? `rotate(${tilt}deg)` : undefined }}
    >
      {text}
    </span>
  );
}

export function AffinityBoard() {
  const loose = AFFINITY[0].notes.flatMap((_, i) => AFFINITY.map((g) => ({ text: g.notes[i], tone: g.tone })));
  return (
    <div className="grid gap-6">
      <Frame name="Research wall · unsorted" note="Every metric managers mentioned, one sticky each.">
        <div className="flex flex-wrap gap-2">
          {loose.map((n, i) => (
            <Sticky key={n.text} text={n.text} tone={n.tone} tilt={((i * 37) % 5) - 2} />
          ))}
        </div>
      </Frame>
      <div className="flex justify-center">
        <span className="rounded-full bg-[#1e1e1e] px-3 py-1 text-[11px] font-semibold text-white">Affinity mapping ↓</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {AFFINITY.map((g) => (
          <Frame key={g.group} name={g.group}>
            <div className="flex flex-wrap gap-1.5">
              {g.notes.map((n) => (
                <Sticky key={n} text={n} tone={g.tone} />
              ))}
            </div>
          </Frame>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Options explored, with the one that shipped ---------------- */

export function Options({
  name,
  options,
  outcome,
}: {
  name: string;
  options: { title: string; sub: string; picked?: boolean }[];
  outcome: ReactNode;
}) {
  return (
    <Frame name={name}>
      <div className="grid gap-3 md:grid-cols-3">
        {options.map((o, i) => (
          <div
            key={o.title}
            className={`rounded-[8px] border p-3.5 ${o.picked ? "border-[#14ae5c]/60 bg-[#ebfff3]" : "border-black/12 bg-white"}`}
          >
            <p className="flex items-center justify-between text-[11px] font-semibold text-black/45">
              Option {i + 1}
              {o.picked && <span style={{ color: GREEN }}>Shipped</span>}
            </p>
            <p className="mt-1.5 text-[13px] font-semibold leading-[18px]">{o.title}</p>
            <p className="mt-1 text-[12px] leading-[17px] text-black/55">{o.sub}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 border-t border-black/8 pt-3 text-[12.5px] leading-[19px] text-black/70">{outcome}</p>
    </Frame>
  );
}

/* ---------------- How a restaurant team uses it: spot → why → fix → check ---------------- */

export function FixLoop() {
  return (
    <Frame name="How a manager uses it · the loop">
      <Row className="md:items-center">
        <Node tone="pain" sub="a number is down vs last period">Spot the leak</Node>
        <Arrow />
        <Node tone="focus" sub="breakdown, reason, outlet, hour">Find why</Node>
        <Arrow />
        <Node sub="the outlet, item, platform or kitchen step">Fix the cause</Node>
        <Arrow />
        <Node tone="good" sub="same report, next period">Check it worked</Node>
        <Arrow label="repeat" color={GREEN} />
        <Node tone="start" sub="not a monthly Excel exercise">Part of the week</Node>
      </Row>
    </Frame>
  );
}
