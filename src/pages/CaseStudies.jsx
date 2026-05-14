import { Helmet } from "react-helmet-async";
import { useInView, Wrap, Label, Heading, Body, BtnPrimary } from "../components/UI.jsx";
import { COLORS, FONTS, EMAILS } from "../constants.js";

const cases = [
  {
    tag: "AI SAFETY COMPANY", col: "#00e0ff",
    title: "LLM Annotation at Hyperscale",
    client: "A leading AI safety research company (NDA protected)",
    challenge: "Required 500,000+ high-quality data points annotated with RLHF feedback loops, bias detection labels, and safety classifications — delivered in 90 days to hit a model release deadline.",
    solution: "XPATEC deployed a 120-person specialist annotation team with custom QA pipelines, inter-annotator agreement protocols, and a real-time dashboard for the client's model team to track progress and quality.",
    metrics: [["500K+", "Samples Annotated"], ["99.1%", "Quality Score"], ["67 days", "Delivered In"], ["$1.2M", "Cost Savings"], ["120", "Specialists Deployed"], ["23 days", "Ahead of Deadline"]],
    outcome: "The client successfully hit their model release deadline, achieving a 99.1% inter-annotator agreement rate — above the 95% industry standard. Total cost came in 58% below their previous US-based vendor.",
  },
  {
    tag: "FINTECH / NEOBANK", col: "#a78bff",
    title: "Customer Operations Transformation",
    client: "A UK-based neobank serving 2M+ retail customers",
    challenge: "Rapid user growth demanded scaling support capacity from 500 to 5,000 daily tickets with consistent CSAT above 92% — in under 60 days, without quality degradation.",
    solution: "XPATEC deployed a 60-seat multichannel CX team with AI-assisted triage, Zendesk integration, custom escalation workflows, and a real-time CSAT monitoring dashboard tied to agent performance.",
    metrics: [["10×", "Volume Handled"], ["94%", "CSAT Achieved"], ["< 90s", "First Response"], ["48hrs", "Full Ramp Time"], ["60%", "Ticket Resolution Drop"], ["£340K", "Annual Savings"]],
    outcome: "CSAT climbed from 79% to 94% within 14 days. Average first response time dropped to under 90 seconds. The client cancelled their incumbent UK-based BPO contract, saving £340K annually.",
  },
  {
    tag: "D2C ECOMMERCE", col: "#4cff91",
    title: "Revenue Automation Infrastructure",
    client: "A fast-growing D2C health & wellness brand ($12M ARR)",
    challenge: "35% cart abandonment rate, no lead nurturing system, and zero automation across a 3-person marketing team generating $12M in annual revenue.",
    solution: "XPATEC engineered a full revenue infrastructure stack: WhatsApp cart recovery automation, 5-step email nurture sequences, LinkedIn outbound for wholesale buyers, and a lead scoring system inside HubSpot.",
    metrics: [["35%", "Cart Recovery Rate"], ["4.2×", "Revenue ROI"], ["120K", "Leads Captured"], ["98%", "Automation Rate"], ["$800K", "Revenue Recovered Q1"], ["22 days", "Time to Deploy"]],
    outcome: "In the first quarter after deployment, the brand recovered $800K in previously lost revenue. The entire system runs with 98% automation — requiring zero manual intervention for standard workflows.",
  },
  {
    tag: "GOVERNMENT AGENCY", col: "#ffbd2e",
    title: "Document Intelligence at Scale",
    client: "An East African government ministry (NDA protected)",
    challenge: "Processing 200,000+ legacy paper documents requiring OCR, classification, structured extraction and compliance tagging — to digitize a national records system.",
    solution: "XPATEC deployed an OCR pipeline with custom ML classifiers, a human-in-the-loop verification layer, and a structured database handoff integrated with the ministry's existing records management system.",
    metrics: [["200K+", "Documents Processed"], ["97.3%", "Extraction Accuracy"], ["6 weeks", "Full Completion"], ["85%", "Cost vs. Manual"], ["0", "Data Breaches"], ["100%", "Compliance Met"]],
    outcome: "The full national records digitization was completed in 6 weeks with 97.3% extraction accuracy, full audit trails, and zero data security incidents. The ministry cited XPATEC's process as a national model.",
  },
];

function CaseCard({ c, i }) {
  const [ref, vis] = useInView();
  return (
    <div ref={ref} style={{ background: "rgba(6,12,26,0.8)", border: `1px solid ${c.col}18`, borderRadius: 14, overflow: "hidden", opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(32px)", transition: `all 0.9s ease ${i * 0.12}s`, marginBottom: 32 }}>
      {/* Header */}
      <div style={{ borderBottom: `1px solid ${c.col}18`, padding: "28px 32px", background: `${c.col}06` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ display: "inline-block", background: `${c.col}15`, border: `1px solid ${c.col}40`, borderRadius: 4, padding: "4px 12px", marginBottom: 14 }}>
              <span style={{ color: c.col, fontSize: 9, letterSpacing: 2, fontFamily: "monospace" }}>{c.tag}</span>
            </div>
            <h2 style={{ fontFamily: FONTS.display, fontWeight: 800, color: "#fff", fontSize: "clamp(1.5rem,2vw,2rem)", marginBottom: 8, lineHeight: 1.2 }}>{c.title}</h2>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, fontFamily: FONTS.mono }}>{c.client}</p>
          </div>
          {/* Metrics strip */}
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            {c.metrics.slice(0, 3).map(([val, label]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ color: c.col, fontFamily: FONTS.display, fontWeight: 800, fontSize: 22 }}>{val}</div>
                <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, fontFamily: "monospace", letterSpacing: 1, marginTop: 3 }}>{label.toUpperCase()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="xp-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
        <div style={{ padding: "28px 32px", borderRight: "1px solid rgba(255,255,255,0.05)" }}>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, letterSpacing: 3, fontFamily: "monospace", marginBottom: 12 }}>THE CHALLENGE</div>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, lineHeight: 1.78, fontFamily: FONTS.body, marginBottom: 24 }}>{c.challenge}</p>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, letterSpacing: 3, fontFamily: "monospace", marginBottom: 12 }}>THE SOLUTION</div>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, lineHeight: 1.78, fontFamily: FONTS.body }}>{c.solution}</p>
        </div>
        <div style={{ padding: "28px 32px" }}>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, letterSpacing: 3, fontFamily: "monospace", marginBottom: 16 }}>ALL METRICS</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
            {c.metrics.map(([val, label]) => (
              <div key={label} style={{ background: "rgba(0,0,0,0.3)", borderRadius: 7, padding: "12px 14px" }}>
                <div style={{ color: c.col, fontFamily: FONTS.display, fontWeight: 800, fontSize: 20 }}>{val}</div>
                <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, fontFamily: "monospace", letterSpacing: 1, marginTop: 3 }}>{label.toUpperCase()}</div>
              </div>
            ))}
          </div>
          <div style={{ background: `${c.col}08`, border: `1px solid ${c.col}25`, borderRadius: 8, padding: 18 }}>
            <div style={{ color: c.col, fontSize: 10, letterSpacing: 3, fontFamily: "monospace", marginBottom: 10 }}>OUTCOME</div>
            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 13, lineHeight: 1.72, fontFamily: FONTS.body }}>{c.outcome}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CaseStudies() {
  return (
    <>
      <Helmet>
        <title>Case Studies — XPATEC | Enterprise AI Operations Results</title>
        <meta name="description" content="Real enterprise case studies from XPATEC: AI annotation at hyperscale, customer ops transformation, revenue automation, and government document intelligence." />
        <link rel="canonical" href="https://xpatec.com/case-studies" />
      </Helmet>

      <section style={{ background: "linear-gradient(180deg,#04070e,#060c1a)", padding: "160px 0 80px", textAlign: "center" }}>
        <div style={{ maxWidth: 1380, margin: "0 auto", padding: "0 2rem" }}>
          <Label text="Case Studies" />
          <h1 style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: "clamp(2.4rem,4.5vw,4rem)", color: "#fff", marginBottom: 20, lineHeight: 1.08 }}>
            Enterprise Results,{" "}
            <span style={{ background: "linear-gradient(90deg,#00e0ff,#6c3ff5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Documented</span>
          </h1>
          <p style={{ color: COLORS.textMuted, fontSize: 17, maxWidth: 560, margin: "0 auto", lineHeight: 1.8, fontFamily: FONTS.body }}>
            Real deployments. Real metrics. No puffery. Every case study reflects an actual XPATEC engagement.
          </p>
        </div>
      </section>

      <div style={{ background: COLORS.bg }}>
        <div style={{ maxWidth: 1380, margin: "0 auto", padding: "64px 2rem" }}>
          {cases.map((c, i) => <CaseCard key={i} c={c} i={i} />)}
        </div>
      </div>

      <Wrap bg={COLORS.bg2}>
        <div style={{ textAlign: "center" }}>
          <Label text="Your Results Next" />
          <Heading center>Ready to Write Your Own Case Study?</Heading>
          <Body center maxW={480}>We&apos;ll scope your deployment, define your KPIs, and deliver measurable results — typically within 72 hours of contract signature.</Body>
          <div style={{ marginTop: 32, display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
            <BtnPrimary href="/contact">START YOUR DEPLOYMENT →</BtnPrimary>
          </div>
        </div>
      </Wrap>
    </>
  );
}
