import Head from "next/head";
import { useRouter } from "next/router";

const BLINKIT_GREEN = "#54B226";
const DARK = "#1a1a1a";
const MUTED = "#52514e";
const FAINT = "#888780";
const BORDER = "#e5e5e3";
const SURFACE = "#f9f9f8";
const WHITE = "#ffffff";

const FAVICON = "data:image/png;base64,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";
 
const BlinkitWordmark = ({ height = 28 }) => (
  <svg
    viewBox="0 0 228 60"
    height={height}
    xmlns="http://www.w3.org/2000/svg"
    style={{ display: "block" }}
  >
    <path fill="#F8CB45" d="M28.7,14.4c3.9,0,7.3,1,10.3,2.9c3.1,1.9,5.5,4.6,7.2,8.1c1.7,3.3,2.5,7.3,2.5,11.8c0,4.4-0.8,8.3-2.5,11.8c-1.7,3.5-4,6.2-7.1,8.1c-3.1,2-6.6,3-10.4,3c-2.8,0-5.5-0.6-7.9-1.7c-2.5-1.2-4.6-2.8-6.4-4.9V59H0V0h14.4v20.9c1.8-2.1,3.9-3.7,6.4-4.8C23.2,14.9,25.9,14.4,28.7,14.4z M24.4,48.1c2,0,3.9-0.5,5.5-1.4c1.6-0.9,2.9-2.2,3.8-3.9c0.9-1.6,1.4-3.5,1.4-5.6c0-2.1-0.5-3.9-1.4-5.6c-0.9-1.7-2.2-3-3.8-3.9c-1.6-0.9-3.4-1.4-5.5-1.4c-1.9,0-3.6,0.5-5.2,1.4c-1.5,0.9-2.7,2.2-3.6,3.8c-0.9,1.7-1.3,3.6-1.3,5.7c0,2.1,0.4,4,1.3,5.7c0.9,1.6,2,2.9,3.6,3.9C20.7,47.6,22.4,48.1,24.4,48.1z"/>
    <path fill="#F8CB45" d="M50.7,59V0H65v59H50.7z"/>
    <path fill="#F8CB45" d="M69.1,59V15.4h14.3V59H69.1z"/>
    <path fill="#F8CB45" d="M114.5,14.4c3.1,0,5.8,0.7,8.3,2.1c2.5,1.4,4.4,3.4,5.8,5.9c1.3,2.6,2,5.5,2,8.8V59h-13.7V34.4c0-1.6-0.3-3-1-4.2c-0.6-1.3-1.5-2.2-2.6-2.9c-1.1-0.7-2.4-1-3.9-1c-1.4,0-2.7,0.3-3.9,1c-1.2,0.7-2.1,1.6-2.8,2.7c-0.7,1.1-1,2.4-1,3.9L101.6,59H87.3V15.4h14.3v5c1.3-1.9,3.2-3.3,5.4-4.4C109.3,14.9,111.8,14.4,114.5,14.4z"/>
    <path fill="#F8CB45" d="M162.1,34.4L178.4,59h-16.2l-9.5-15.4l-4.4,5.1V59h-14.4V0h14.4v32.6L162,15.4h16.2L162.1,34.4z"/>
    <path fill="#F8CB45" d="M69.1,0h14.3v11.2H69.1V0z"/>
    <path fill="#54B226" d="M180.6,58.8V15.2h14.3v43.6H180.6z"/>
    <path fill="#54B226" d="M225.1,46.5l2.9,9.2c-1.3,1.2-2.9,2.2-4.9,3c-2,0.8-3.9,1.2-5.7,1.2c-2.7,0-5.1-0.6-7.2-1.8c-2.1-1.2-3.8-2.9-5-5c-1.2-2.1-1.8-4.5-1.8-7.2V26.6h-5.7V15.2h5.7V0h13.7v15.2h9v11.4h-9v16.6c0,1.4,0.4,2.5,1.1,3.4c0.7,0.9,1.7,1.3,2.8,1.3c0.8,0,1.6-0.1,2.3-0.4C224.1,47.4,224.7,47,225.1,46.5z"/>
    <path fill="#54B226" d="M180.5,0h14.3v11.2h-14.3V0z"/>
  </svg>
);

function LegendItem({ color, label }) {
  return (
    <div style={styles.legendItem}>
      <div style={{ ...styles.dot, background: color }} />
      <span style={styles.legendText}>{label}</span>
    </div>
  );
}

function SectionLabel({ text }) {
  return <p style={styles.sectionLabel}>{text}</p>;
}

function NavBar() {
  const router = useRouter();
  const links = [
    { href: "/rice", label: "RICE Score" },
    { href: "/guesstimate", label: "Guesstimate" },
    { href: "/how-it-works", label: "How It Works" },
  ];
  return (
    <div style={{ display: "flex", gap: 4, marginBottom: "1.25rem", borderBottom: `1.5px solid ${BORDER}`, paddingBottom: 0 }}>
      {links.map(l => {
        const active = router.pathname === l.href;
        return (
          <a
            key={l.href}
            href={l.href}
            style={{
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: 13,
              fontWeight: active ? 700 : 500,
              color: active ? DARK : MUTED,
              padding: "8px 16px",
              borderBottom: active ? "2px solid #F8CB46" : "2px solid transparent",
              marginBottom: -1.5,
              textDecoration: "none",
              transition: "color 0.15s",
            }}
          >
            {l.label}
          </a>
        );
      })}
    </div>
  );
}

function DataRow({ label, value, source, valueColor, last }) {
  return (
    <div style={{ ...styles.dataRow, borderBottom: last ? "none" : `0.5px solid ${BORDER}` }}>
      <span style={styles.dataLabel}>{label}</span>
      <span style={{ ...styles.dataValue, color: valueColor }}>{value}</span>
      <span style={styles.dataSource}>{source}</span>
    </div>
  );
}

function ChainRow({ op, label, value, source, valueColor, last }) {
  return (
    <div style={{ ...styles.chainRow, borderBottom: last ? "none" : `0.5px solid ${BORDER}` }}>
      <span style={styles.chainOp}>{op}</span>
      <span style={styles.chainLabel}>{label}</span>
      <div style={styles.chainRight}>
        <div style={{ ...styles.chainValue, color: valueColor }}>{value}</div>
        <div style={styles.chainSource}>{source}</div>
      </div>
    </div>
  );
}

function OutputCard({ label, value, sub }) {
  return (
    <div style={styles.outputCard}>
      <p style={styles.outputLbl}>{label}</p>
      <p style={styles.outputNum}>{value}</p>
      <p style={styles.outputSub}>{sub}</p>
    </div>
  );
}

export default function Guesstimate() {
  return (
    <>
      <Head>
        <title>Guesstimate: Blinkit Smart Basket</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={FAVICON} />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div style={styles.page}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.brand}>
            <BlinkitWordmark height={30} />
            <span style={styles.brandDivider}>|</span>
            <span style={styles.brandName}>Smart Basket</span>
          </div>
          <NavBar />
          <h1 style={styles.h1}>Guesstimate: value of solving cross-category discovery</h1>
          <p style={styles.subtitle}>
            How much incremental GMV could the Smart Basket nudge unlock at scale?
          </p>
        </div>

        {/* Disclaimer */}
        <div style={styles.disclaimer}>
          <span style={styles.disclaimerIcon}>ℹ</span>
          <span style={styles.disclaimerText}>
            This is a guesstimate, not a forecast. Every input is color-coded by source type.
            All calculated figures flow directly from those inputs with no adjustments.
          </span>
        </div>

        {/* Legend */}
        <div style={styles.legend}>
          <LegendItem color="#0F6E56" label="Real public figure, cited source" />
          <LegendItem color="#534AB7" label="Derived from our survey / pipeline data" />
          <LegendItem color="#185FA5" label="Assumption (no real data yet)" />
          <LegendItem color={FAINT} label="Calculated from inputs above" />
        </div>

        {/* Section 1 */}
        <SectionLabel text="Real public inputs" />
        <div style={styles.card}>
          <DataRow label="Monthly transacting users (MTU)" value="2,72,00,000" source="Eternal Q4 FY26" valueColor="#0F6E56" />
          <DataRow label="Net average order value (AOV)" value="Rs 525" source="Eternal Q4 FY26" valueColor="#0F6E56" />
          <DataRow label="India quick commerce market share" value="45%" source="Public industry data, 2026" valueColor="#0F6E56" last />
        </div>

        {/* Section 2 */}
        <SectionLabel text="Project-derived inputs" />
        <div style={styles.card}>
          <DataRow label="Users matching Autopilot Reorderer pattern" value="70%" source="Round-number assumption; directionally supported by survey (55–69% across reorder-behavior questions, n=29)" valueColor="#534AB7" />
          <DataRow label="Nudge visibility rate at checkout" value="60%" source="Assumption, conservative" valueColor="#185FA5" />
          <DataRow label="Add-to-cart conversion rate on nudge" value="8%" source="Min target, Slide 3 hypothesis" valueColor="#185FA5" />
          <DataRow label="New-category item AOV, first try" value="Rs 150" source="Lower than full basket AOV" valueColor="#185FA5" last />
        </div>

        {/* Section 3 */}
        <SectionLabel text="Math chain" />
        <div style={styles.card}>
          <ChainRow op="" label="Total MTU" value="2,72,00,000" source="Public data" valueColor="#0F6E56" />
          <ChainRow op="×" label="Autopilot Reorderer share (70%)" value="1,90,40,000" source="Target segment" valueColor={DARK} />
          <ChainRow op="×" label="Nudge visibility rate (60%)" value="1,14,24,000" source="Users exposed" valueColor={DARK} />
          <ChainRow op="×" label="Add-to-cart conversion rate (8%)" value="9,13,920" source="Users who convert / month" valueColor={DARK} />
          <ChainRow op="×" label="New-category item AOV" value="Rs 150" source="Per order" valueColor="#185FA5" last />
        </div>

        {/* Output */}
        <div style={styles.outputWrap}>
          <p style={styles.outputTitle}>Output: incremental GMV from Smart Basket nudge</p>
          <div style={styles.outputGrid}>
            <OutputCard label="Monthly incremental GMV" value="Rs 13.71 Cr" sub="9,13,920 orders × Rs 150" />
            <OutputCard label="Annualized incremental GMV" value="Rs 164.51 Cr" sub="Monthly GMV × 12" />
          </div>
        </div>

        <p style={styles.footer}>
          Sources: Eternal Q4 FY26 shareholder letter (public reporting, July 2026) · Brineweb / Quash industry data (2026) · NextLeap graduation project survey, n=29 respondents
        </p>
      </div>
    </>
  );
}

const styles = {
  page: {
    maxWidth: 860,
    margin: "0 auto",
    padding: "2.5rem 1.5rem 4rem",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    background: SURFACE,
    minHeight: "100vh",
    color: DARK,
  },
  header: { marginBottom: "1.75rem" },
  brand: { display: "flex", alignItems: "center", gap: 10, marginBottom: "1rem" },
  brandDivider: { fontSize: 18, color: "#d3d1c7", fontWeight: 300 },
  brandName: { fontSize: 13, color: MUTED, fontWeight: 500 },
  h1: { fontSize: 22, fontWeight: 600, lineHeight: 1.3, marginBottom: 6, fontFamily: "'Inter', sans-serif" },
  subtitle: { fontSize: 14, color: MUTED, lineHeight: 1.6 },
  disclaimer: {
    display: "flex", alignItems: "flex-start", gap: 10,
    background: "#f1f0ed", border: `0.5px solid #d3d1c7`,
    borderRadius: 8, padding: "10px 14px", marginBottom: "1.5rem",
  },
  disclaimerIcon: { fontSize: 14, color: FAINT, flexShrink: 0, marginTop: 1 },
  disclaimerText: { fontSize: 12, color: FAINT, lineHeight: 1.6 },
  legend: { display: "flex", flexWrap: "wrap", gap: 16, marginBottom: "1.75rem" },
  legendItem: { display: "flex", alignItems: "center", gap: 6 },
  dot: { width: 8, height: 8, borderRadius: "50%", flexShrink: 0 },
  legendText: { fontSize: 12, color: MUTED },
  sectionLabel: {
    fontSize: 11, fontWeight: 600, letterSpacing: "0.08em",
    textTransform: "uppercase", color: FAINT, marginBottom: 10,
  },
  card: {
    background: WHITE, border: `0.5px solid ${BORDER}`,
    borderRadius: 12, overflow: "hidden", marginBottom: "1.5rem", padding: "0 16px",
  },
  dataRow: {
    display: "grid", gridTemplateColumns: "1fr 160px 160px",
    gap: 8, padding: "11px 0", alignItems: "center",
  },
  dataLabel: { fontSize: 13, color: MUTED, lineHeight: 1.5 },
  dataValue: { fontSize: 13, fontWeight: 600, textAlign: "right", fontVariantNumeric: "tabular-nums" },
  dataSource: { fontSize: 11, color: FAINT, textAlign: "right" },
  chainRow: { display: "flex", alignItems: "flex-start", gap: 10, padding: "11px 0" },
  chainOp: { fontSize: 13, color: FAINT, width: 16, flexShrink: 0, paddingTop: 1, textAlign: "center" },
  chainLabel: { flex: 1, fontSize: 13, color: MUTED, lineHeight: 1.5 },
  chainRight: { textAlign: "right", flexShrink: 0 },
  chainValue: { fontSize: 13, fontWeight: 600, fontVariantNumeric: "tabular-nums" },
  chainSource: { fontSize: 11, color: FAINT, marginTop: 2 },
  outputWrap: {
    background: "#f1f0ed", border: `0.5px solid #d3d1c7`,
    borderRadius: 12, padding: "1.25rem 1.5rem", marginBottom: "1.75rem",
  },
  outputTitle: { fontSize: 13, fontWeight: 500, color: MUTED, marginBottom: "1rem" },
  outputGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" },
  outputCard: {
    background: WHITE, border: `0.5px solid ${BORDER}`,
    borderRadius: 8, padding: "0.875rem 1rem",
  },
  outputLbl: { fontSize: 11, color: FAINT, marginBottom: 4 },
  outputNum: { fontSize: 26, fontWeight: 600, color: DARK, fontVariantNumeric: "tabular-nums", lineHeight: 1.2 },
  outputSub: { fontSize: 11, color: FAINT, marginTop: 4 },
  footer: { fontSize: 11, color: FAINT, lineHeight: 1.7 },
};
