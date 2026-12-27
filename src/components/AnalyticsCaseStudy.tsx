import { ViewTransition, type ReactNode } from "react";
import Link from "next/link";
import AnalyticsDemo, { AnalyticsVideo } from "@/components/AnalyticsDemo";
import StudyViews from "@/components/StudyViews";
import Media from "@/components/Media";
import Reveal from "@/components/Reveal";
import PageNav from "@/components/PageNav";
import {
  AffinityBoard,
  BeforeFlow,
  Canvas,
  ChartRules,
  CompetitorCards,
  CompetitorMatrix,
  EmptySpec,
  FixLoop,
  IATree,
  LoadingSpec,
  MetricSources,
  Options,
  ReadFlow,
  ReportAnatomy,
  Tension,
} from "@/components/AnalyticsDiagrams";
import type { CaseStudy } from "@/lib/case-studies";

/* ------------------------------------------------------------------ *
 * Atlas Analytics — the full design process, mid-length: why the old
 * analytics wasn't enough, research (competitors, interviews, how the
 * metric list was built), define, IA & flows, explorations, Phase 1
 * beta, user testing, Phase 2 (Compare), impact. Diagrams are drawn
 * Figma-style from the hand-off file.
 * ------------------------------------------------------------------ */

const A = "/work/atlas-analytics";

const METRICS = [
  { value: "98%", label: "of Atlas accounts use it" },
  { value: "5,000+", label: "weekly active users" },
  { value: "8.5/10", label: "average in-app beta rating" },
  { value: "50+", label: "metrics, each read at a glance" },
];

const COL = "mx-auto w-full max-w-3xl px-6";
const WIDE = "mx-auto w-full max-w-6xl px-6";

/* ---------------- type + layout primitives ---------------- */

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-md bg-cta/10 px-2.5 py-1 text-[12px] font-semibold uppercase leading-[18px] tracking-[0.1em] text-cta">
      {children}
    </span>
  );
}

function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[13px] font-semibold uppercase leading-[20px] tracking-[0.12em] text-text-faint ${className}`}>
      {children}
    </p>
  );
}

function H3({ children }: { children: ReactNode }) {
  return <h3 className="mt-12 text-[20px] font-semibold leading-[26px] tracking-[-0.01em] text-text">{children}</h3>;
}

function P({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`mt-3 text-pretty text-[16px] leading-[26px] text-text-muted ${className}`}>{children}</p>;
}

/** Chapter opener: number, title, one-line summary. */
function Chapter({ n, id, title, sub }: { n: number; id: string; title: string; sub: string }) {
  return (
    <Reveal className={`${COL} mt-28 border-t border-line pt-14`}>
      <span id={id} aria-hidden className="block scroll-mt-28" />
      <Label>{String(n).padStart(2, "0")}</Label>
      <h2 className="mt-3 text-[32px] font-bold leading-[1.05] tracking-[-0.03em] text-text md:text-[40px]">{title}</h2>
      <p className="mt-3 text-[17px] leading-[27px] text-text-muted">{sub}</p>
    </Reveal>
  );
}

function Text({ children, className = "mt-10" }: { children: ReactNode; className?: string }) {
  return <Reveal as="section" className={`${COL} ${className}`}>{children}</Reveal>;
}

function Wide({ children, className = "mt-8" }: { children: ReactNode; className?: string }) {
  return <Reveal className={`${WIDE} ${className}`}>{children}</Reveal>;
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[10px] border border-line bg-surface p-5 ${className}`}>{children}</div>;
}

/** A screen at its natural aspect ratio (w × h are the image's pixel size). */
function Shot({ src, alt, w, h, caption, tag, shipped }: { src: string; alt: string; w: number; h: number; caption?: string; tag?: string; shipped?: boolean }) {
  return (
    <figure>
      {tag && (
        <p className={`mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] ${shipped ? "text-cta" : "text-text-faint"}`}>{tag}</p>
      )}
      <div className="relative overflow-hidden rounded-[10px] border border-line bg-white" style={{ aspectRatio: `${w} / ${h}` }}>
        <Media src={`${A}/${src}`} alt={alt} className="!object-contain" />
      </div>
      {caption && <figcaption className="mt-2.5 text-[13px] leading-[20px] text-text-faint">{caption}</figcaption>}
    </figure>
  );
}

function Quote({ children, by }: { children: ReactNode; by?: string }) {
  return (
    <blockquote className="mt-8 border-l-2 border-cta pl-5">
      <p className="text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-text md:text-[24px]">{children}</p>
      {by && <footer className="mt-2 text-[14px] text-text-muted">{by}</footer>}
    </blockquote>
  );
}

function Metrics() {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
      {METRICS.map((m) => (
        <div key={m.label}>
          <dt className="text-[40px] font-bold leading-none tracking-[-0.03em] text-cta md:text-[48px]">{m.value}</dt>
          <dd className="mt-2 text-[13px] leading-[20px] text-text-muted">{m.label}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Numbered grid of short cards: [title, body]. */
function Grid({ items, cols = "sm:grid-cols-2" }: { items: [string, string][]; cols?: string }) {
  return (
    <div className={`mt-6 grid gap-3 ${cols}`}>
      {items.map(([t, d], i) => (
        <Card key={t}>
          <p className="text-[13px] font-semibold text-cta">{String(i + 1).padStart(2, "0")}</p>
          <p className="mt-1.5 text-[16px] font-semibold leading-[23px] text-text">{t}</p>
          <p className="mt-1.5 text-[14px] leading-[22px] text-text-muted">{d}</p>
        </Card>
      ))}
    </div>
  );
}

/** Labelled rows in one box: [label, text]. Used for decisions and methods. */
function Rows({ rows, className = "mt-6", accent }: { rows: [string, ReactNode][]; className?: string; accent?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-[10px] border bg-surface ${accent ? "border-cta/40" : "border-line"} ${className}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-1 border-t border-line px-5 py-3.5 first:border-t-0 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
          <p className="text-[12px] font-semibold uppercase leading-[22px] tracking-[0.12em] text-text-faint">{k}</p>
          <div className="text-[15px] leading-[23px] text-text">{v}</div>
        </div>
      ))}
    </div>
  );
}

function Chips({ items, className = "mt-5" }: { items: string[]; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((p) => (
        <span key={p} className="rounded-full border border-line bg-surface px-3 py-1.5 text-[13px] text-text">{p}</span>
      ))}
    </div>
  );
}

/** A one-line takeaway, set apart from body text. */
function Callout({ children, className = "mt-6" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[10px] border border-cta/40 bg-cta/5 px-5 py-4 text-[17px] font-medium leading-[26px] text-text ${className}`}>
      {children}
    </div>
  );
}

/** A key decision: problem → decided → why → the manager decision it helps (highlighted). */
function Decision({ n, title, rows }: { n: number; title: string; rows: [string, ReactNode][] }) {
  return (
    <Text className="mt-16">
      <Label>Decision {String(n).padStart(2, "0")}</Label>
      <h3 className="mt-2 text-[22px] font-semibold leading-[28px] tracking-[-0.01em] text-text">{title}</h3>
      <div className="mt-5 overflow-hidden rounded-[10px] border border-line bg-surface">
        {rows.map(([k, v], i) => {
          const last = i === rows.length - 1;
          return (
            <div
              key={k}
              className={`grid gap-1 border-t px-5 py-3.5 first:border-t-0 sm:grid-cols-[9.5rem_1fr] sm:gap-6 ${last ? "border-cta/40 bg-cta/10" : "border-line"}`}
            >
              <p className={`text-[12px] font-semibold uppercase leading-[22px] tracking-[0.12em] ${last ? "text-cta" : "text-text-faint"}`}>{k}</p>
              <div className={`text-[15px] leading-[23px] ${last ? "font-semibold text-text" : "text-text"}`}>{v}</div>
            </div>
          );
        })}
      </div>
    </Text>
  );
}

const FACT_COLS: Record<number, string> = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-4" };

/** Headline facts in a strip of boxes: [value, label]. */
function Facts({ items, className = "mt-6" }: { items: [string, string][]; className?: string }) {
  return (
    <dl className={`grid gap-px overflow-hidden rounded-[10px] border border-line bg-line ${FACT_COLS[items.length] ?? "sm:grid-cols-3"} ${className}`}>
      {items.map(([v, l]) => (
        <div key={l} className="bg-surface px-5 py-4">
          <dt className="text-[22px] font-bold leading-[28px] tracking-[-0.02em] text-text">{v}</dt>
          <dd className="mt-1 text-[13px] leading-[19px] text-text-muted">{l}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------------- content ---------------- */

const SIGNALS: [string, string][] = [
  ["Customers told us", "Restaurants raised it with customer success and support: the analytics didn't answer their questions."],
  ["Owners exported to Excel", "To go any deeper, they downloaded reports and rebuilt the picture by hand, outside Atlas."],
  ["We lost deals to rivals", "Competitors were pitching stronger analytics, and sales was losing deals on it."],
  ["Few used the old module", "Usage of the existing analytics was low. It wasn't worth opening."],
];

const PARTICIPANTS = ["Restaurant owners", "Ops & area managers", "Cloud kitchens & multi-brand", "Large QSR chains"];

const GUIDE: [string, string][] = [
  ["Their routine", "What do you check every day and every week, and when?"],
  ["Their reports", "Which reports do you download, and what do you build from them in Excel?"],
  ["Their decisions", "What decisions do you make on menu, pricing, staff or platforms, and what data backs them?"],
  ["The gaps", "What do you wish Atlas, or any other tool, showed you?"],
];

const INSIGHTS: [string, string][] = [
  ["The picture is scattered", "Data sat across platforms, outlets and apps, and managers stitched it together in Excel. Nobody saw the whole business in one place."],
  ["They need more than sales", "Beyond revenue and orders, managers wanted operations, lost orders and item performance, including why orders were lost and how long the kitchen took."],
  ["A number alone means little", "“₹2.4L revenue” isn't good or bad on its own. Managers judge it against last week or last month."],
  ["They judge by comparing", "Which outlet, item or platform is doing better? Managers wanted to see it side by side, not across separate reports."],
];

const TEST_QS: { q: string; a: string; d: string }[] = [
  { q: "Can managers find what they're looking for?", a: "Found it", d: "Managers reached the metrics they were asked for, through Analytics Home and from inside their usual pages." },
  { q: "Can they understand what they see?", a: "Read it", d: "They read the key numbers and charts, and went on to pull their own insights from them." },
  { q: "Is the range of information enough?", a: "Wanted more", d: "The range held up, but people asked for more detail. That's where the changes below came from." },
];

const CHANGES: [string, string][] = [
  ["Internal names like “Snooze” and “Operations Rate Index” confused people", "Flagged for plain-word names, explained by the info button"],
  ["Some weren't sure what a metric meant", "An info button on every metric heading"],
  ["The time filter was easy to miss, yet every number depends on it", "Made it more prominent"],
  ["They wanted timings by the hour", "Hourly heatmaps, with cells you can click into"],
  ["They wanted to compare with any earlier period, and see item prices", "Custom comparison periods and average item price"],
  ["Sharing reports, deeper trends, category metrics", "Moved to the backlog"],
];

const LEAKS: [string, string, string][] = [
  ["Orders lost to rejections, cancellations and failures", "Order Performance and Lost Orders Breakdown: at which step orders fail, and on which platform or brand", "The outlet or platform that keeps rejecting or failing orders"],
  ["An outlet going offline at busy hours", "Restaurant Availability heatmap by hour; a cell opens the locations and offline minutes", "Opening hours and staffing at that outlet, at those hours"],
  ["A best-seller switched off at one outlet", "The item's report: offline count, offline time, and how it does by location", "Stock and prep for that item at that outlet"],
  ["Slow kitchens and late deliveries", "Order Completion Time split by stage: acknowledging, preparing, dispatching, delivering", "The one slow step, not the whole kitchen"],
];

const PHASES: [string, string][] = [
  ["Early 2024", "Research & design"],
  ["Apr 2024", "Phase 1 beta"],
  ["May 2024", "User tests"],
  ["Sep 2024", "Phase 2: Compare"],
  ["Oct 2024", "Location groups"],
  ["Later", "More modules"],
];

/* ---------------- quick read: the whole story in ~4 minutes ---------------- */

function QuickBlock({ tag, title, children }: { tag: string; title?: string; children?: ReactNode }) {
  return (
    <Reveal as="section" className={`${COL} mt-20`}>
      <Tag>{tag}</Tag>
      {title && <h2 className="mt-4 text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-text md:text-[34px]">{title}</h2>}
      {children}
    </Reveal>
  );
}

function QuickRead() {
  const decisions: { title: string; text: string; media: ReactNode }[] = [
    {
      title: "Every number answers “compared to when?”",
      text: "₹2.4L is neither good nor bad on its own. Every report names both periods (“Last 30D vs Prev 30D”) and draws the previous one as a dashed line, so a manager can tell a real drop from a normal week.",
      media: <Shot src="time-opt2.webp" alt="Revenue with the previous period dashed" w={1292} h={832} />,
    },
    {
      title: "Show why, not only what",
      text: "Lost orders broken down by step and platform, order time split by stage, and outlet availability by hour. The old module said orders were lost; now a manager sees which outlet, platform or kitchen step to fix.",
      media: (
        <Canvas className="!p-4">
          <FixLoop />
        </Canvas>
      ),
    },
    {
      title: "One report pattern, learned once",
      text: "50+ reports designed one by one would be 50 things to learn. Most share one pattern: the answer first, then tabs, one chart and a table. Read one and you can read them all.",
      media: (
        <Canvas className="!p-4">
          <ReportAnatomy />
        </Canvas>
      ),
    },
    {
      title: "Compare, built around how managers judge",
      text: "Phase 2, after testing the beta. Managers judge by comparing outlets, brands and platforms. Compare became its own module: no form, columns fill as you pick, and the better value turns green.",
      media: (
        <Canvas className="!p-4">
          <Options
            name="Where should comparing live?"
            options={[
              { title: "Inside each report", sub: "Via filters" },
              { title: "A Compare button", sub: "Dropdown or side drawer" },
              { title: "A separate module", sub: "Side by side", picked: true },
            ]}
            outcome={<b>Shipped: a separate module, so 50+ reports stayed free of extra controls.</b>}
          />
        </Canvas>
      ),
    },
  ];

  return (
    <>
      <QuickBlock tag="Context" title="Every order passed through Atlas. Managers still couldn’t see their business.">
        <P>
          UrbanPiper runs restaurants&rsquo; delivery-platform integrations, orders and kitchen screens. Every order
          from Swiggy, Zomato and the rest passes through Atlas, its web dashboard. Its analytics, from 2019, showed
          seven sales numbers and a trend: what happened, never why.
        </P>
      </QuickBlock>

      <QuickBlock tag="The problem" title="Owners decided in Excel, so Atlas became a replaceable data pipe">
        <Grid
          items={[
            ["Customers told us", "The analytics didn't answer their questions."],
            ["Owners exported to Excel", "They rebuilt the picture by hand, outside Atlas."],
            ["We lost deals to rivals", "Competitors pitched stronger analytics."],
            ["Few used the old module", "It wasn't worth opening."],
          ]}
        />
      </QuickBlock>

      <QuickBlock tag="How I found out what they needed" title="6 interviews, 4 competitors, one metric list">
        <Rows
          rows={[
            ["6 interviews", "Owners, ops managers, cloud kitchens and large QSR chains: how they track the business today, not which charts they want."],
            ["4 competitors", "PetPooja, Deliverect, Takealytics, Toast. Sales and items were table stakes; lost orders with reasons, kitchen timings and comparisons were the gaps."],
            ["50+ metrics", "Kept only if managers asked for them, competitors offered them, and the PM and data team confirmed the data existed."],
          ]}
        />
      </QuickBlock>

      <QuickBlock tag="Define" title="Four questions every manager asks">
        <Grid
          items={[
            ["How am I doing?", "Unanswered, owners rebuild it in Excel."],
            ["Where am I losing money?", "Lost orders and offline outlets go unseen."],
            ["Why?", "Without the reason, nothing gets fixed."],
            ["Compared to what?", "A number alone can't tell a bad week from a normal one."],
          ]}
        />
        <Quote>How might we answer these from 50+ metrics, so a manager can act without opening Excel?</Quote>
      </QuickBlock>

      <QuickBlock tag="The solution" title="Analytics that shows where revenue leaks, and why">
        <P>
          Revenue, Orders, Operations and Catalogue shipped as an opt-in beta in April 2024, with a way back to the
          old analytics. Compare followed in September, after 8 user tests on the beta.
        </P>
      </QuickBlock>
      <Reveal className={`${WIDE} mt-8`}>
        <AnalyticsVideo />
      </Reveal>

      <QuickBlock tag="Key decisions" title="Four calls that shaped it" />
      <div className={`${WIDE} mt-8 space-y-14`}>
        {decisions.map((d, i) => (
          <Reveal key={d.title} className="grid items-center gap-6 md:grid-cols-[1fr_1.5fr] md:gap-10">
            <div>
              <p className="text-[13px] font-semibold text-cta">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-2 text-[18px] font-semibold leading-[24px] text-text">{d.title}</p>
              <p className="mt-2 text-[15px] leading-[23px] text-text-muted">{d.text}</p>
            </div>
            {d.media}
          </Reveal>
        ))}
      </div>

      <QuickBlock tag="Impact" title="Managers can now see where revenue leaks, and fix it">
        <div className="mt-6 overflow-hidden rounded-[10px] border border-line">
          {LEAKS.map(([leak, , fix]) => (
            <div key={leak} className="grid gap-1 border-t border-line px-5 py-3.5 first:border-t-0 sm:grid-cols-2 sm:gap-6">
              <p className="text-[14px] font-semibold leading-[21px] text-text">{leak}</p>
              <p className="text-[14px] leading-[21px] text-text-muted">Fix: {fix.charAt(0).toLowerCase() + fix.slice(1)}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 border-y border-line py-8">
          <Metrics />
        </div>
      </QuickBlock>

      <QuickBlock tag="What I learned">
        <Quote>The point was never more charts. It was answering “where am I losing money, and why?”</Quote>
      </QuickBlock>
    </>
  );
}

export default function AnalyticsCaseStudy({ study, next }: { study: CaseStudy; next?: CaseStudy }) {
  return (
    <article className="pb-24 lg:pl-52">
      {/* ================= HERO ================= */}
      <header className={`${COL} pt-14 md:pt-24`}>
        <Link href="/#work" className="text-[14px] text-text-muted underline-hover hover:text-text">
          ← All work
        </Link>
        <Label className="mt-10">UrbanPiper · {study.year} · B2B web app</Label>
        <h1 className="mt-4 text-[40px] font-bold leading-[1.05] tracking-[-0.03em] text-balance text-text md:text-[60px]">
          Helping restaurant teams find <span className="text-cta">where revenue leaks</span>, and fix it
        </h1>
        <p className="mt-5 text-pretty text-[18px] leading-[28px] text-text-muted">{study.tagline}</p>
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-4">
          {[
            ["Role", "Product Designer, end to end"],
            ["Team", "Design manager, intern, eng head, 3–4 FE, backend"],
            ["Timeline", "2024, in two phases"],
            ["Platform", "Atlas, web"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-text-faint">{k}</dt>
              <dd className="mt-1.5 text-[15px] leading-[21px] text-text">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <StudyViews
        quickTime="4 min"
        fullTime="12 min"
        cover={
          <>
            <div className={`${WIDE} mt-14`}>
              <ViewTransition name={`study-cover-${study.slug}`} share="morph" default="none">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] border border-line bg-white">
                  <Media src={study.cover} alt={study.coverAlt} className="!object-contain" />
                </div>
              </ViewTransition>
            </div>
          </>
        }
        quick={<QuickRead />}
        full={
          <>
            <PageNav
              items={[
                { id: "overview", label: "Overview" },
                { id: "background", label: "Background" },
                { id: "research", label: "Research" },
                { id: "define", label: "Define" },
                { id: "structure", label: "IA & flows" },
                { id: "decisions", label: "Key UX decisions" },
                { id: "testing", label: "User testing" },
                { id: "phase2", label: "Phase 2: Compare" },
                { id: "impact", label: "Impact" },
                { id: "reflection", label: "Reflection" },
              ]}
            />
            <Text className="mt-14">
              <span id="overview" aria-hidden className="block scroll-mt-28" />
              <div className="border-y border-line py-8">
                <Metrics />
              </div>
              <Grid
                items={[
                  ["Business problem", "Atlas held every order, yet owners made decisions in Excel. That made Atlas a replaceable data pipe, while rivals pitched better analytics and won deals."],
                  ["What managers couldn't do", "See where they were losing money: lost orders and why, slow kitchens, outlets and best-sellers going offline, or which outlet was slipping."],
                  ["What changed for them", "Every leak now has a report that shows why, compared with the previous period, and Compare shows which outlet, brand or platform needs attention."],
                  ["Result", "Used by 98% of Atlas accounts and 5,000+ people a week, rated 8.5/10 in the beta."],
                ]}
              />
              <Label className="mt-10">My role</Label>
              <Rows
                className="mt-3"
                accent
                rows={[
                  ["I led", "Research, the metric list, IA, the key design decisions, user testing, and the specs engineering built from"],
                  ["Intern", "Assisted with competitor research, visual explorations and screens, with my reviews"],
                  ["Worked with", "Design manager for reviews · eng head and 3–4 frontend engineers on chart types and loading · PM and data team on which data existed"],
                ]}
              />
            </Text>

            {/* ================= 01 · BACKGROUND ================= */}
            <Chapter
              n={1}
              id="background"
              title="Background"
              sub="UrbanPiper held every order. Managers still couldn't see their business."
            />
            <Text>
              <Grid
                cols="sm:grid-cols-3"
                items={[
                  ["UrbanPiper", "Runs restaurants’ POS, delivery-platform integrations, orders and kitchen screens."],
                  ["Atlas", "Its web dashboard. Every order from Swiggy, Zomato and the rest passes through it."],
                  ["Old analytics, 2019", "Sales KPIs, a platform trend, top-seller tables and an Operations Health Index. Some insights lived in Prime."],
                ]}
              />
            </Text>
            <Wide>
              <Shot src="old-overview.png" alt="The old Atlas analytics: seven KPI cards and a trend chart" w={1600} h={796} tag="Before · the 2019 analytics" caption="Seven sales numbers and one trend chart: what happened, never why, or what to fix." />
            </Wide>

            <Text>
              <div className="grid gap-3 sm:grid-cols-2">
                <Card>
                  <Label>What it did</Label>
                  <ul className="mt-3 space-y-2 text-[15px] leading-[23px] text-text-muted">
                    <li>A top-line view of sales: revenue, orders, AOV, items</li>
                    <li>A split by Zomato, Swiggy and other platforms</li>
                    <li>Top-sellers tables, and a date-range comparison</li>
                  </ul>
                </Card>
                <Card className="border-cta/40">
                  <Label>What it couldn&rsquo;t answer</Label>
                  <ul className="mt-3 space-y-2 text-[15px] leading-[23px] text-text">
                    <li>Why orders were lost, and where in the flow</li>
                    <li>How long the kitchen and delivery actually took, in a readable form</li>
                    <li>How one item, outlet or brand was really doing</li>
                    <li>All of it in one place: it was split across Sales, Operations, Reports and Prime</li>
                  </ul>
                </Card>
              </div>
            </Text>

            <Wide>
              <Canvas>
                <BeforeFlow />
              </Canvas>
            </Wide>

            <Text>
              <H3>How we knew it wasn&rsquo;t working</H3>
              <P>Four signals came up at the same time, from customers, sales and our own data.</P>
              <Grid items={SIGNALS} />
            </Text>

            <Text>
              <H3>Why it mattered</H3>
              <Callout>
                When owners decided in Excel, Atlas became a pipe for data, not the place they ran their business. That
                made it easy to replace, just as competitors offered more.
              </Callout>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Card className="border-cta/40">
                  <Label>Business goal</Label>
                  <p className="mt-2 text-[15px] leading-[23px] text-text">
                    Bring all analytics into Atlas, and make it good enough that owners stop downloading reports to
                    analyse elsewhere.
                  </p>
                </Card>
                <Card className="border-cta/40">
                  <Label>User goal</Label>
                  <p className="mt-2 text-[15px] leading-[23px] text-text">
                    Show a manager where the business is losing money (lost orders, slow kitchens, items or outlets
                    offline) and what to fix, across outlets, brands and platforms.
                  </p>
                </Card>
              </div>
            </Text>

            {/* ================= 02 · RESEARCH ================= */}
            <Chapter
              n={2}
              id="research"
              title="Research"
              sub="What managers actually needed, and what the market already offered."
            />

            <Text>
              <H3>Competitor review</H3>
              <P>
                Four tools restaurants compared us against: PetPooja, Deliverect, Takealytics and Toast. For each, I
                noted which metrics it offered and how it presented them.
              </P>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Card>
                  <Label>Table stakes → match them</Label>
                  <Chips className="mt-3" items={["Sales & revenue", "Platform split", "Item performance"]} />
                  <p className="mt-3 text-[14px] leading-[22px] text-text-muted">Everyone had these. Ours had to be easier to read.</p>
                </Card>
                <Card className="border-cta/40">
                  <Label>Gaps → win on them</Label>
                  <Chips className="mt-3" items={["Lost orders, with reasons", "Kitchen & delivery timings", "Every number vs a past period"]} />
                  <p className="mt-3 text-[14px] leading-[22px] text-text-muted">UrbanPiper held this data: every order and its status passed through Atlas.</p>
                </Card>
              </div>
            </Text>
            <Wide>
              <Canvas className="space-y-6">
                <CompetitorCards />
                <CompetitorMatrix />
              </Canvas>
            </Wide>

            <Text>
              <H3>Manager interviews</H3>
              <Facts
                items={[
                  ["6", "operators interviewed"],
                  ["4", "kinds of restaurant business"],
                  ["Goal", "how they track the business today, not which charts they want"],
                ]}
              />
              <Chips items={PARTICIPANTS} />
              <Label className="mt-8">What we asked about</Label>
              <div className="mt-3 overflow-hidden rounded-[10px] border border-line">
                {GUIDE.map(([t, q]) => (
                  <div key={t} className="grid gap-1 border-t border-line px-5 py-3.5 first:border-t-0 sm:grid-cols-[9rem_1fr] sm:gap-6">
                    <p className="text-[14px] font-semibold leading-[22px] text-text">{t}</p>
                    <p className="text-[14px] leading-[22px] text-text-muted">{q}</p>
                  </div>
                ))}
              </div>
            </Text>

            <Text>
              <H3>What we learned</H3>
              <Grid items={INSIGHTS} />
            </Text>

            <Text>
              <H3>From conversations to a list of 50+ metrics</H3>
              <P>Every metric a manager mentioned went on the wall. It made the cut only if it passed three checks.</P>
            </Text>
            <Wide>
              <Canvas>
                <MetricSources />
              </Canvas>
            </Wide>

            {/* ================= 03 · DEFINE ================= */}
            <Chapter
              n={3}
              id="define"
              title="Define"
              sub="The research pulled in two directions at once."
            />
            <Wide>
              <Canvas>
                <Tension />
              </Canvas>
            </Wide>
            <Text>
              <P className="mt-0">Research boiled down to four questions every manager asks. Each one left unanswered cost the business something.</P>
              <Grid
                items={[
                  ["How am I doing?", "Unanswered, owners rebuild the picture in Excel, and Atlas becomes a data pipe."],
                  ["Where am I losing money?", "Lost orders, slow kitchens and offline outlets go unseen until the month's numbers are in."],
                  ["Why?", "Without the reason, a manager can't tell which outlet, platform or step to fix."],
                  ["Compared to what?", "A number alone can't tell a bad week from a normal one, or a weak outlet from a strong one."],
                ]}
              />
              <Quote>How might we answer these four questions from 50+ metrics, so a manager can act without opening Excel?</Quote>
            </Text>

            {/* ================= 04 · IA & FLOWS ================= */}
            <Chapter
              n={4}
              id="structure"
              title="Information architecture & flows"
              sub="Making 50+ metrics findable."
            />
            <Text>
              <H3>Where analytics should live</H3>
              <P>Before grouping anything, the first question was where analytics sits in Atlas at all. I mocked up three answers.</P>
            </Text>
            <Wide>
              <Canvas>
                <Options
                  name="Analytics IA · where should it live?"
                  options={[
                    { title: "A summary in each module", sub: "Orders, Customers, Feedback and the rest each get an overview, with a link into analytics" },
                    { title: "Analytics inside each module only", sub: "Every module keeps its own reports; no central section" },
                    { title: "One Analytics section, by category", sub: "Every metric in one place, grouped into sections", picked: true },
                  ]}
                  outcome={
                    <>
                      <b>Shipped: option 3, with option 1&rsquo;s link.</b> Option 2 would scatter the picture again, the
                      very problem research found. So analytics got one home, and Orders got a stats strip that leads into it.
                    </>
                  }
                />
              </Canvas>
            </Wide>
            <Text>
              <H3>Grouping the metrics</H3>
              <Rows
                rows={[
                  ["Method", "Affinity-mapped the research wall, and tried several groupings"],
                  ["Chose", "Atlas’s own structure: Revenue, Orders, Operations, Catalogue"],
                  ["Why", "Managers already knew these words from Atlas, so they’d look in the right place first"],
                ]}
              />
            </Text>
            <Wide>
              <Canvas>
                <AffinityBoard />
              </Canvas>
            </Wide>
            <Wide className="mt-6">
              <Canvas>
                <IATree />
              </Canvas>
            </Wide>
            <Text>
              <H3>The core flow: reading a metric</H3>
              <P>
                Most visits answer one question, like &ldquo;how did revenue do this week?&rdquo;. So every report is
                built for that path. The answer comes first, and each extra step adds detail only for those who want it.
              </P>
            </Text>
            <Wide>
              <Canvas>
                <ReadFlow />
              </Canvas>
            </Wide>

            {/* ================= 05 · KEY UX DECISIONS ================= */}
            <Chapter
              n={5}
              id="decisions"
              title="Key UX decisions"
              sub="Phase 1 beta, April 2024. Each one judged by the decision it helps a manager make."
            />
            <Text>
              <P className="mt-0">
                The beta covered Revenue, Orders, Operations and Catalogue. Six decisions shaped it. For each: the problem,
                what I decided, why, and what it lets a manager decide.
              </P>
            </Text>

            <Decision
              n={1}
              title="Every number answers “compared to when?”"
              rows={[
                ["Problem", "“₹2.4L revenue” is neither good nor bad on its own. In the old module, a comparison meant setting two date ranges and reading percentages off cards."],
                ["Decided", "Every report names both periods (“Last 30D vs Prev 30D”), every headline number carries its trend, and the previous period is drawn on the chart as a dashed line."],
                ["Why", "I explored two directions. Spelling out exact dates was precise but slow to read. Naming the periods and drawing the previous one put the comparison where the eye already is."],
                ["Helps managers decide", "Is this a real drop worth acting on, or just a normal week?"],
              ]}
            />
            <Wide>
              <div className="grid gap-4 sm:grid-cols-2">
                <Shot src="time-opt1.webp" alt="Option 1: dates in the picker" w={1292} h={832} tag="Explored · exact dates" />
                <Shot src="time-opt2.webp" alt="Option 2: periods named, previous dashed" w={1292} h={832} tag="Shipped · named periods, previous dashed" shipped />
              </div>
            </Wide>

            <Decision
              n={2}
              title="Show why, not only what"
              rows={[
                ["Problem", "The old module could say orders were lost, but not why, where in the flow, or on which platform. Managers couldn't act on a number they couldn't explain."],
                ["Decided", "Lost orders and revenue broken down by step and by platform or brand. Order time split by stage. Outlet availability as a heatmap by hour, where any cell opens the locations behind it."],
                ["Why", "These were the gaps in the competitor benchmark, and the questions managers raised most. UrbanPiper held the data: every order and its status passed through Atlas."],
                ["Helps managers decide", "Which outlet, platform, item or kitchen step to fix first."],
              ]}
            />

            <Decision
              n={3}
              title="One report pattern, learned once"
              rows={[
                ["Problem", "50+ reports, each designed on its own, would be 50 things to learn. Managers would stop at the first one."],
                ["Decided", "Most reports share one pattern: the answer first (headline numbers with trends), then tabs for related metrics, one chart, and a table for detail. A few, like Operations, got their own."],
                ["Why", "Read one report and you can read them all. It was checked at 1024×768 and 1280×720, since 1366×768 was the most common screen: 27% of 9,908 users."],
                ["Helps managers decide", "Get from “revenue is down” to the outlet or item behind it in a few clicks, without switching tools."],
              ]}
            />
            <Wide>
              <Canvas className="!p-4">
                <ReportAnatomy />
              </Canvas>
            </Wide>

            <Decision
              n={4}
              title="Analytics where the work happens"
              rows={[
                ["Problem", "Managers spend their day in Orders and Menus, not in reports. Analytics they have to go looking for gets opened at month-end, if at all."],
                ["Decided", "Analytics Home lists every report with one line on the question it answers, plus search. Orders got a stats strip that leads straight into analytics."],
                ["Why", "Of the three placements explored, one home kept the picture in one place, and the links kept it inside the daily routine."],
                ["Helps managers decide", "Catch a problem the same day, while it can still be fixed."],
              ]}
            />

            <Decision
              n={5}
              title="Trust before completeness"
              rows={[
                ["Problem", "Reports pulled many data points from the data centres, so long date ranges were slow. A slow, blank or wrong-looking report sends a manager straight back to Excel."],
                ["Decided", "Reports load in parts, headline numbers first. If one section times out, only that section retries. Missing or partial data says why, instead of showing a zero."],
                ["Why", "One spec for loading, empty states and chart rules meant 3–4 engineers built 50+ charts the same way, so every report behaves predictably."],
                ["Helps managers decide", "Act on the numbers, because they can tell real data from missing data."],
              ]}
            />
            <Wide>
              <Canvas>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="grid gap-6">
                    <LoadingSpec />
                    <ChartRules />
                  </div>
                  <EmptySpec />
                </div>
              </Canvas>
            </Wide>
            <Text>
              <Label className="mt-2">Built with engineering: what the dev review changed</Label>
              <Rows
                className="mt-3"
                rows={[
                  ["Bar charts", "The hover highlight spans the full height of the axis, not just the bar"],
                  ["Line charts", "No gradient tick line"],
                  ["Funnel", "Built from scratch: two chart types couldn’t be layered on each other"],
                  ["Pie charts", "No tooltip in the centre of the pie"],
                ]}
              />
            </Text>

            <Decision
              n={6}
              title="Change without forcing it"
              rows={[
                ["Problem", "Managers had used the old analytics for years. Swapping it overnight risked breaking routines and losing their trust."],
                ["Decided", "An opt-in beta: accounts switched it on themselves, with an intro to what was new, a link back to the old analytics that never went away, and an in-app rating that asked what wasn’t working."],
                ["Why", "It let the business learn from real use before the switch, and gave the user tests in May a live product to test."],
                ["Helps managers decide", "Move over when they’re ready, with nothing to lose."],
              ]}
            />

            {/* ================= 06 · TESTING ================= */}
            <Chapter
              n={6}
              id="testing"
              title="User testing"
              sub="Did managers get their answers? 8 sessions on the live beta, May 2024."
            />
            <Text>
              <Facts
                className="mt-0"
                items={[
                  ["8", "usability sessions"],
                  ["May 2024", "on the live beta"],
                  ["3", "questions: find it, read it, is it enough?"],
                ]}
              />
              <div className="mt-6 space-y-3">
                {TEST_QS.map((t) => (
                  <Card key={t.q}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-[16px] font-semibold leading-[24px] text-text">{t.q}</p>
                      <span className="rounded-md bg-cta/15 px-2 py-0.5 text-[13px] font-semibold text-cta">{t.a}</span>
                    </div>
                    <p className="mt-2 text-[15px] leading-[23px] text-text-muted">{t.d}</p>
                  </Card>
                ))}
              </div>
              <H3>Where they struggled, and what changed</H3>
              <P>Finding and reading went well. The friction was in words, hidden controls and missing detail.</P>
              <div className="mt-6 overflow-hidden rounded-[10px] border border-line">
                <div className="grid grid-cols-2 gap-6 bg-surface-2 px-5 py-3">
                  <Label>What we heard</Label>
                  <Label>What changed</Label>
                </div>
                {CHANGES.map(([heard, changed]) => (
                  <div key={heard} className="grid grid-cols-2 gap-6 border-t border-line px-5 py-3.5">
                    <p className="text-[14px] leading-[21px] text-text-muted">{heard}</p>
                    <p className="text-[14px] font-medium leading-[21px] text-text">{changed}</p>
                  </div>
                ))}
              </div>
              <Quote by="Nikhil, Pizza Bakery">&ldquo;It&rsquo;s easy to understand, since you&rsquo;ve shown the orders as well as the AOV.&rdquo;</Quote>
            </Text>

            {/* ================= 07 · PHASE 2 ================= */}
            <Chapter
              n={7}
              id="phase2"
              title="Phase 2: Compare"
              sub="Sep 2024. The beta answered “how am I doing?”. Phase 2 answered “compared to what?”."
            />
            <Decision
              n={7}
              title="Comparing, built around how managers judge"
              rows={[
                ["Problem", "Managers judge performance by comparing: this outlet against that one, Swiggy against Zomato. Doing it meant opening reports one by one, or Excel."],
                ["Decided", "A separate Compare module for locations, items, brands and platforms, side by side. No form: each column fills the moment you pick, and the better value in each row turns green."],
                ["Why", "A module kept 50+ reports free of extra controls. The first design worked like a form, with a Generate button and an error under two picks; the rework removed both."],
                ["Helps managers decide", "Which outlet, brand or platform needs attention, and where to put effort and budget."],
              ]}
            />
            <Wide>
              <Canvas>
                <Options
                  name="Compare · where should comparing live?"
                  options={[
                    { title: "Inside each report, via filters", sub: "Pick a second location or brand in a report’s filters" },
                    { title: "A Compare button on reports", sub: "Set what to compare in a dropdown or a side drawer" },
                    { title: "A separate Compare module", sub: "Locations, items, brands and platforms, side by side", picked: true },
                  ]}
                  outcome={
                    <>
                      <b>Shipped: option 3.</b> One place to compare any two things, without adding more controls to 50+
                      reports. Comparing with an earlier period stayed inside every report.
                    </>
                  }
                />
              </Canvas>
            </Wide>
            <Text>
              <Callout>
                Chains manage outlets in groups, not one by one. So in October 2024, location groups joined Compare. When two
                groups share outlets, a banner says so, and shared outlets are counted once.
              </Callout>
            </Text>

            <Text>
              <H3>The shipped product, end to end</H3>
              <P>
                Phase 1 and Phase 2 together, on the real hand-off screens. Watch it played, or read it step by step.
              </P>
            </Text>
            <Wide className="mt-6">
              <AnalyticsDemo />
            </Wide>

            {/* ================= 09 · IMPACT ================= */}
            <Chapter n={8} id="impact" title="Impact" sub="Managers can now see where revenue leaks, and fix it." />
            <Text>
              <H3>What it changed for restaurant teams</H3>
              <P>
                The point was never more charts. It was to answer &ldquo;where am I losing money, and why?&rdquo; inside
                Atlas, and to point at what to fix. Each leak a manager used to rebuild in Excel now has a report.
              </P>
            </Text>
            <Wide>
              <Canvas>
                <FixLoop />
              </Canvas>
            </Wide>
            <Text>
              <div className="mt-6 overflow-hidden rounded-[10px] border border-line">
                <div className="hidden grid-cols-[1fr_1.1fr_1.1fr] gap-6 bg-surface-2 px-5 py-3 sm:grid">
                  <Label>The leak</Label>
                  <Label>Where they see why</Label>
                  <Label className="!text-cta">What they fix</Label>
                </div>
                {LEAKS.map(([leak, where, fix]) => (
                  <div key={leak} className="grid gap-1 border-t border-line px-5 py-3.5 first:border-t-0 sm:grid-cols-[1fr_1.1fr_1.1fr] sm:gap-6 sm:first:border-t">
                    <p className="text-[14px] font-semibold leading-[21px] text-text">{leak}</p>
                    <p className="text-[14px] leading-[21px] text-text-muted">{where}</p>
                    <p className="text-[14px] font-medium leading-[21px] text-text">{fix}</p>
                  </div>
                ))}
              </div>
              <Label className="mt-10">Adoption</Label>
              <Rows
                className="mt-3"
                rows={[
                  ["Adoption", <><b className="font-semibold">98% of Atlas accounts</b> use the new analytics. The old module was one few bothered to open.</>],
                  ["Habit", <><b className="font-semibold">5,000+ people every week</b>, so it became part of the routine, not an occasional export.</>],
                  ["Satisfaction", <><b className="font-semibold">8.5/10</b> average from the in-app beta rating.</>],
                  ["Scale", "One layout and one set of rules meant later modules (Customers, Feedback, Campaigns, Promos) joined without a redesign."],
                ]}
              />
            </Text>
            <Wide>
              <ol className="grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
                {PHASES.map(([when, what]) => (
                  <li key={when} className="bg-surface p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cta">{when}</p>
                    <p className="mt-1.5 text-[14px] font-medium leading-[20px] text-text">{what}</p>
                  </li>
                ))}
              </ol>
            </Wide>

            {/* ================= 10 · REFLECTION ================= */}
            <Chapter n={9} id="reflection" title="Reflection" sub="What I'm taking forward." />
            <Text>
              <div className="space-y-3">
                {[
                  ["Loading came late", "We designed for fast data, then hit slow pages on long date ranges", "Loading and date-limit states designed after the fact", "Treat speed as a design input from the first wireframe"],
                  ["Charts before constraints", "I explored chart types before agreeing what the charting library could do", "Explorations that were hard to build, and extra rounds", "Agree the library and its limits with engineering first"],
                  ["Compare started as a form", "The first design copied a report generator: pick, then press Generate", "A redesign round to make it fill in as you pick", "Start from how managers compare, not from how the data is queried"],
                ].map(([t, what, cost, now]) => (
                  <Card key={t}>
                    <p className="text-[16px] font-semibold leading-[23px] text-text">{t}</p>
                    <dl className="mt-3 grid gap-3 text-[14px] leading-[22px] sm:grid-cols-3">
                      {[["What happened", what], ["What it cost", cost], ["What I'd do now", now]].map(([k, v]) => (
                        <div key={k}>
                          <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-text-faint">{k}</dt>
                          <dd className={`mt-1 ${k === "What I'd do now" ? "text-text" : "text-text-muted"}`}>{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </Card>
                ))}
              </div>
            </Text>
          </>
        }
      />

      {/* ================= NEXT PROJECT ================= */}
      {next && (
        <div className={`${COL} mt-24`}>
          <Link
            href={`/work/${next.slug}`}
            className="group flex items-center justify-between gap-4 rounded-[10px] border border-line bg-surface p-5 transition-colors hover:border-line-strong md:p-6"
          >
            <div>
              <Label>Next</Label>
              <p className="mt-1.5 text-[18px] font-semibold leading-[24px] tracking-[-0.01em] text-text">
                {next.headline ?? next.title}
              </p>
            </div>
            <span
              aria-hidden
              className="text-xl text-text-faint transition-all duration-500 group-hover:translate-x-1 group-hover:text-cta"
            >
              →
            </span>
          </Link>
        </div>
      )}
    </article>
  );
}
