import DemoViews from "@/components/DemoViews";
import ProductDemo, { type Chapter, type Frame } from "@/components/ProductDemo";
import ProductExplainer, { type Step } from "@/components/ProductExplainer";

/* ------------------------------------------------------------------ *
 * Atlas Analytics, end to end — the hand-off screens played as a screen
 * recording (ProductDemo), or laid out with notes (ProductExplainer).
 * Screens are 1280 × 832 crops of the Figma frames, dates shown as 2024.
 * ------------------------------------------------------------------ */

const DIR = "/work/atlas-analytics/demo";
const ASPECT = "1280 / 832";

// One entry per screen, in flow order (01.webp … 13.webp). Boxes in % of the screen.
const FRAMES: Frame[] = [
  { dwell: 1300, hit: { x: 17.5, y: 16.1, w: 25.6, h: 10.6, kind: "card" } }, //  1 Analytics Home → Net Revenue
  { dwell: 1800, hit: { x: 27.2, y: 18.0, w: 9.6, h: 4.6, kind: "link" } }, //  2 Revenue → Revenue Breakdown tab
  { dwell: 1800, hit: { x: 4.3, y: 68.0, w: 4.8, h: 2.4, kind: "link" } }, //  3 Breakdown table → Operations
  { dwell: 2200 }, //  4 Operations: completion time by stage
  { dwell: 1400, hit: { x: 32.2, y: 65.6, w: 5.3, h: 2.1, kind: "card" } }, //  5 Availability heatmap → a cell
  { dwell: 2200, hit: { x: 4.3, y: 66.8, w: 4.2, h: 1.9, kind: "link" } }, //  6 Offline locations → Catalogue
  { dwell: 1300, hit: { x: 17.6, y: 35.9, w: 80.4, h: 7.2, kind: "card" } }, //  7 Item Performance → Pepperoni Pizza
  { dwell: 2000, hit: { x: 4.3, y: 79.8, w: 3.8, h: 1.8, kind: "link" } }, //  8 Item report → Compare
  { dwell: 1000, hit: { x: 33.1, y: 23.8, w: 29.7, h: 5.8, kind: "input" } }, //  9 Compare → Add 1st Location
  { dwell: 900, hit: { x: 33.6, y: 64.6, w: 28.2, h: 2.6, kind: "card" } }, // 10 → Koramangala
  { dwell: 900, hit: { x: 66.2, y: 39.5, w: 28.2, h: 2.6, kind: "card" } }, // 11 → Indiranagar
  { dwell: 2800 }, // 12 Two locations, better values in green
  { dwell: 3000 }, // 13 Location groups, overlap flagged
];

const CHAPTERS: Chapter[] = [
  { from: 0, label: "Find a report" },
  { from: 1, label: "Read revenue at a glance" },
  { from: 3, label: "Spot problems in operations" },
  { from: 6, label: "Drill into an item" },
  { from: 8, label: "Compare locations" },
  { from: 12, label: "Compare location groups" },
];

const STEPS: Step[] = [
  {
    title: "Find a report",
    screens: [
      {
        n: 1,
        alt: "Analytics Home listing every report by section",
        notes: [
          "Every report, grouped by section, with one line on what it answers.",
          "Search finds a metric by name, so nobody has to know where it lives.",
        ],
      },
    ],
  },
  {
    title: "Read revenue at a glance",
    screens: [
      {
        n: 2,
        alt: "Net Revenue report with headline numbers, trends and a line chart",
        notes: [
          "The same layout on every report: headline number and trend, tabs for related metrics, one chart.",
          "“Last 30D vs Prev 30D” is named in the picker, and the previous period is the dashed line.",
        ],
      },
      {
        n: 3,
        alt: "Revenue Breakdown table by platform with changes against the previous period",
        notes: ["Below the chart, a table for detail: every platform with its change against the previous period."],
      },
    ],
  },
  {
    title: "Spot problems in operations",
    screens: [
      {
        n: 4,
        alt: "Operations report with completion time split by stage",
        notes: ["Order time split by stage — acknowledging, preparing, dispatching, delivering — so the slow step is obvious."],
      },
      {
        n: 5,
        alt: "Restaurant availability heatmap by hour with a tooltip",
        notes: ["Availability by day and hour. Hover a cell for the offline %, click it to see why."],
      },
      {
        n: 6,
        alt: "Drawer listing which locations were offline and for how long",
        notes: ["The cell opens the locations behind it: offline minutes and availability for each."],
      },
    ],
  },
  {
    title: "Drill into an item",
    screens: [
      {
        n: 7,
        alt: "Item Performance table with revenue, units sold and offline time",
        notes: ["Every item with revenue, units sold and how long it was offline — sortable by any column."],
      },
      {
        n: 8,
        alt: "Report for a single item with tabs for units, add-ons and variants",
        notes: ["Each item gets its own report in the same layout: revenue trend, units, add-ons, variants, availability."],
      },
    ],
  },
  {
    title: "Compare",
    screens: [
      {
        n: 10,
        alt: "Compare Locations with the location dropdown open",
        notes: ["No form, no Generate button: pick a location and its column fills; the next slot opens on its own."],
      },
      {
        n: 12,
        alt: "Two locations compared side by side, better values shaded green",
        notes: ["Once there are two, the better value in each row is shaded green."],
      },
      {
        n: 13,
        alt: "Two location groups compared, with a banner about overlapping locations",
        notes: ["Location groups compare the same way. When groups share outlets, a banner says so."],
      },
    ],
  },
];

/** Just the played video, for the quick read. */
export function AnalyticsVideo() {
  return <ProductDemo frames={FRAMES} chapters={CHAPTERS} dir={DIR} aspect={ASPECT} />;
}

export default function AnalyticsDemo() {
  return (
    <DemoViews
      video={<ProductDemo frames={FRAMES} chapters={CHAPTERS} dir={DIR} aspect={ASPECT} />}
      explainer={<ProductExplainer steps={STEPS} dir={DIR} aspect={ASPECT} />}
    />
  );
}
