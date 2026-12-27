import { ViewTransition, type ReactNode } from "react";
import Link from "next/link";
import Media from "@/components/Media";
import Reveal from "@/components/Reveal";
import PageNav from "@/components/PageNav";
import StudyViews from "@/components/StudyViews";
import type { CaseStudy } from "@/lib/case-studies";

/* ------------------------------------------------------------------ *
 * Self-Serve Onboarding — deal close to go-live on UrbanPiper Hub.
 * Built from the PM's deck (problem, stage timings, results) and the
 * Figma file (research, HMWs, flows, usability walkthrough, invite users).
 * Story: 22-day journey → three pillars → testing → phase 2 → results.
 * Screens are exported from the final Figma pages (1280 × 832 frames).
 * ------------------------------------------------------------------ */

const A = "/work/self-serve-onboarding";

const METRICS = [
  { value: "12 days", label: "time to value — down from 22" },
  { value: "~7%", label: "churn before go-live — down from 14%" },
  { value: "40K+", label: "restaurants on UrbanPiper" },
  { value: "10+", label: "countries onboarding this way" },
];

/* ---------------- type + layout primitives (as in Dine-in) ---------------- */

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

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[10px] border border-line bg-surface p-5 ${className}`}>{children}</div>;
}

function Dots({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-1.5 text-[15px] leading-[23px] text-text-muted">
      {items.map((d) => (
        <li key={d} className="flex gap-2">
          <span aria-hidden className="text-text-faint">·</span>
          {d}
        </li>
      ))}
    </ul>
  );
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

/** Numbered pillar heading — "Pillar 1 of 3 · 2.5 → 1.5 days". */
function Pillar({ n, id, title, days, children }: { n: number; id?: string; title: string; days: string; children?: ReactNode }) {
  return (
    <Reveal as="section" className={`${COL} mt-20`}>
      {id && <span id={id} aria-hidden className="block scroll-mt-28" />}
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <Label>Pillar {n} of 3</Label>
        <span className="rounded-md bg-cta/10 px-2 py-0.5 text-[13px] font-semibold text-cta">{days}</span>
      </div>
      <p className="mt-2 text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-text md:text-[30px]">{title}</p>
      {children}
    </Reveal>
  );
}

/** Desktop screens from the Figma file, each with a caption. */
function Screens({ items, cols = 2 }: { items: [string, string][]; cols?: 2 | 3 }) {
  return (
    <div className={`grid gap-x-5 gap-y-8 ${cols === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"}`}>
      {items.map(([src, caption]) => (
        <figure key={src}>
          {/* Some frames run taller than the viewport; show their top, like the screen a user first sees. */}
          <div className="relative overflow-hidden rounded-[10px] border border-line bg-white" style={{ aspectRatio: "1280 / 832" }}>
            <Media src={`${A}/${src}.png`} alt={caption} className="!object-top" />
          </div>
          <figcaption className="mt-3 text-[13px] leading-[20px] text-text-muted">{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function Shot({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure>
      {/* Full frame at its natural height. */}
      <div className="flex min-h-48 overflow-hidden rounded-[10px] border border-line bg-white">
        <Media src={`${A}/${src}.png`} alt={alt} className="!h-auto" />
      </div>
      {caption && <figcaption className="mt-3 text-[13px] leading-[20px] text-text-faint">{caption}</figcaption>}
    </figure>
  );
}

/** Problem → answer rows, as in Dine-in's insight map. */
function AnswerMap({ rows, left = "The problem", right = "What we designed" }: { rows: [string, string][]; left?: string; right?: string }) {
  return (
    <div className="mt-6 overflow-hidden rounded-[10px] border border-line">
      <div className="hidden grid-cols-2 bg-surface-2 px-5 py-3 sm:grid">
        <Label>{left}</Label>
        <Label>{right}</Label>
      </div>
      {rows.map(([q, a]) => (
        <div key={q} className="grid gap-2 border-t border-line px-5 py-4 first:border-t-0 sm:grid-cols-2 sm:gap-6 sm:first:border-t">
          <p className="text-[15px] leading-[23px] text-text-muted">{q}</p>
          <p className="text-[15px] leading-[23px] text-text">
            <span aria-hidden className="mr-2 text-cta sm:hidden">→</span>
            {a}
          </p>
        </div>
      ))}
    </div>
  );
}

/* ---------------- the 22-day journey ---------------- */

type Stage = { name: string; before: number; after: number; beforeLabel?: string; afterLabel?: string; does: string; pains: string[]; by?: string };

// Days per stage, before and after (PM deck). Portal access was under a day both times.
const STAGES: Stage[] = [
  {
    name: "Portal access",
    before: 0.5,
    after: 0.5,
    beforeLabel: "<1 d",
    afterLabel: "<1 d",
    does: "Contact info, platforms the restaurant sells on, the POS it uses",
    pains: ["The full dashboard, with no structured steps"],
  },
  {
    name: "Brand & location creation",
    before: 2.5,
    after: 1.5,
    does: "Brands, and every location for each brand",
    pains: ["Merchants shared info late", "The sales handover had no structure", "Gated by internal teams"],
    by: "Pillar 1",
  },
  {
    name: "Menu setup",
    before: 9,
    after: 4.5,
    does: "Categories, items, modifiers — and price, image, tax, tags for each",
    pains: ["Manual and error-prone", "Onboarding managers raised tech requests for every POS or delivery-platform menu pull"],
    by: "Pillar 2",
  },
  {
    name: "Verification",
    before: 4.5,
    after: 1,
    does: "Menu sanity checks, go-live readiness",
    pains: ["No visibility into errors", "Checked by hand"],
    by: "Pillar 3",
  },
  {
    name: "Go-live",
    before: 4.5,
    after: 4.5,
    does: "Mapping each store with the delivery platforms",
    pains: ["Merchants couldn't see anything after submitting", "Support overloaded with follow-ups"],
    by: "Next project",
  },
];

const MAX = 9;

function JourneyBars() {
  return (
    <div className="mt-8 rounded-[10px] border border-line bg-surface p-5 md:p-6">
      <div className="flex items-center gap-5 text-[12px] text-text-muted">
        <span className="flex items-center gap-1.5"><span className="h-2 w-4 rounded-sm bg-[#e5484d]/60" />Before · ~22 days</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-4 rounded-sm bg-cta" />After · ~12 days</span>
      </div>
      <div className="mt-5 space-y-4">
        {STAGES.map((s) => (
          <div key={s.name} className="grid gap-2 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-4">
            <div>
              <p className="text-[14px] font-semibold leading-[20px] text-text">{s.name}</p>
              {s.by && <p className="text-[12px] leading-[16px] text-text-faint">{s.by}</p>}
            </div>
            <div className="space-y-1.5">
              {([
                [s.before, s.beforeLabel, "bg-[#e5484d]/60"],
                [s.after, s.afterLabel, "bg-cta"],
              ] as [number, string | undefined, string][]).map(([d, label, tone], i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`h-3 rounded-sm ${tone}`} style={{ width: `${Math.max((d / MAX) * 85, 2)}%` }} />
                  <span className="text-[12px] tabular-nums text-text-muted">{label ?? `${d} d`}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 border-t border-line pt-4 text-[13px] leading-[20px] text-text-faint">
        Stage timings from the PM&rsquo;s analysis. Go-live depended on the delivery platforms, so it didn&rsquo;t shrink in this release — it became the next project.
      </p>
    </div>
  );
}

function StageTable() {
  return (
    <div className="mt-6 overflow-hidden rounded-[10px] border border-line">
      <div className="hidden grid-cols-[1.1fr_0.5fr_1.4fr_1.6fr] gap-4 bg-surface-2 px-5 py-3 md:grid">
        <Label>Stage</Label>
        <Label>Time</Label>
        <Label>What happens</Label>
        <Label>Where it broke</Label>
      </div>
      <div className="border-t border-line px-5 py-3 text-[13px] leading-[20px] text-text-faint md:border-t-0">
        1 · Sign up → the sales team hands the restaurant over to the onboarding team
      </div>
      {STAGES.map((s, i) => (
        <div key={s.name} className="grid gap-2 border-t border-line px-5 py-4 md:grid-cols-[1.1fr_0.5fr_1.4fr_1.6fr] md:gap-4">
          <p className="text-[15px] font-semibold leading-[22px] text-text">
            <span className="mr-2 text-text-faint">{i + 2}</span>
            {s.name}
          </p>
          <p className="text-[15px] leading-[22px] text-text">{s.beforeLabel ?? `${s.before} days`}</p>
          <p className="text-[14px] leading-[21px] text-text-muted">{s.does}</p>
          <ul className="space-y-1 text-[14px] leading-[21px] text-[#ff9b9b]">
            {s.pains.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ---------------- people ---------------- */

const PEOPLE: { who: string; tag: string; does: string[] }[] = [
  {
    who: "Restaurant merchant",
    tag: "Signs up, or takes over",
    does: ["Owner or brand manager — single brand or many", "Has the menus, locations, POS and platform logins", "Wants to start taking orders, not learn a tool"],
  },
  {
    who: "Onboarding manager",
    tag: "Sets the business up",
    does: [
      "Configures brands, locations and menus",
      "Maps platform URLs/IDs and store timings",
      "Activates stores, verifies menus, publishes, takes them live",
    ],
  },
  {
    who: "Sales team",
    tag: "Closes the deal",
    does: ["Captures the business in Salesforce", "Reviews basic info: registered name, regulatory details", "Hands the restaurant over to onboarding"],
  },
  {
    who: "Client admin",
    tag: "Runs it day to day",
    does: ["Creates users for restaurant staff", "Sets up printers for bills and KOTs", "Invites the rest of the team"],
  },
];

function People() {
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2">
      {PEOPLE.map((u) => (
        <Card key={u.who}>
          <div className="flex items-center justify-between gap-3">
            <p className="text-[17px] font-semibold leading-[24px] text-text">{u.who}</p>
            <span className="text-[12px] text-text-faint">{u.tag}</span>
          </div>
          <Dots items={u.does} />
        </Card>
      ))}
    </div>
  );
}

const JTBD = [
  "get information from the business, so that I can configure it on UrbanPiper as needed.",
  "know what the restaurant needs, so that I can set the business up for it.",
  "understand the onboarding process, so that I can set the business up.",
  "configure UrbanPiper for the use cases my client told me about.",
  "give them a walkthrough of the product, so that they can start using UrbanPiper.",
];

/* ---------------- research ---------------- */

const TOUR_QUOTES = [
  "I always skip the product tour. Tool tips are nice as they appear when I want.",
  "It's not that product tours are flawed — it's just that they're shown at the wrong time, like 99% of the time.",
  "A very extensive product tour is likely ignored. Announcing features as they launch has much more impact.",
  "The best experiences are where I'm focused on my actions. Every time I clicked something new, it popped out a quick, short guide.",
  "I'm a product tour hater. I always just want to start using the product — but that doesn't mean I know what to do next.",
];

const BREAKS = [
  "Treating every user the same, whatever their needs",
  "Feature overload",
  "Text-heavy walkthroughs",
  "No context — why am I doing this step?",
  "No progress tracking",
  "No support in sight",
  "Onboarding that ends the moment setup is done",
];

/* ---------------- HMWs ---------------- */

const HMWS: { group: string; items: string[] }[] = [
  {
    group: "The setup journey",
    items: [
      "Guide users through their setup journey",
      "Make setting up coherent and easy to navigate",
      "Give users visibility over every step left to finish onboarding",
      "Help users decide which UrbanPiper products they want",
      "Make reviewing the business info easier for the sales team",
    ],
  },
  {
    group: "Bringing in menus and locations",
    items: [
      "Help users choose the best way to import their data",
      "Show what data they're about to share with UrbanPiper",
      "Set clear expectations for each import method",
      "Help onboarding managers reuse details they've already captured",
      "Personalise the integration choice to the restaurant's existing platforms",
      "Help users invite people who have access to those data portals",
      "Help users verify what they imported, and change it",
    ],
  },
  {
    group: "Going live",
    items: [
      "Guide users on what to do after their integrations are set up",
      "Help users take their locations and menus live on platforms",
      "Tell users what to expect after going live on X locations",
    ],
  },
  {
    group: "After setup",
    items: [
      "Help onboarding managers hand the tool over with minimum hand-holding",
      "Guide users through next steps once they're live",
      "Help users explore the rest of UrbanPiper",
      "Help users invite their restaurant staff",
      "Help users add more locations and menus later",
      "Cater to very different levels of technical skill",
    ],
  },
];

/* ---------------- testing ---------------- */

const TESTS: { screen: string; worked: string; didnt: string; changed: string }[] = [
  {
    screen: "Review details",
    worked: "Structure clear (5/5). Reviewed the details without being asked (5/5). Hierarchy validated (5/5).",
    didnt: "Wasn't apparent they had to review (4/5).",
    changed: "Made reviewing an explicit step.",
  },
  {
    screen: "Invite primary admin",
    worked: "Structure clear (5/5). Understood it was for the primary admin (4/5).",
    didnt: "Asked whether the invite goes out right away. Wanted it next to the details (2/5); wanted to invite more people (1/5).",
    changed: "Said who gets the invite, and when — and later made inviting its own piece of work.",
  },
  {
    screen: "Setup guide",
    worked: "Structure clear, every step understood (5/5).",
    didnt: "Wanted to configure locations first (3/5). Didn't know importing brings in both locations and menus (3/5).",
    changed: "The import step now says it pulls locations and menus together.",
  },
  {
    screen: "Wizard screens",
    worked: "—",
    didnt: "Tried going back to earlier steps, or jumping ahead (5/5).",
    changed: "Free movement between steps, with progress kept.",
  },
  {
    screen: "Importing data",
    worked: "—",
    didnt: "Confused about what was happening while data came in.",
    changed: "Processing and loading states, with what's being imported.",
  },
  {
    screen: "Previewing",
    worked: "—",
    didnt: "Wanted a clear sign that previews aren't published yet, and a nudge to verify (3/5).",
    changed: "“Preview only” labelling and verify callouts.",
  },
];

function TestTable() {
  return (
    <div className="mt-6 overflow-hidden rounded-[10px] border border-line">
      <div className="hidden grid-cols-[0.8fr_1.2fr_1.2fr_1.2fr] gap-4 bg-surface-2 px-5 py-3 md:grid">
        <Label>Screen</Label>
        <Label>What worked</Label>
        <Label>What didn&rsquo;t</Label>
        <Label>What we changed</Label>
      </div>
      {TESTS.map((t) => (
        <div key={t.screen} className="grid gap-2 border-t border-line px-5 py-4 first:border-t-0 md:grid-cols-[0.8fr_1.2fr_1.2fr_1.2fr] md:gap-4 md:first:border-t">
          <p className="text-[15px] font-semibold leading-[22px] text-text">{t.screen}</p>
          <p className="text-[14px] leading-[21px] text-text-muted">{t.worked}</p>
          <p className="text-[14px] leading-[21px] text-[#ff9b9b]">{t.didnt}</p>
          <p className="text-[14px] leading-[21px] text-text">
            <span aria-hidden className="mr-2 text-cta md:hidden">→</span>
            {t.changed}
          </p>
        </div>
      ))}
    </div>
  );
}

/* ---------------- quick read ---------------- */

function QuickRead() {
  return (
    <>
      <Block tag="The problem" title="22 days from a signed deal to a live restaurant — and 14% gave up on the way">
        <P>
          Every new restaurant went through sales, then an onboarding manager, then support. Hand-offs were manual,
          steps were scattered, and merchants couldn&rsquo;t see where they stood. Menu setup alone took nine days.
        </P>
      </Block>

      <Reveal className={`${COL}`}>
        <JourneyBars />
      </Reveal>

      <Block tag="What we did" title="Three pillars, one guided setup">
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            ["A step-by-step setup guide", "Key info captured at deal close, a sign-up personalised to the restaurant, and a checklist with the next step always on top.", "2.5 → 1.5 days"],
            ["Self-serve menus and locations", "Import from a POS or delivery platform, upload a sheet, or set up by hand — per brand, with help in the app.", "9 → 4.5 days"],
            ["Automated verification", "Previews, clear errors with next steps, and go-live status in the app and by email.", "4.5 → 1 day"],
          ].map(([t, d, n]) => (
            <Card key={t}>
              <p className="text-[13px] font-semibold text-cta">{n}</p>
              <p className="mt-1 text-[16px] font-semibold leading-[23px] text-text">{t}</p>
              <p className="mt-2 text-[14px] leading-[21px] text-text-muted">{d}</p>
            </Card>
          ))}
        </div>
      </Block>

      <Reveal className={`${WIDE} mt-14`}>
        <Screens
          cols={3}
          items={[
            ["signup-personalised", "A sign-up that adapts to the restaurant"],
            ["setup-guide", "The setup guide — next step on top"],
            ["bring-data", "Bring your location and menu data"],
          ]}
        />
      </Reveal>

      <Block tag="Impact" title="Time to value nearly halved">
        <div className="mt-8 border-y border-line py-8">
          <Metrics />
        </div>
      </Block>

      <Block tag="What I learned">
        <Quote>People skip product tours — but they still need to know what to do next. A checklist and a tip at the right moment did that better than any tour.</Quote>
      </Block>
    </>
  );
}

export default function OnboardingCaseStudy({ study, next }: { study: CaseStudy; next?: CaseStudy }) {
  return (
    <article className="pb-24 lg:pl-52">
      {/* ---------------- HERO ---------------- */}
      <header className={`${COL} pt-14 md:pt-24`}>
        <Link href="/#work" className="text-[14px] text-text-muted underline-hover hover:text-text">
          ← All work
        </Link>
        <Label className="mt-10">UrbanPiper · {study.year} · B2B SaaS · Web</Label>
        <h1 className="mt-4 text-[40px] font-bold leading-[1.05] tracking-[-0.03em] text-balance text-text md:text-[60px]">
          Self-serve onboarding, from 22 days <span className="text-cta">to 12</span>
        </h1>
        <p className="mt-5 text-pretty text-[18px] leading-[28px] text-text-muted">{study.tagline}</p>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-4">
          {[
            ["Role", "Product Designer"],
            ["Team", "2 designers, a design lead, PM"],
            ["Launched", "Sep 2024"],
            ["Platform", "Web · UrbanPiper Hub"],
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
        fullTime="12 min"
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
                { id: "problem", label: "The problem" },
                { id: "journey", label: "The 22-day journey" },
                { id: "people", label: "Who's involved" },
                { id: "research", label: "Research" },
                { id: "hmws", label: "How might we" },
                { id: "process", label: "Process" },
                { id: "entry", label: "Getting in" },
                { id: "pillar-1", label: "Setup guide" },
                { id: "pillar-2", label: "Menus & locations" },
                { id: "menu-pull", label: "Menu pull from POS" },
                { id: "pillar-3", label: "Verify & go live" },
                { id: "after-setup", label: "After setup" },
                { id: "testing", label: "Testing" },
                { id: "phase-2", label: "Phase 2: invite users" },
                { id: "results", label: "Results" },
                { id: "learnings", label: "Learnings" },
              ]}
            />

            {/* ---------------- THE BRIEF ---------------- */}
            <Block tag="The brief" id="brief" title="Onboarding was the slowest, most manual part of joining UrbanPiper">
              <P>
                UrbanPiper is a B2B SaaS platform that helps restaurants manage online orders, menus and storefronts
                across food delivery platforms — 40K+ restaurants, 800K+ orders a day, in 12+ countries. Hub is the core
                product, where restaurants run operations across every location and platform.
              </P>
              <P>
                Onboarding is everything between a signed deal and a restaurant going live: sign-up, portal access,
                brands and locations, menus, verification and go-live. It ran through sales, onboarding managers and
                support — and it took about 22 days.
              </P>
              <div className="mt-6 border-l-2 border-cta pl-5">
                <Label>Design goal</Label>
                <p className="mt-2 text-pretty text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-text md:text-[26px]">
                  How might we guide a restaurant through its own setup — so it reaches value faster, with less hand-holding
                  from our teams?
                </p>
              </div>

              <dl className="mt-8 space-y-5">
                {[
                  ["Team", "Two product designers — me and Priyanka — a design lead, and the PM, Rahul Nadendla, with engineering"],
                  ["My role", "Co-designed it end to end: research, customer journeys, flows, the setup guide, menu and location setup, usability testing and the invite-users work that followed."],
                  ["Shipped", "Self-serve launch in September 2024; results tracked Sep–Nov 2024"],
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
                A guided, self-serve setup inside UrbanPiper: key details captured when the deal closes, a sign-up
                personalised to the restaurant, a checklist that always shows the next step, three ways to bring in menus
                and locations, and clear status through verification and go-live.
              </P>
              <div className="mt-8 border-y border-line py-8">
                <Metrics />
              </div>
            </Block>

            {/* ================= 1 · THE PROBLEM ================= */}
            <Phase n={1} id="problem" title="The problem" sub="Unpredictable, painful, and losing customers before they started." />

            <Block>
              <P>
                Hub onboarding averaged ~22 days from deal close to go-live. It ran on manual hand-offs, scattered
                processes and support dependencies — so the experience was unpredictable and painful, and{" "}
                <span className="text-text">14% of restaurants churned before they ever went live</span>.
              </P>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {[
                  ["22 days", "from deal close to go-live"],
                  ["14%", "churned before going live"],
                ].map(([v, l]) => (
                  <Card key={l}>
                    <p className="text-[40px] font-bold leading-none tracking-[-0.03em] text-[#ff9b9b] md:text-[48px]">{v}</p>
                    <p className="mt-2 text-[13px] leading-[20px] text-text-muted">{l}</p>
                  </Card>
                ))}
              </div>
            </Block>

            <Block tag="The 22-day journey" id="journey" title="Six stages, and where each one broke">
              <P>
                We broke the journey into its six stages and timed each one. Menu setup was the biggest chunk on its own —
                nine days, mostly onboarding managers raising tech requests to pull menus from a POS or a delivery platform.
              </P>
              <StageTable />
            </Block>

            <Block tag="Who's involved" id="people" title="Four people touch every new restaurant">
              <P>
                Onboarding wasn&rsquo;t one user&rsquo;s journey. A restaurant could arrive three ways — signing up itself,
                set up by an onboarding manager, or taking over an account the manager had built — and sales, support,
                tech teams, POS partners and the delivery platforms all sat around it.
              </P>
              <People />
              <Card className="mt-3">
                <Label>Onboarding manager — jobs to be done</Label>
                <ul className="mt-3 space-y-2 text-[15px] leading-[23px] text-text-muted">
                  {JTBD.map((j) => (
                    <li key={j}>
                      <span className="text-text">When I onboard a restaurant on UrbanPiper, I want to</span> {j}
                    </li>
                  ))}
                </ul>
              </Card>
            </Block>

            {/* ================= 2 · RESEARCH ================= */}
            <Phase n={2} id="research" title="Research" sub="How good SaaS onboarding works — and what people actually think of product tours." />

            <Block title="Why self-serve, at all">
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  ["Faster time to value", "Customers reach the moment the product is useful sooner."],
                  ["Customers in control", "Less waiting on someone else, less friction."],
                  ["Scales", "It grows with the business without growing the onboarding team — better ROI."],
                ].map(([t, d]) => (
                  <Card key={t}>
                    <p className="text-[16px] font-semibold leading-[23px] text-text">{t}</p>
                    <p className="mt-2 text-[14px] leading-[21px] text-text-muted">{d}</p>
                  </Card>
                ))}
              </div>
            </Block>

            <Block title="Proactive and reactive onboarding">
              <P>
                Proactive onboarding walks people from their first moment to activation through set flows. Reactive
                onboarding helps them as and when they need it, after they&rsquo;ve activated. Self-serve is mostly
                reactive — but works best with both. We looked at every way SaaS tools do it:
              </P>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  ["A welcome flow", "A few questions up front to understand the customer — and tailor what they see next."],
                  ["In-app guidance", "Walkthroughs to learn by doing, tooltips in context, slide-outs at the right moment."],
                  ["Checklists and progress", "A to-do list with progress — the urge to finish what's started."],
                  ["A knowledge base", "A “Getting started” space to come back to, for detail too long for the app."],
                  ["Email and drip campaigns", "Timed or triggered emails, one feature at a time."],
                  ["Video and live chat", "Richer explanations, and real-time help when someone's stuck."],
                ].map(([t, d]) => (
                  <Card key={t}>
                    <p className="text-[16px] font-semibold leading-[23px] text-text">{t}</p>
                    <p className="mt-2 text-[14px] leading-[21px] text-text-muted">{d}</p>
                  </Card>
                ))}
              </div>
            </Block>

            <Block title="What people told us about product tours">
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {TOUR_QUOTES.map((q) => (
                  <Card key={q}>
                    <p className="text-[15px] leading-[23px] text-text">&ldquo;{q}&rdquo;</p>
                  </Card>
                ))}
              </div>
              <div className="mt-6 border-l-2 border-cta pl-5">
                <Label>What we decided</Label>
                <p className="mt-2 text-pretty text-[20px] font-semibold leading-[1.35] tracking-[-0.01em] text-text">
                  No up-front product tour. A checklist that always shows what&rsquo;s next, and short tips at the moment of
                  the action.
                </p>
              </div>
            </Block>

            <Block title="What breaks onboarding">
              <div className="mt-6 grid gap-x-6 sm:grid-cols-2">
                <Dots items={BREAKS} />
              </div>
            </Block>

            <Block title="Primary and secondary tasks">
              <P>
                A fully set-up account needs a lot of detail. Asking for all of it up front is where people drop off. So we
                split it: <span className="text-text">primary</span> details are taken during onboarding;{" "}
                <span className="text-text">secondary</span> ones once the restaurant is inside the product, through a to-do
                checklist. Get people in fast, then fill in the rest.
              </P>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Card>
                  <Label>Primary — during onboarding</Label>
                  <Dots items={["Name, email, phone", "Country (currency and timezone follow from it)", "Single or multi-brand", "Restaurant names and GST number", "Billing address", "Do you use a POS?"]} />
                </Card>
                <Card>
                  <Label>Secondary — inside the product</Label>
                  <Dots items={["Menus: sections and items", "Locations, and the platforms each is on", "Business details: logo, hours, languages", "Stores, floor plans and printers on the POS", "Inviting the team"]} />
                </Card>
              </div>
            </Block>

            {/* ---------------- HMWs ---------------- */}
            <Block tag="How might we" id="hmws" title="Turning the journey into questions">
              <P>
                We mapped customer journeys for single-brand and multi-brand restaurants, and wrote &ldquo;how might
                we&rdquo; questions at every step.
              </P>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {HMWS.map((h) => (
                  <Card key={h.group}>
                    <Label>{h.group}</Label>
                    <ul className="mt-3 space-y-1.5 text-[14px] leading-[21px] text-text-muted">
                      {h.items.map((i) => (
                        <li key={i}>HMW {i[0].toLowerCase() + i.slice(1)}?</li>
                      ))}
                    </ul>
                  </Card>
                ))}
              </div>
            </Block>

            <Block tag="Process" id="process" title="From goals to tested flows">
              <ol className="mt-6 space-y-4">
                {[
                  ["Define user goals", "Jobs to be done for each persona — sales, onboarding manager, client admin and merchant."],
                  ["Map customer journeys", "Single-brand and multi-brand, every persona — with the divergences, HMWs and “can we”s along the way."],
                  ["Wireframe every journey", "Sign up, basic information, product selection, setup, and after setup."],
                  ["Diverge, then converge", "Several ways into setup and several layouts for each step, narrowed with the team."],
                  ["Test", "A usability walkthrough with five participants, screen by screen."],
                  ["Iterate and extend", "Fixes from testing, every edge case of menu pull, and then inviting users."],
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
            </Block>

            {/* ================= 3 · THE SOLUTION ================= */}
            <Phase n={3} id="entry" title="The solution" sub="Three pillars — one for each slow stage — and a way in for every kind of user." />

            <Block title="A way in for each kind of user">
              <P>
                Three entry points, one destination. A merchant signs up on their own; an onboarding manager creates the
                account and confirms what sales captured; or the merchant takes over an account the manager built — sets a
                password and lands in the same setup.
              </P>
              <AnswerMap
                left="Who arrives"
                right="How they get in"
                rows={[
                  ["A merchant signing up themselves", "A five-step sign-up, personalised to the restaurant (below)"],
                  ["An onboarding manager creating the account", "Logs in, confirms the restaurant details from sales, and picks the products the restaurant needs"],
                  ["A merchant taking over", "Accepts the invite, sets a password, and gets a short guide to the tool"],
                ]}
              />
            </Block>
            <Reveal className={`${WIDE} mt-8`}>
              <Screens
                cols={3}
                items={[
                  ["om-confirm-details", "The onboarding manager confirms the details sales captured"],
                  ["om-products", "Then picks the products the restaurant needs"],
                  ["welcome-splash", "A splash screen — a break from taking in information"],
                ]}
              />
            </Reveal>

            <Block title="Into setup: three ways we explored">
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  ["Option 1", "Straight into the tool, with the setup guide already open — everything else locked until it's done.", true],
                  ["Option 2", "A short heads-up screen on what setup involves, then the wizard.", false],
                  ["Option 3", "The normal dashboard, with a to-do list.", false],
                ].map(([t, d, won]) => (
                  <Card key={t as string} className={won ? "border-cta/60 bg-cta/[0.06]" : ""}>
                    <div className="flex items-center justify-between">
                      <p className="text-[16px] font-semibold leading-[23px] text-text">{t}</p>
                      {won && <span className="text-[12px] font-semibold text-cta">Shipped</span>}
                    </div>
                    <p className="mt-2 text-[14px] leading-[21px] text-text-muted">{d}</p>
                  </Card>
                ))}
              </div>
              <P className="mt-6">
                <span className="text-text">Why option 1.</span> Research said people want to get into the product fast, and
                skip anything that feels like a tour before it. The setup guide already lists every step, with the next one
                on top — so a separate heads-up screen only repeated it and added a click. Option 3 kept the full dashboard,
                the very distraction we were removing. Locking the rest of the product kept the focus on finishing, and a
                short welcome splash marks the move from sign-up into the tool. In testing, all five participants
                understood every step.
              </P>
            </Block>

            {/* ---------------- PILLAR 1 ---------------- */}
            <Pillar n={1} id="pillar-1" title="A step-by-step setup guide" days="Brands & locations · 2.5 → 1.5 days">
              <AnswerMap
                rows={[
                  ["Information got lost at the sales handover, and merchants shared it late", "Capture key info when the deal closes. Salesforce opens a link into UrbanPiper, where the onboarding manager and the merchant review and confirm what sales entered: registered name, country (timezone and currency follow), address, GST, number of outlets, admin contact, delivery platforms, POS, and whether it's multi-brand"],
                  ["Every restaurant got the same generic onboarding", "A five-step sign-up that adapts — company and brand type, restaurant type, billing address, the products they need (a dine-in restaurant is offered loyalty, POS and a pickup display), and the POS they use"],
                  ["Too much information at once", "A “Welcome to UrbanPiper” splash as a deliberate break before setup starts"],
                  ["The full dashboard, with no structure", "The setup guide: “Complete setup to proceed”, the next step pinned on top, steps completed and progress — the rest of the product unlocks as each step is done"],
                  ["People leave in the middle of setup", "They can exit the guide any time; a progress check brings them back to the next step"],
                ]}
              />
              <P className="mt-6">
                The guide has six steps: complete company details, create brands, configure locations, configure menus, go
                live on all locations, and invite users.
              </P>
            </Pillar>
            <Reveal className={`${WIDE} mt-8`}>
              <Screens
                cols={3}
                items={[
                  ["signup-account", "Create your account"],
                  ["signup-restaurant", "Company, brand type and outlets"],
                  ["signup-type", "What kind of restaurant you run"],
                  ["signup-products", "Pick from the product suite"],
                  ["signup-personalised", "Personalised — a dine-in gets dine-in tools"],
                  ["signup-pos", "One last thing: which POS you use"],
                ]}
              />
            </Reveal>
            <Reveal className={`${WIDE} mt-10`}>
              <Shot src="setup-guide" alt="The setup guide with the next step on top and the remaining steps below" caption="The setup guide — the next step on top, everything after it below." />
            </Reveal>

            {/* ---------------- PILLAR 2 ---------------- */}
            <Pillar n={2} id="pillar-2" title="Self-serve menus and locations" days="Menu setup · 9 → 4.5 days">
              <AnswerMap
                rows={[
                  ["Multi-brand businesses set everything up at once", "Brands come first. Integrations run per brand — pick a brand, bring its data, then “Set up next brand”. The last brand used comes pre-selected"],
                  ["Menus were set up by hand, or via tech requests to pull them from a POS or platform", "“Bring your location and menu data” — three ways: import from a delivery platform or POS, upload a spreadsheet from a template, or configure by hand. The service that matches the deal info is recommended"],
                  ["People didn't know how an integration works", "Picking a service shows what it does and the steps to connect it — “How it works” and “Need help to integrate?” right there"],
                  ["Every platform works differently", "Automated delivery platforms (like Uber Eats) connect instantly; others take store URLs. POS integrations come as generic, or custom with a project ID and API key"],
                  ["Menus and locations were treated as separate jobs", "Menus come in the context of locations: bring locations from a platform and their menus sync too. A menu can still be built from scratch"],
                  ["The data often sat with someone else", "Invite a teammate from inside the step — only roles that can do that step are shown, with the recommended one first"],
                ]}
              />
            </Pillar>
            <Reveal className={`${WIDE} mt-8`}>
              <Screens
                cols={3}
                items={[
                  ["create-brands", "Brands first, for multi-brand businesses"],
                  ["bring-data", "Import, upload, or configure manually"],
                  ["configure-service", "Each service explains how to connect it"],
                  ["importing", "Importing — with clear feedback while it runs"],
                  ["platform-urls", "Store URLs for platforms that aren't automated"],
                  ["pos-help", "How to integrate your POS, without leaving setup"],
                  ["upload-spreadsheet", "Or upload a spreadsheet from a template"],
                  ["configure-manually", "Or set locations up by hand"],
                  ["menus-methods", "Menus get the same three ways in"],
                ]}
              />
            </Reveal>

            {/* ---------------- MENU PULL ---------------- */}
            <Block tag="Deep dive" id="menu-pull" title="Pulling a menu from the POS — every state">
              <P>
                Menu pulls were the single biggest source of tech requests, so we designed the whole flow and every way it
                could fail: connect the POS, pick the locations the menu belongs to, fill the POS configuration, import.
              </P>
              <AnswerMap
                left="What can go wrong"
                right="What the merchant sees"
                rows={[
                  ["Some locations have no POS ID", "Caught while picking locations, before the import starts"],
                  ["Mandatory or optional POS settings are missing", "Called out on the POS configuration form, field by field"],
                  ["The import takes a while", "An “Importing your menu” state, with the option to set up the next brand meanwhile"],
                  ["The connection drops", "“Connection trouble” with Try again"],
                  ["The import fails", "“Menu import failed” with Contact support"],
                  ["The menu itself has errors in the POS", "“Menu errors found” with View errors — fix them at the source"],
                  ["The menu was already pulled", "That brand is disabled the next time someone configures menus"],
                ]}
              />
            </Block>
            <Reveal className={`${WIDE} mt-8`}>
              <Screens
                cols={3}
                items={[
                  ["pos-how-it-works", "Import from your POS — how it works"],
                  ["pos-select-locations", "Pick the locations this menu is for"],
                  ["pos-config-missing", "Missing POS settings, called out"],
                  ["pos-importing", "Importing your menu"],
                  ["pos-connection-trouble", "Connection trouble — try again"],
                  ["pos-errors-found", "Menu errors found — view them"],
                ]}
              />
            </Reveal>

            {/* ---------------- PILLAR 3 ---------------- */}
            <Pillar n={3} id="pillar-3" title="Automated verification and go-live tracking" days="Verification · 4.5 → 1 day">
              <AnswerMap
                rows={[
                  ["Errors were invisible, and checked by hand", "Automated checks. Locations and menus are previewed — clearly marked as not yet published — with callouts to verify and errors listed with next steps"],
                  ["After submitting, merchants heard nothing", "Request to go live: pick the locations, pick the platforms, verify the platform links — with a note that each platform takes its own time. Status shows in the app and by email"],
                ]}
              />
              <P className="mt-6">
                Go-live itself still ran through the delivery platforms and our own internal steps, so it stayed the slowest
                stage. It became its own project.
              </P>
              <Link
                href="/work/self-serve-go-live"
                className="group mt-6 flex items-center justify-between gap-4 rounded-[10px] border border-cta/40 bg-cta/10 p-5 transition-colors hover:border-cta"
              >
                <span>
                  <span className="block text-[13px] font-semibold uppercase tracking-[0.12em] text-text-faint">Next project</span>
                  <span className="mt-1.5 block text-[17px] font-semibold leading-[24px] text-text">
                    Self-serve go-live — request to live, ~3 days → ~8 hrs
                  </span>
                </span>
                <span aria-hidden className="text-xl text-cta transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </Pillar>
            <Reveal className={`${WIDE} mt-8`}>
              <Screens
                cols={3}
                items={[
                  ["preview-menus", "Previewing is its own step, before anything is published"],
                  ["golive-platforms", "Choose the platforms to go live on"],
                  ["golive-requested", "Requested — and what happens next"],
                ]}
              />
            </Reveal>

            {/* ---------------- AFTER SETUP ---------------- */}
            <Block tag="After setup" id="after-setup" title="A tour people can skip, and tasks they won't">
              <P>
                When the last step is done, the setup page turns into the dashboard. Guidance kicks in only when the actual
                merchant lands — not the onboarding manager who set things up.
              </P>
              <AnswerMap
                left="The worry"
                right="What we did"
                rows={[
                  ["Product tours get skipped", "“Welcome to UrbanPiper Hub — let's take a tour?” is an offer, not a gate"],
                  ["The dashboard is empty on day one", "“While your dashboard gets ready, here are some helpful tasks” — invite your team, take locations live, manage menus"],
                  ["New areas are unfamiliar", "Short tips where the action is — “You are on the locations tab”, “Complete the setup guide here”"],
                  ["Big businesses don't go live all at once", "The flow allows staggered activation — locations go live in batches"],
                ]}
              />
            </Block>
            <Reveal className={`${WIDE} mt-8`}>
              <Screens
                cols={3}
                items={[
                  ["setup-complete", "Every step done"],
                  ["tour", "An optional tour"],
                  ["helpful-tasks", "Helpful tasks while the dashboard fills up"],
                ]}
              />
            </Reveal>

            {/* ================= 4 · TESTING ================= */}
            <Phase n={4} id="testing" title="Testing" sub="A usability walkthrough with five participants, screen by screen." />
            <Block>
              <TestTable />
              <P className="mt-6">
                It also raised two questions we took back to the team: should configuring locations come before
                integrations? And should the steps stay the same for everyone, or adapt to the data that comes in?
              </P>
            </Block>

            {/* ================= 5 · PHASE 2 ================= */}
            <Phase
              n={5}
              id="phase-2"
              title="Phase 2: inviting users"
              sub="We shipped the core workflow first. Testing — and setup data that sat with other people — pointed to inviting users next."
            />

            <Block title="Inviting someone to help with setup">
              <AnswerMap
                rows={[
                  ["The person with the POS or platform login isn't the one setting up", "A banner and an “Invite users” button inside the setup flow, opening the invite drawer"],
                  ["Every role was offered for every step", "Invited from a step, you only see roles that can do that step — the recommended one on top"],
                  ["“Did my invite go?”", "Sent invites land in a Pending tab with a confirmation toast; resend or delete from there"],
                  ["Empty lists on day one", "Empty states for All users and Pending invites, each with a way to invite"],
                ]}
              />
            </Block>
            <Reveal className={`${WIDE} mt-8`}>
              <Screens
                cols={3}
                items={[
                  ["invite-banner", "Invite help from inside setup"],
                  ["invite-drawer", "Roles that fit the step"],
                  ["invite-pending", "Pending invites, confirmed"],
                ]}
              />
            </Reveal>

            <Block title="Inviting staff for everyday operations">
              <P>
                Restaurants run more than one UrbanPiper product — Atlas for online orders, Prime for the POS — and staff
                need different roles on each. Reviewed and iterated with the team in September 2024.
              </P>
              <AnswerMap
                rows={[
                  ["Inviting, picking a business and assigning roles in one drawer was overwhelming", "Broken into steps — add people, pick the business and platform, assign roles, review, send — so each decision is small"],
                  ["Role descriptions didn't fit in a drawer", "A full page instead, with each role's description and permissions filling in as it's picked"],
                  ["Atlas and Prime handled roles differently", "Multi-select roles for Atlas; Prime keeps its single-role pattern. Prime roles now use the Atlas permissions view, and “Atlas Roles” became “All Roles”"],
                  ["Hard to see who has access to what", "An expandable card per business and platform, showing its roles and the people in each"],
                  ["Missed steps were a dead end", "A toast explains what's missing if someone taps a disabled button"],
                ]}
              />
            </Block>
            <Reveal className={`${WIDE} mt-8`}>
              <Screens
                cols={3}
                items={[
                  ["ops-add-users", "Add people and pick the business"],
                  ["ops-assign-roles", "Assign roles, with permissions shown"],
                  ["ops-review", "Review everything before sending"],
                ]}
              />
            </Reveal>

            {/* ================= 6 · RESULTS ================= */}
            <Phase n={6} id="results" title="Results" sub="Tracked over the three months after the self-serve launch, Sep–Nov 2024." />
            <Reveal className={`${COL} mt-10`}>
              <div className="border-y border-line py-8">
                <Metrics />
              </div>
            </Reveal>
            <Block title="Where the ten days came from">
              <div className="mt-6 overflow-hidden rounded-[10px] border border-line">
                <div className="grid grid-cols-[1.4fr_0.6fr_0.6fr] gap-3 bg-surface-2 px-5 py-3">
                  <Label>Stage</Label>
                  <Label>Before</Label>
                  <Label>After</Label>
                </div>
                {STAGES.map((s) => (
                  <div key={s.name} className="grid grid-cols-[1.4fr_0.6fr_0.6fr] gap-3 border-t border-line px-5 py-3 text-[14px] leading-[21px]">
                    <span className="text-text">
                      {s.name}
                      {s.by && <span className="ml-2 text-[12px] text-text-faint">{s.by}</span>}
                    </span>
                    <span className="text-text-muted">{s.beforeLabel ?? `${s.before} d`}</span>
                    <span className={s.after < s.before ? "font-semibold text-cta" : "text-text-muted"}>{s.afterLabel ?? `${s.after} d`}</span>
                  </div>
                ))}
                <div className="grid grid-cols-[1.4fr_0.6fr_0.6fr] gap-3 border-t border-line bg-surface-2 px-5 py-3 text-[14px] font-semibold leading-[21px]">
                  <span className="text-text">Deal close to go-live</span>
                  <span className="text-text">~22 d</span>
                  <span className="text-cta">~12 d</span>
                </div>
              </div>
              <P className="mt-6">
                The new system now runs onboarding for SMBs and enterprises across 10+ countries.
              </P>
            </Block>

            <Block tag="Learnings" id="learnings" title="What I'm taking forward">
              <ol className="mt-5 space-y-3">
                {[
                  ["Structured onboarding beats speed hacks.", "Clear inputs at deal close and guided steps cut the back-and-forth — better quality data and faster activation."],
                  ["Timely feedback reduces support load.", "Showing setup status and errors in the app cut the “what's next?” tickets."],
                  ["Progressive disclosure drives momentum.", "One step at a time made onboarding less overwhelming, and most merchants finished faster."],
                  ["People skip tours, but still need a next step.", "A checklist and a tip at the right moment did that better than any tour."],
                ].map(([t, d], i) => (
                  <li key={t} className="grid grid-cols-[2rem_1fr] gap-2">
                    <span className="text-[16px] font-semibold leading-[26px] text-cta">{i + 1}</span>
                    <span className="text-[16px] leading-[26px] text-text-muted">
                      <span className="text-text">{t}</span> {d}
                    </span>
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
