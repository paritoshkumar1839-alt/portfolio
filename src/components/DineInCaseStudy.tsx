import { ViewTransition, type ReactNode } from "react";
import Link from "next/link";
import Media from "@/components/Media";
import Reveal from "@/components/Reveal";
import PageNav from "@/components/PageNav";
import StudyViews from "@/components/StudyViews";
import DineInFlow from "@/components/DineInFlow";
import type { CaseStudy } from "@/lib/case-studies";

/* ------------------------------------------------------------------ *
 * Dine-in Ordering — a QR ordering web app for whole tables, wired into
 * the UrbanPiper POS and the waiter's view of it. Follows the original
 * deck: problem → research → brief → solution → white-label → impact,
 * with the service flow (diner ⇄ POS ⇄ waiter) as the centrepiece.
 * Screens are cropped from the deck slides.
 * ------------------------------------------------------------------ */

const A = "/work/dine-in-ordering";

const METRICS = [
  { value: "50+", label: "restaurants live" },
  { value: "6,000+", label: "orders placed every week" },
  { value: "8/10", label: "NPS" },
  { value: "8", label: "weeks, research to hand-off" },
];

/* ---------------- type + layout primitives (as in Atlas Analytics) ---------------- */

const COL = "mx-auto w-full max-w-3xl px-6";
const WIDE = "mx-auto w-full max-w-6xl px-6";

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-md bg-cta/10 px-2.5 py-1 text-[12px] font-semibold uppercase leading-[18px] tracking-[0.1em] text-cta">
      {children}
    </span>
  );
}

function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="mt-6 text-[20px] font-semibold leading-[26px] tracking-[-0.01em] text-text">
      {children}
    </h2>
  );
}

function P({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`mt-3 text-pretty text-[16px] leading-[26px] text-text-muted ${className}`}>
      {children}
    </p>
  );
}

function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[13px] font-semibold uppercase leading-[20px] tracking-[0.12em] text-text-faint ${className}`}>
      {children}
    </p>
  );
}

function Block({ tag, title, id, children }: { tag?: string; title?: ReactNode; id?: string; children?: ReactNode }) {
  return (
    <Reveal as="section" className={`${COL} mt-16`}>
      {id && <span id={id} aria-hidden className="block scroll-mt-28" />}
      {tag && <Tag>{tag}</Tag>}
      {title && <H2>{title}</H2>}
      {children}
    </Reveal>
  );
}

function Quote({ children, by }: { children: ReactNode; by?: string }) {
  return (
    <blockquote className="mt-8 border-l-2 border-cta pl-5">
      <p className="text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-text md:text-[26px]">{children}</p>
      {by && <footer className="mt-2 text-[14px] text-text-muted">{by}</footer>}
    </blockquote>
  );
}

/** An image at its natural aspect ratio (w × h are the crop's pixel size). */
function Shot({ src, alt, w, h, caption }: { src: string; alt: string; w: number; h: number; caption?: string }) {
  return (
    <figure>
      <div
        className="relative overflow-hidden rounded-[10px] border border-line bg-white"
        style={{ aspectRatio: `${w} / ${h}` }}
      >
        <Media src={`${A}/${src}`} alt={alt} className="!object-contain" />
      </div>
      {caption && <figcaption className="mt-3 text-[13px] leading-[20px] text-text-faint">{caption}</figcaption>}
    </figure>
  );
}

/** A row of phone screens, each with a caption underneath. */
function Phones({ items }: { items: [string, string][] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
      {items.map(([src, caption]) => (
        <figure key={src}>
          <div className="relative overflow-hidden rounded-[18px]" style={{ aspectRatio: "380 / 826" }}>
            <Media src={`${A}/${src}.png`} alt={caption} className="!object-contain" />
          </div>
          <figcaption className="mt-3 text-[13px] leading-[20px] text-text-muted">{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[10px] border border-line bg-surface p-5 ${className}`}>{children}</div>;
}

function Phase({ n, title, sub, id }: { n: number; title: string; sub: string; id?: string }) {
  return (
    <Reveal className={`${COL} mt-28 border-t border-line pt-14`}>
      {id && <span id={id} aria-hidden className="block scroll-mt-28" />}
      <Label>{String(n).padStart(2, "0")}</Label>
      <p className="mt-3 text-[32px] font-bold leading-[1.05] tracking-[-0.03em] text-text md:text-[40px]">
        {title}
      </p>
      <p className="mt-2 text-[16px] leading-[26px] text-text-muted">{sub}</p>
    </Reveal>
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

/** Numbered solution heading — "Solution 1 of 4". */
function Solution({ n, id, title, children }: { n: number; id?: string; title: string; children?: ReactNode }) {
  return (
    <Reveal as="section" className={`${COL} mt-20`}>
      {id && <span id={id} aria-hidden className="block scroll-mt-28" />}
      <Label>Solution {n} of 4</Label>
      <p className="mt-2 text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-text md:text-[30px]">{title}</p>
      {children}
    </Reveal>
  );
}

/* ---------------- the four users ---------------- */

const USERS: { who: string; app: string; does: string[]; dot: string }[] = [
  {
    who: "The host",
    app: "Ordering web app",
    dot: "bg-[#0d99ff]",
    does: ["Scans the table QR and signs in with a phone number", "Opens the table and invites the group", "Can order, track, ask for help and pay"],
  },
  {
    who: "Friends at the table",
    app: "Ordering web app",
    dot: "bg-[#0d99ff]",
    does: ["Join with the 4-digit table code or a shared link", "Order from their own phones", "Everything lands on one table bill"],
  },
  {
    who: "The waiter",
    app: "POS app · waiter access",
    dot: "bg-[#ffb35c]",
    does: ["Sees the tables they serve", "Gets new orders and table requests as alerts", "Marks items served, brings the bill"],
  },
  {
    who: "The manager",
    app: "POS app · full access",
    dot: "bg-cta",
    does: ["Sets up the menu, tables and QR codes", "Picks the brand kit for the ordering app", "Sees every table, order and payment"],
  },
];

function Users() {
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2">
      {USERS.map((u) => (
        <Card key={u.who}>
          <div className="flex items-center justify-between gap-3">
            <p className="text-[17px] font-semibold leading-[24px] text-text">{u.who}</p>
            <span className="flex items-center gap-1.5 text-[12px] text-text-faint">
              <span className={`size-2 rounded-full ${u.dot}`} />
              {u.app}
            </span>
          </div>
          <ul className="mt-3 space-y-1.5 text-[15px] leading-[23px] text-text-muted">
            {u.does.map((d) => (
              <li key={d} className="flex gap-2">
                <span aria-hidden className="text-text-faint">·</span>
                {d}
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
}

/* ---------------- how it connects ---------------- */

function SysNode({ title, sub, dot, children }: { title: string; sub: string; dot: string; children?: ReactNode }) {
  return (
    <div className="rounded-[10px] border border-line bg-surface p-4">
      <div className="flex items-center gap-2">
        <span className={`size-2 rounded-full ${dot}`} />
        <p className="text-[15px] font-semibold leading-[22px] text-text">{title}</p>
      </div>
      <p className="mt-1 text-[13px] leading-[19px] text-text-muted">{sub}</p>
      {children}
    </div>
  );
}

function Link2({ up, down }: { up: string; down: string }) {
  return (
    <div className="flex items-stretch justify-center gap-6 py-1 text-[12px] leading-[16px] md:flex-col md:gap-1 md:px-1 md:py-0">
      <span className="flex items-center gap-1.5 text-text-muted md:justify-center">
        <span className="text-cta">→</span>
        <span className="hidden md:inline">{down}</span>
        <span className="md:hidden">↓ {down}</span>
      </span>
      <span className="flex items-center gap-1.5 text-text-faint md:justify-center">
        <span className="hidden md:inline">←</span>
        <span className="hidden md:inline">{up}</span>
        <span className="md:hidden">↑ {up}</span>
      </span>
    </div>
  );
}

function SystemMap() {
  return (
    <div className="mt-8 grid items-center gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-3">
      <SysNode title="Diners" sub="Ordering web app in the phone's browser — scan the table QR, nothing to install." dot="bg-[#0d99ff]">
        <div className="mt-3 flex -space-x-2">
          {["login", "menu", "ordered"].map((s) => (
            <div key={s} className="relative h-16 w-8 overflow-hidden rounded-[6px] ring-2 ring-surface">
              <Media src={`${A}/${s}.png`} alt="" className="!object-cover !object-top" />
            </div>
          ))}
        </div>
      </SysNode>
      <Link2 down="Orders, requests, payment" up="Item status, bill" />
      <SysNode title="UrbanPiper POS" sub="The hub. Holds the table session, the running bill, the menu and the brand kit." dot="bg-cta">
        <div className="mt-3 grid grid-cols-4 gap-1">
          {["12", "17", "18", "21"].map((t) => (
            <span
              key={t}
              className={`rounded-[4px] py-1 text-center text-[11px] ${t === "17" ? "bg-cta font-semibold text-cta-ink" : "bg-surface-2 text-text-faint"}`}
            >
              T{t}
            </span>
          ))}
        </div>
      </SysNode>
      <Link2 down="Order alerts, pings" up="Served, accepted" />
      <SysNode title="Waiter" sub="The same POS app, signed in with waiter access — only their tables and requests." dot="bg-[#ffb35c]">
        <div className="mt-3 space-y-1">
          <span className="flex justify-between rounded-[4px] bg-[#ffb35c]/15 px-2 py-1 text-[11px] text-text">
            Table 17 <span className="text-text-muted">Water</span>
          </span>
          <span className="flex justify-between rounded-[4px] bg-surface-2 px-2 py-1 text-[11px] text-text-faint">
            Table 21 <span>Bill</span>
          </span>
        </div>
      </SysNode>
    </div>
  );
}

// One POS app, two levels of access. The waiter's view is a slice of the manager's.
const ACCESS: [string, string, string][] = [
  ["Tables on the floor", "All tables", "Tables they serve"],
  ["Orders from the ordering app", "All", "Their tables"],
  ["Call-waiter, water and bill requests", "All", "Their tables"],
  ["Update item status (in prep, served)", "Yes", "Yes"],
  ["Bring the bill, close the table", "Yes", "Yes"],
  ["Menu, prices, tables and QR codes", "Yes", "—"],
  ["Brand kit for the ordering app", "Yes", "—"],
  ["Reports and payments", "Yes", "—"],
];

function AccessTable() {
  return (
    <div className="mt-6 overflow-hidden rounded-[10px] border border-line">
      <div className="grid grid-cols-[1.6fr_1fr_1fr] gap-3 bg-surface-2 px-4 py-3">
        <Label>In the POS app</Label>
        <Label>Manager</Label>
        <Label>Waiter</Label>
      </div>
      {ACCESS.map(([what, m, w]) => (
        <div key={what} className="grid grid-cols-[1.6fr_1fr_1fr] gap-3 border-t border-line px-4 py-3 text-[14px] leading-[21px]">
          <span className="text-text">{what}</span>
          <span className="text-text-muted">{m}</span>
          <span className={w === "—" ? "text-text-faint" : "text-text-muted"}>{w}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------------- research ---------------- */

// Each research finding, and the part of the design that answers it.
const INSIGHTS: [string, string][] = [
  ["In busy restaurants, getting a waiter's attention takes several tries", "Call waiter, request water and request bill — one tap, routed to that table's waiter"],
  ["Long physical menus send diners online for photos and recommendations", "Photo-led menu with recommendations, tags, filters and search"],
  ["Orders and quantities get misheard at the table", "Diners place their own orders, with variants and cooking instructions"],
  ["Existing QR apps let only one person order for the table", "A 4-digit table code or link — everyone orders on one table bill"],
  ["A reload could empty the cart; bill and payment were often missing", "The session lives on the POS, and the bill is viewed and paid in the app"],
  ["Managers wanted it to look like their restaurant, and to work with their POS", "White-label brand kit, and every action runs through the UrbanPiper POS"],
];

function InsightMap() {
  return (
    <div className="mt-6 overflow-hidden rounded-[10px] border border-line">
      <div className="hidden grid-cols-2 bg-surface-2 px-5 py-3 sm:grid">
        <Label>What we heard</Label>
        <Label>What we designed</Label>
      </div>
      {INSIGHTS.map(([heard, built]) => (
        <div key={heard} className="grid gap-2 border-t border-line px-5 py-4 first:border-t-0 sm:grid-cols-2 sm:gap-6 sm:first:border-t">
          <p className="text-[15px] leading-[23px] text-text-muted">{heard}</p>
          <p className="text-[15px] leading-[23px] text-text">
            <span aria-hidden className="mr-2 text-cta sm:hidden">→</span>
            {built}
          </p>
        </div>
      ))}
    </div>
  );
}

const RESEARCH: { t: string; d: string; found: string[] }[] = [
  {
    t: "Diners, on physical menus and waiters",
    d: "Interviewed and observed groups of diners of different ages in large restaurants.",
    found: [
      "Getting a waiter's attention is a repeated struggle when it's busy.",
      "Long, confusing menus send people online for pictures and recommendations.",
      "Misheard dishes or quantities make for awkward moments at the table.",
    ],
  },
  {
    t: "Diners and managers, on today's QR menus",
    d: "Interviewed people at restaurants already using a digital menu.",
    found: [
      "Only one person can place the order — groups want to order together.",
      "No descriptions, tags, filters or search.",
      "Key tasks like the bill and payment are missing, and a reload can empty the cart.",
    ],
  },
  {
    t: "Restaurant managers",
    d: "Interviewed managers — UrbanPiper customers on other tools, and some using none.",
    found: [
      "“Make it ours” — it should carry their brand.",
      "Without the POS, nobody knows the real status of an order.",
      "Small asks like water or a tweak to a dish still need a waiter, so it has to cover the whole service.",
    ],
  },
];

/* ---------------- quick read ---------------- */

function QuickRead() {
  return (
    <>
      <Block tag="The problem" title="In a busy restaurant, a group spends the meal trying to catch a waiter">
        <P>
          Getting attention, ordering and keeping track of what&rsquo;s coming is hard in large restaurants —
          harder for groups. QR menus were meant to help, but most let only one person order, miss the bill
          and payment, and aren&rsquo;t connected to the restaurant&rsquo;s POS. Diners don&rsquo;t like them.
        </P>
      </Block>

      <Block tag="Who it's for" title="Four people, three apps, one POS">
        <Users />
      </Block>

      <Block tag="How it connects" title="Everything runs through the POS" />
      <Reveal className={`${WIDE}`}>
        <SystemMap />
      </Reveal>

      <Reveal className={`${WIDE} mt-10`}>
        <DineInFlow />
      </Reveal>

      <Block tag="What we learned" title="From diners and managers">
        <InsightMap />
      </Block>

      <Reveal className={`${WIDE} mt-14`}>
        <Shot src="glimpse.png" alt="The ordering app: welcome, invite friends, menu, categories, cooking instructions and tipping" w={2380} h={1132} />
      </Reveal>

      <Block tag="Impact" title="Live in 50+ restaurants">
        <div className="mt-8 border-y border-line py-8">
          <Metrics />
        </div>
      </Block>

      <Block tag="What I learned">
        <Quote>For something people do for fun, making it feel personal and delightful can make or break it.</Quote>
      </Block>
    </>
  );
}

export default function DineInCaseStudy({ study, next }: { study: CaseStudy; next?: CaseStudy }) {
  return (
    <article className="pb-24 lg:pl-52">
      {/* ---------------- HERO ---------------- */}
      <header className={`${COL} pt-14 md:pt-24`}>
        <Link href="/#work" className="text-[14px] text-text-muted underline-hover hover:text-text">
          ← All work
        </Link>
        <Label className="mt-10">UrbanPiper · {study.year} · Mobile web + POS</Label>
        <h1 className="mt-4 text-[40px] font-bold leading-[1.05] tracking-[-0.03em] text-balance text-text md:text-[60px]">
          Dine-in ordering <span className="text-cta">the whole table</span> can share
        </h1>
        <p className="mt-5 text-pretty text-[18px] leading-[28px] text-text-muted">{study.tagline}</p>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-4">
          {[
            ["Role", "Product Designer, end to end"],
            ["Team", "Design · engineering"],
            ["Timeline", study.timeline ?? "8 weeks"],
            ["Platform", "Mobile web, POS"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-text-faint">{k}</dt>
              <dd className="mt-1.5 text-[15px] leading-[21px] text-text">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <StudyViews
        quickTime="3 min"
        fullTime="8 min"
        cover={
          <div className={`${WIDE} mt-14`}>
            <ViewTransition name={`study-cover-${study.slug}`} share="morph" default="none">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] border border-line bg-[#f3f5f4]">
                <Media src={study.cover} alt={study.coverAlt} className="!object-contain" />
              </div>
            </ViewTransition>
          </div>
        }
        quick={<QuickRead />}
        full={
          <>
            <PageNav
              items={[
                { id: "brief", label: "The brief" },
                { id: "outcome", label: "Outcome" },
                { id: "users", label: "Users" },
                { id: "system", label: "How it connects" },
                { id: "research", label: "Research" },
                { id: "design-brief", label: "Design brief" },
                { id: "flow", label: "Service flow" },
                { id: "solution", label: "The solution" },
                { id: "white-label", label: "White-label" },
                { id: "handoff", label: "Hand-off" },
                { id: "impact", label: "Impact" },
                { id: "reflections", label: "Reflections" },
              ]}
            />

            {/* ---------------- THE BRIEF ---------------- */}
            <Block tag="The brief" id="brief" title="Ordering at the table hadn't caught up with ordering at home">
              <P>
                UrbanPiper runs restaurants&rsquo; POS, delivery integrations, order and inventory management and
                kitchen screens in one suite, for 3,500+ restaurants across India, the Middle East, the UK and the
                US. Delivery orders were already digital. The dine-in floor wasn&rsquo;t.
              </P>
              <P>
                In big restaurants, catching a waiter&rsquo;s attention, ordering and keeping track of service is
                frustrating — more so in a group. Digital menus existed, but adoption was slow and diners openly
                disliked them: blank screens, one phone ordering for everyone, and still no waiter in sight.
              </P>
              <div className="mt-6 border-l-2 border-cta pl-5">
                <Label>Design goal</Label>
                <p className="mt-2 text-pretty text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-text md:text-[26px]">
                  How might we create a digital ordering experience that makes dining in better — so restaurants
                  can give their guests a smoother, richer meal?
                </p>
              </div>

              <dl className="mt-8 space-y-5">
                {[
                  ["Team", "Product Designer (me), with a design intern, the design manager and engineering"],
                  ["My role", "End to end — user research, service and flow design, visual design, the white-label system and engineering hand-off."],
                  ["Timeline", "8 weeks"],
                ].map(([t, d]) => (
                  <div key={t} className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-6">
                    <dt className="text-[13px] font-semibold uppercase leading-[26px] tracking-[0.12em] text-text-faint">{t}</dt>
                    <dd className="text-[16px] leading-[26px] text-text-muted">{d}</dd>
                  </div>
                ))}
              </dl>
            </Block>

            {/* ---------------- OUTCOME ---------------- */}
            <Block tag="Outcome at a glance" id="outcome">
              <P className="mt-6">
                A white-label ordering web app where the whole table orders from their own phones onto one bill,
                tracks every dish, calls the waiter and pays — all running through the restaurant&rsquo;s UrbanPiper
                POS and the waiter&rsquo;s POS app.
              </P>
              <div className="mt-8 border-y border-line py-8">
                <Metrics />
              </div>
            </Block>

            {/* ---------------- USERS ---------------- */}
            <Block tag="Users" id="users" title="Four people, three apps, one POS">
              <P>
                Dine-in isn&rsquo;t one user&rsquo;s journey. A table has a host and their friends; the floor has
                waiters; behind them sits a manager. Each needed something different from the same order.
              </P>
              <Users />
            </Block>

            {/* ---------------- HOW IT CONNECTS ---------------- */}
            <Block tag="How it connects" id="system" title="Everything runs through the POS">
              <P>
                The ordering app never talks to a waiter directly. Every order, request and payment goes to the
                UrbanPiper POS, which holds the table&rsquo;s session and running bill — so a reload never loses a
                cart, and the restaurant always knows the real state of a table.
              </P>
            </Block>
            <Reveal className={`${WIDE}`}>
              <SystemMap />
            </Reveal>
            <Block>
              <P>
                There is no separate waiter app to build or install. Waiters use the same POS app, signed in with
                waiter access: the same orders and tables, narrowed to the ones they serve, without the
                manager&rsquo;s menu, settings and reports.
              </P>
              <AccessTable />
            </Block>

            {/* ================= 1 · RESEARCH ================= */}
            <Phase n={1} id="research" title="Research" sub="Three groups, interviewed and observed on the floor." />

            <Reveal className={`${COL} mt-10`}>
              <div className="space-y-3">
                {RESEARCH.map((r, i) => (
                  <Card key={r.t}>
                    <p className="text-[13px] font-semibold text-cta">{String(i + 1).padStart(2, "0")}</p>
                    <p className="mt-1 text-[17px] font-semibold leading-[24px] text-text">{r.t}</p>
                    <p className="mt-1 text-[14px] leading-[21px] text-text-faint">{r.d}</p>
                    <ul className="mt-3 space-y-1.5 text-[15px] leading-[23px] text-text-muted">
                      {r.found.map((f) => (
                        <li key={f} className="flex gap-2">
                          <span aria-hidden className="text-text-faint">·</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </Card>
                ))}
              </div>
            </Reveal>

            <Block title="What we heard, and what it led to">
              <InsightMap />
            </Block>

            {/* ---------------- DESIGN BRIEF ---------------- */}
            <Block tag="Design brief" id="design-brief" title="A dine-in solution that speeds up service and brings the table together">
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  ["Order as a group", "End-to-end dine-in ordering for a table with several people and several orders."],
                  ["Make the waiter easy to reach", "Water, the bill, a tip and more — without waving across the room."],
                  ["Make it the restaurant's own", "Brand customisation, kept consistent enough to scale across restaurants."],
                ].map(([t, d]) => (
                  <Card key={t}>
                    <p className="text-[16px] font-semibold leading-[23px] text-text">{t}</p>
                    <p className="mt-2 text-[14px] leading-[21px] text-text-muted">{d}</p>
                  </Card>
                ))}
              </div>
            </Block>

            {/* ================= 2 · SERVICE FLOW ================= */}
            <Phase
              n={2}
              id="flow"
              title="The service flow"
              sub="One meal at Table 17 — from scanning the QR to closing the table — across the diners, the POS and the waiter."
            />
            <Reveal className={`${WIDE} mt-10`}>
              <DineInFlow />
            </Reveal>
            <Reveal className={`${COL} mt-8`}>
              <ol className="space-y-4">
                {[
                  ["Arrive", "The host scans the table QR and signs in with a phone number. The POS opens Table 17, and it shows as occupied for the waiter."],
                  ["Bring the table together", "Friends join with the 4-digit code or a shared link. They're added to the same table session on the POS."],
                  ["Order", "Anyone can browse, pick variants and add cooking instructions. Each order goes to the POS and alerts the waiter — and adds to one running bill."],
                  ["During the meal", "Item status flows back from the POS, so diners see what's in prep and what's served. Calls for water or the waiter are routed to that table's waiter, who accepts on their app."],
                  ["Pay", "Diners view the bill, add a tip or remove the service charge, and pay online. The POS records it and the waiter closes the table — or a diner calls the waiter for a physical bill."],
                ].map(([t, d], i) => (
                  <li key={t} className="grid grid-cols-[2rem_1fr] gap-2">
                    <span className="text-[15px] font-semibold leading-[24px] text-cta">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="block text-[16px] font-semibold leading-[24px] text-text">{t}</span>
                      <span className="block text-[15px] leading-[23px] text-text-muted">{d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* ================= 3 · SOLUTION ================= */}
            <Phase n={3} id="solution" title="The solution" sub="Four things the ordering app does for the table." />

            <Solution n={1} title="Ordering together, as a group">
              <P>
                The host signs in at the table and gets a table code. Friends scan the same QR and enter the code,
                or tap a link shared in the group chat — and they&rsquo;re at the same table.
              </P>
            </Solution>
            <Reveal className={`${WIDE} mt-8`}>
              <Phones
                items={[
                  ["login", "Scan and sign in to your table"],
                  ["invite", "Get a table code for others to join"],
                  ["share", "Or share a link in the group chat"],
                  ["join", "Others join your table directly"],
                ]}
              />
            </Reveal>

            <Solution n={2} title="Easy menu browsing and discovery">
              <P>
                A familiar menu page with recommendations, veg / non-veg filters and search; a menu sheet to jump
                between categories; variants and descriptions on every item; and a cart diners can adjust.
              </P>
            </Solution>
            <Reveal className={`${WIDE} mt-8`}>
              <Phones
                items={[
                  ["menu", "An intuitive, familiar menu page"],
                  ["browse", "Quick jumps between categories"],
                  ["item", "Variants and ordering options"],
                  ["cart", "A cart to customise the order"],
                ]}
              />
            </Reveal>

            <Solution n={3} title="Order more, track it, and pay the bill">
              <P>
                The table can keep ordering through the meal — every order adds to one bill. A tracker shows
                what&rsquo;s in prep and what&rsquo;s been served, straight from the POS. At the end, diners see the
                bill and pay from their phone.
              </P>
            </Solution>
            <Reveal className={`${WIDE} mt-8`}>
              <Phones
                items={[
                  ["order-more", "Place more orders through the meal"],
                  ["ordered", "Track every item, live from the POS"],
                  ["bill", "See the bill"],
                  ["paid", "Pay from the phone"],
                ]}
              />
            </Reveal>

            <Solution n={4} title="Smooth, friendly waiter interactions">
              <P>
                The waiter is one tap away, and the request lands on the right waiter&rsquo;s POS app. Diners can
                send instructions with an order, thank the waiter with a tip, or remove the service charge.
              </P>
            </Solution>
            <Reveal className={`${WIDE} mt-8`}>
              <Phones
                items={[
                  ["call-waiter", "Call the waiter, or ask for water or the bill"],
                  ["instructions", "Send instructions with the order"],
                  ["tip", "Add a tip for the waiter"],
                  ["bill-service", "Remove the service charge, or call for a physical bill"],
                ]}
              />
            </Reveal>

            {/* ================= 4 · WHITE-LABEL ================= */}
            <Phase
              n={4}
              id="white-label"
              title="Make it their own"
              sub="Managers wanted it to feel like their restaurant. One system, many brands."
            />
            <Reveal className={`${WIDE} mt-10`}>
              <Shot src="brands.png" alt="The same app themed for a dessert shop, a sushi parlour and a burger joint" w={1190} h={484} />
            </Reveal>
            <Block title="Logo and brand colours">
              <P>
                A restaurant adds its logo and colours, and the whole app follows — from the welcome screen to the
                buttons. An artisanal dessert shop, a playful sushi parlour and a bold burger joint all run on the
                same screens.
              </P>
            </Block>
            <Reveal className={`${WIDE} mt-8`}>
              <Shot src="on-brand.png" alt="Welcome and menu screens in three restaurants' brand colours" w={1214} h={425} />
            </Reveal>
            <Block title="Illustrations and type">
              <P>
                Four illustration packs and six typeface pairings, each with a set type scale, let restaurants go
                further without breaking the layout. The limits were deliberate: giving restaurants free choice of
                colour and type meant designing for contrast and legibility across every combination.
              </P>
            </Block>
            <Reveal className={`${WIDE} mt-8`}>
              <div className="grid gap-4 md:grid-cols-2">
                <Shot src="illustrations.png" alt="The invite sheet in four illustration packs" w={1190} h={496} caption="Illustration packs: Shine, Pana, Bubblegum and Bonbon line." />
                <Shot src="typography.png" alt="Menu cards and six typeface pairings with type scales" w={1202} h={560} caption="Typefaces that match the brand, each with a fixed type scale." />
              </div>
            </Reveal>

            {/* ---------------- HAND-OFF ---------------- */}
            <Block tag="Hand-off" id="handoff" title="Handed to engineering after a round of feedback">
              <P>
                The Figma file covered the full dine-in flow, a quick-service (QSR) variant, the colour and font
                themes, and the components — iterated on minor feedback, then handed off for development.
              </P>
            </Block>
            <Reveal className={`${WIDE} mt-8`}>
              <Shot src="handoff.png" alt="Figma hand-off file: dine-in flow, QSR flow, colour and font themes, components" w={1190} h={514} />
            </Reveal>

            {/* ================= 5 · IMPACT ================= */}
            <Phase n={5} id="impact" title="Impact" sub="Steady adoption, and good feedback from diners and restaurants." />
            <Reveal className={`${COL} mt-10`}>
              <div className="border-y border-line py-8">
                <Metrics />
              </div>
            </Reveal>

            <Block tag="Reflections" id="reflections" title="What I'm taking forward">
              <ol className="mt-5 space-y-3">
                {[
                  "For something people do for fun, making the interface personal and delightful can make or break it.",
                  "Customisable UI comes with limits. Letting restaurants choose colour and type means designing for contrast across every choice they can make.",
                  "On a lean project, ground research and good references go a long way — especially for a use case as wide as eating out.",
                ].map((t, i) => (
                  <li key={t} className="grid grid-cols-[2rem_1fr] gap-2">
                    <span className="text-[16px] font-semibold leading-[26px] text-cta">{i + 1}</span>
                    <span className="text-[16px] leading-[26px] text-text">{t}</span>
                  </li>
                ))}
              </ol>
            </Block>
          </>
        }
      />

      {/* ---------------- NEXT PROJECT ---------------- */}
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
