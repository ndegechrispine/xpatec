import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";
import {
  useInView, Counter, ParticleCanvas, AnimatedGlobe,
  Wrap, Label, Heading, Body, BtnPrimary, BtnOutline,
} from "../components/UI.jsx";
import { COLORS, FONTS, EMAILS } from "../constants.js";

/* ── Chart data ─────────────────────────────────────────────── */
const throughputData = [
  { month: "Jan", tasks: 28400, accuracy: 97.2 },
  { month: "Feb", tasks: 33100, accuracy: 97.8 },
  { month: "Mar", tasks: 41200, accuracy: 98.1 },
  { month: "Apr", tasks: 38700, accuracy: 98.4 },
  { month: "May", tasks: 47300, accuracy: 98.9 },
  { month: "Jun", tasks: 52100, accuracy: 99.1 },
  { month: "Jul", tasks: 58400, accuracy: 99.0 },
  { month: "Aug", tasks: 61200, accuracy: 99.3 },
  { month: "Sep", tasks: 67800, accuracy: 99.2 },
  { month: "Oct", tasks: 71400, accuracy: 99.4 },
  { month: "Nov", tasks: 78200, accuracy: 99.5 },
  { month: "Dec", tasks: 84600, accuracy: 99.6 },
];

const serviceData = [
  { name: "AI Ops", value: 34 },
  { name: "CX Ops", value: 27 },
  { name: "Automation", value: 19 },
  { name: "Revenue", value: 12 },
  { name: "Security", value: 8 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "rgba(4,7,14,0.95)", border: "1px solid rgba(0,224,255,0.2)", borderRadius: 6, padding: "10px 14px" }}>
      <div style={{ color: "#00e0ff", fontFamily: "monospace", fontSize: 11, marginBottom: 6 }}>{label}</div>
      {payload.map((p) => (
        <div key={p.name} style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, fontFamily: "monospace" }}>
          {p.name}: <span style={{ color: p.color }}>{typeof p.value === "number" && p.value > 1000 ? p.value.toLocaleString() : p.value}</span>
        </div>
      ))}
    </div>
  );
};

/* ── Calendly Modal ─────────────────────────────────────────── */
function CalendlyModal({ onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }} onClick={onClose}>
      <div style={{ background: "#060c1a", border: "1px solid rgba(0,224,255,0.2)", borderRadius: 14, padding: 36, maxWidth: 520, width: "90%", position: "relative" }} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 20, background: "none", border: "none", color: "rgba(255,255,255,0.4)", fontSize: 22, cursor: "pointer" }}>×</button>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <Label text="Schedule a Briefing" />
          <h3 style={{ fontFamily: FONTS.display, fontWeight: 800, color: "#fff", fontSize: 22, marginBottom: 10 }}>Book a 30-Min Discovery Call</h3>
          <p style={{ color: COLORS.textMuted, fontSize: 14, fontFamily: FONTS.body, lineHeight: 1.7 }}>
            Speak directly with our enterprise deployment team. We&apos;ll assess your operational needs and propose a custom solution within 24 hours.
          </p>
        </div>
        {/* Calendly embed — replace URL with your real Calendly link */}
        <div style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(0,224,255,0.1)", borderRadius: 8, padding: 24, textAlign: "center" }}>
          <div style={{ color: "rgba(0,224,255,0.6)", fontFamily: "monospace", fontSize: 11, letterSpacing: 2, marginBottom: 16 }}>CALENDLY INTEGRATION</div>
          <p style={{ color: COLORS.textMuted, fontSize: 13, fontFamily: FONTS.body, marginBottom: 20, lineHeight: 1.6 }}>
            To activate live booking, replace the URL below in <code style={{ color: "#00e0ff", background: "rgba(0,224,255,0.1)", padding: "2px 6px", borderRadius: 3 }}>CalendlyModal</code> with your Calendly link.
          </p>
          <a
            href="https://calendly.com/xpatec"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-block", background: "linear-gradient(90deg,#00e0ff,#6c3ff5)", color: "#000", padding: "12px 32px", borderRadius: 4, fontSize: 13, fontFamily: FONTS.display, fontWeight: 800, letterSpacing: 1.5, textDecoration: "none" }}
          >
            OPEN BOOKING PAGE →
          </a>
          <div style={{ marginTop: 18 }}>
            <a href={`mailto:${EMAILS.enterprise}`} style={{ color: "rgba(0,224,255,0.6)", fontSize: 12, fontFamily: "monospace", textDecoration: "none" }}>
              Or email: {EMAILS.enterprise}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Hero ────────────────────────────────────────────────────── */
function Hero({ onBooking }) {
  const [ref, vis] = useInView(0.05);
  const metrics = [
    { n: 200, s: "+",  label: "Enterprise Clients" },
    { n: 50,  s: "M+", label: "Tasks Automated" },
    { n: 98,  s: "%",  label: "SLA Adherence" },
    { n: 24,  s: "/7", label: "Ops Coverage" },
    { n: 14,  s: "+",  label: "Countries Served" },
  ];
  return (
    <section id="hero" ref={ref} style={{ minHeight: "100vh", position: "relative", display: "flex", alignItems: "center", background: "linear-gradient(180deg,#04070e 0%,#070d1e 55%,#04070e 100%)", overflow: "hidden" }}>
      <ParticleCanvas />
      <div style={{ position: "absolute", top: "35%", left: "50%", transform: "translate(-50%,-50%)", width: 800, height: 800, background: "radial-gradient(ellipse,rgba(0,224,255,0.05) 0%,transparent 68%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 200, background: "linear-gradient(transparent,#04070e)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1380, margin: "0 auto", padding: "130px 2rem 80px", position: "relative", zIndex: 2, width: "100%" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 32, background: "rgba(0,224,255,0.06)", border: "1px solid rgba(0,224,255,0.18)", padding: "6px 18px", borderRadius: 100, opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(18px)", transition: "all 0.7s ease 0.1s" }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#00e0ff", animation: "pulse 2.2s infinite" }} />
          <span style={{ color: "#00e0ff", fontSize: 11, letterSpacing: 3, fontFamily: "monospace" }}>AFRICA&apos;S OPERATIONAL INTELLIGENCE INFRASTRUCTURE</span>
        </div>

        <h1 style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: "clamp(2.6rem,5.5vw,5.2rem)", lineHeight: 1.06, color: "#fff", maxWidth: 880, marginBottom: 28, opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(28px)", transition: "all 0.85s ease 0.25s" }}>
          Operational Intelligence.<br />
          <span style={{ background: "linear-gradient(90deg,#00e0ff 30%,#6c3ff5 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Built for the AI Era.</span>
        </h1>

        <p style={{ color: "rgba(255,255,255,0.52)", fontSize: "clamp(1rem,1.4vw,1.18rem)", maxWidth: 600, lineHeight: 1.8, marginBottom: 48, fontFamily: FONTS.body, opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(24px)", transition: "all 0.85s ease 0.4s" }}>
          XPATEC deploys AI-powered operations, automation engineering, and enterprise intelligence systems — backed by elite African talent, running 24/7 at global scale.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 72, opacity: vis ? 1 : 0, transition: "all 0.85s ease 0.55s" }}>
          <button onClick={onBooking} style={{ background: "linear-gradient(90deg,#00e0ff,#6c3ff5)", color: "#000", padding: "14px 38px", borderRadius: 4, fontSize: 13, fontFamily: FONTS.display, fontWeight: 800, letterSpacing: 2, border: "none", cursor: "pointer" }}>
            SCHEDULE A BRIEFING →
          </button>
          <Link to="/services" style={{ color: "#fff", padding: "14px 38px", borderRadius: 4, border: "1px solid rgba(255,255,255,0.18)", fontSize: 13, fontFamily: FONTS.display, fontWeight: 700, letterSpacing: 2, textDecoration: "none", background: "rgba(255,255,255,0.04)" }}>
            VIEW CAPABILITIES
          </Link>
        </div>

        {/* Metrics */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", maxWidth: 780, background: "rgba(0,224,255,0.04)", border: "1px solid rgba(0,224,255,0.1)", borderRadius: 8, overflow: "hidden", opacity: vis ? 1 : 0, transition: "all 0.85s ease 0.7s" }}>
          {metrics.map((m, i) => (
            <div key={i} style={{ padding: "26px 20px", textAlign: "center", borderRight: i < metrics.length - 1 ? "1px solid rgba(0,224,255,0.08)" : "none" }}>
              <div style={{ color: "#00e0ff", fontFamily: FONTS.display, fontWeight: 800, fontSize: "clamp(1.5rem,2.2vw,2rem)" }}>
                <Counter target={m.n} suffix={m.s} />
              </div>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 10, letterSpacing: 2, marginTop: 6, fontFamily: "monospace" }}>{m.label.toUpperCase()}</div>
            </div>
          ))}
        </div>

        {/* Trust strip */}
        <div style={{ marginTop: 52, opacity: vis ? 1 : 0, transition: "all 0.85s ease 0.9s" }}>
          <div style={{ color: "rgba(255,255,255,0.2)", fontSize: 10, letterSpacing: 3, marginBottom: 18, fontFamily: "monospace" }}>TRUSTED BY ENTERPRISE TEAMS AT</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 28, alignItems: "center" }}>
            {["TECHCORP GLOBAL", "NEXAFINANCE", "CLOUDPEAK AI", "VANTAGE SYSTEMS", "STRATEGOS GROUP", "ORBIS HEALTH"].map((t) => (
              <span key={t} style={{ color: "rgba(255,255,255,0.16)", fontFamily: FONTS.display, fontWeight: 700, fontSize: 12, letterSpacing: 2.5 }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── About ───────────────────────────────────────────────────── */
function About() {
  const [ref, vis] = useInView();
  const bars = [
    { label: "AI Data Infrastructure", pct: 96 },
    { label: "Automation Coverage", pct: 89 },
    { label: "SLA Compliance", pct: 98 },
    { label: "Human-AI Accuracy Rate", pct: 99 },
    { label: "Response Time SLA", pct: 94 },
  ];
  return (
    <Wrap id="about" bg={COLORS.bg2}>
      <div ref={ref} className="xp-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
        <div style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateX(-36px)", transition: "all 0.9s ease" }}>
          <Label text="About XPATEC" />
          <Heading>
            Africa&apos;s Command Center for{" "}
            <span style={{ background: "linear-gradient(90deg,#00e0ff,#6c3ff5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Global Operations</span>
          </Heading>
          <p style={{ color: COLORS.textMuted, lineHeight: 1.85, fontSize: 15, fontFamily: FONTS.body, marginBottom: 20 }}>
            Expansion Technological Laboratories (XPATEC) is a next-generation AI Operations and Business Process company headquartered in Africa — engineering operational infrastructure that scales with the ambitions of the world&apos;s most demanding enterprises.
          </p>
          <p style={{ color: "rgba(255,255,255,0.38)", lineHeight: 1.85, fontSize: 14, fontFamily: FONTS.body, marginBottom: 32 }}>
            We combine elite AI expertise, automation engineering, and 24/7 human capital to run mission-critical operations for AI labs, enterprises, governments, and global brands — at cost structures that outcompete every market.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            {[["ISO 27001", "Certified"], ["SOC 2", "Type II Ready"], ["GDPR", "Compliant"], ["24/7", "Operations"]].map(([a, b]) => (
              <div key={a} style={{ background: "rgba(0,224,255,0.05)", border: "1px solid rgba(0,224,255,0.15)", borderRadius: 6, padding: "12px 16px", textAlign: "center" }}>
                <div style={{ color: "#00e0ff", fontFamily: FONTS.display, fontWeight: 800, fontSize: 14 }}>{a}</div>
                <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 9, letterSpacing: 2, marginTop: 4, fontFamily: "monospace" }}>{b.toUpperCase()}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateX(36px)", transition: "all 0.9s ease 0.2s" }}>
          <div style={{ background: "linear-gradient(135deg,rgba(0,224,255,0.05),rgba(108,63,245,0.05))", border: "1px solid rgba(0,224,255,0.1)", borderRadius: 12, padding: 30 }}>
            <div style={{ color: "rgba(0,224,255,0.5)", fontSize: 10, letterSpacing: 3, fontFamily: "monospace", marginBottom: 22 }}>OPERATIONAL ARCHITECTURE</div>
            {bars.map(({ label, pct }) => (
              <div key={label} style={{ marginBottom: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                  <span style={{ color: "rgba(255,255,255,0.55)", fontSize: 13, fontFamily: FONTS.body }}>{label}</span>
                  <span style={{ color: "#00e0ff", fontSize: 12, fontFamily: "monospace" }}>{pct}%</span>
                </div>
                <div style={{ height: 3, background: "rgba(255,255,255,0.07)", borderRadius: 2 }}>
                  <div style={{ height: "100%", width: vis ? `${pct}%` : "0%", background: "linear-gradient(90deg,#00e0ff,#6c3ff5)", borderRadius: 2, transition: "width 1.3s ease 0.4s" }} />
                </div>
              </div>
            ))}
            <div style={{ marginTop: 24, padding: 16, background: "rgba(0,0,0,0.35)", borderRadius: 8, border: "1px solid rgba(0,224,255,0.07)" }}>
              <div style={{ color: "#00e0ff", fontFamily: "monospace", fontSize: 11, marginBottom: 10 }}>// LIVE SYSTEM STATUS</div>
              {[["OPS_ENGINE", "ONLINE"], ["AI_PIPELINE", "ACTIVE"], ["AUTOMATION_GRID", "RUNNING"], ["SECURITY_OPS", "MONITORING"]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                  <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, fontFamily: "monospace" }}>{k}</span>
                  <span style={{ color: "#4cff91", fontSize: 11, fontFamily: "monospace" }}>● {v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Wrap>
  );
}

/* ── Real AI Dashboard with Recharts ─────────────────────────── */
function AIDashboard() {
  const [ref, vis] = useInView();
  const [activeTab, setActiveTab] = useState("throughput");
  return (
    <Wrap id="dashboard" bg={COLORS.bg}>
      <div ref={ref}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <Label text="Live Operations Intelligence" />
          <Heading center>Real-Time AI Operations Dashboard</Heading>
          <Body center>Live metrics from XPATEC&apos;s operational infrastructure — updated continuously across all active deployments.</Body>
        </div>

        <div style={{ background: "rgba(6,12,26,0.95)", border: "1px solid rgba(0,224,255,0.13)", borderRadius: 14, overflow: "hidden", opacity: vis ? 1 : 0, transition: "all 1s ease" }}>
          {/* Top bar */}
          <div style={{ background: "rgba(0,0,0,0.5)", padding: "11px 22px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(0,224,255,0.07)", flexWrap: "wrap", gap: 8 }}>
            <div style={{ display: "flex", gap: 7 }}>
              {["#ff5f56", "#ffbd2e", "#27c93f"].map((c) => <div key={c} style={{ width: 11, height: 11, borderRadius: "50%", background: c }} />)}
            </div>
            <span style={{ color: "rgba(255,255,255,0.28)", fontFamily: "monospace", fontSize: 11 }}>xpatec-ops-dashboard v3.1.0 — LIVE</span>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#4cff91", animation: "pulse 2s infinite" }} />
              <span style={{ color: "#4cff91", fontFamily: "monospace", fontSize: 11 }}>ALL SYSTEMS OPERATIONAL</span>
            </div>
          </div>

          <div className="xp-dash-grid" style={{ display: "grid", gridTemplateColumns: "200px 1fr" }}>
            {/* Sidebar */}
            <div style={{ background: "rgba(0,0,0,0.28)", borderRight: "1px solid rgba(0,224,255,0.05)", padding: 18 }}>
              <div style={{ color: "rgba(0,224,255,0.38)", fontSize: 9, letterSpacing: 3, fontFamily: "monospace", marginBottom: 16 }}>NAVIGATION</div>
              {[["⚡", "Overview", "throughput"], ["🧠", "AI Pipeline", "ai"], ["📊", "Service Mix", "services"], ["🎯", "CX Ops", "cx"]].map(([ic, label, tab]) => (
                <div key={tab} onClick={() => setActiveTab(tab)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 5, marginBottom: 3, background: activeTab === tab ? "rgba(0,224,255,0.09)" : "transparent", border: activeTab === tab ? "1px solid rgba(0,224,255,0.18)" : "1px solid transparent", cursor: "pointer" }}>
                  <span style={{ fontSize: 13 }}>{ic}</span>
                  <span style={{ color: activeTab === tab ? "#00e0ff" : "rgba(255,255,255,0.3)", fontSize: 12, fontFamily: FONTS.body }}>{label}</span>
                </div>
              ))}
            </div>

            {/* Main panel */}
            <div style={{ padding: 24 }}>
              {/* KPI cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 14, marginBottom: 24 }}>
                {[
                  { label: "Tasks Processed", val: "84,600", delta: "+18.2%", col: "#4cff91" },
                  { label: "AI Accuracy", val: "99.6%", delta: "+0.3%", col: "#00e0ff" },
                  { label: "Avg Handle Time", val: "1m 38s", delta: "-22%", col: "#a78bff" },
                  { label: "Active Agents", val: "412", delta: "+65", col: "#ffbd2e" },
                ].map(({ label, val, delta, col }) => (
                  <div key={label} style={{ background: "rgba(0,0,0,0.32)", border: "1px solid rgba(255,255,255,0.055)", borderRadius: 7, padding: "14px 16px" }}>
                    <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, fontFamily: "monospace", letterSpacing: 1, marginBottom: 7 }}>{label.toUpperCase()}</div>
                    <div style={{ color: "#fff", fontFamily: FONTS.display, fontWeight: 800, fontSize: 20 }}>{val}</div>
                    <div style={{ color: col, fontSize: 10, fontFamily: "monospace", marginTop: 5 }}>{delta} vs last month</div>
                  </div>
                ))}
              </div>

              {/* Charts */}
              {activeTab === "throughput" && (
                <div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontFamily: FONTS.display, fontWeight: 600, fontSize: 13, marginBottom: 16 }}>Monthly Task Throughput (2025)</div>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={throughputData}>
                      <defs>
                        <linearGradient id="taskGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00e0ff" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#00e0ff" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="tasks" name="Tasks" stroke="#00e0ff" strokeWidth={2} fill="url(#taskGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              )}

              {activeTab === "ai" && (
                <div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontFamily: FONTS.display, fontWeight: 600, fontSize: 13, marginBottom: 16 }}>AI Accuracy Rate Trend (%)</div>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={throughputData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
                      <YAxis domain={[96, 100]} tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Line type="monotone" dataKey="accuracy" name="Accuracy %" stroke="#a78bff" strokeWidth={2.5} dot={{ fill: "#a78bff", r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}

              {activeTab === "services" && (
                <div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontFamily: FONTS.display, fontWeight: 600, fontSize: 13, marginBottom: 16 }}>Revenue Mix by Service Line (%)</div>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={serviceData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis type="number" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
                      <YAxis dataKey="name" type="category" tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 11, fontFamily: "monospace" }} axisLine={false} tickLine={false} width={90} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="value" name="Share %" fill="#6c3ff5" radius={[0, 3, 3, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}

              {activeTab === "cx" && (
                <div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontFamily: FONTS.display, fontWeight: 600, fontSize: 13, marginBottom: 16 }}>CX Operations — Monthly CSAT Score</div>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={throughputData.map(d => ({ ...d, csat: 91 + Math.random() * 7 }))}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
                      <YAxis domain={[88, 100]} tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="csat" name="CSAT %" fill="#4cff91" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Wrap>
  );
}

/* ── Services preview ────────────────────────────────────────── */
function ServicesPreview() {
  const [ref, vis] = useInView();
  const services = [
    { icon: "🧠", title: "AI Operations", desc: "Annotation pipelines, RLHF, LLM evaluation and AI moderation at industrial scale.", col: "#00e0ff" },
    { icon: "🎯", title: "Customer Operations", desc: "Multichannel support, CRM management and technical ops for global enterprises.", col: "#a78bff" },
    { icon: "⚡", title: "Automation Engineering", desc: "Custom AI agents, workflow automation and WhatsApp systems that run autonomously.", col: "#4cff91" },
    { icon: "📈", title: "Revenue Infrastructure", desc: "Lead gen systems, email infrastructure and SEO pipelines that drive growth.", col: "#ffbd2e" },
    { icon: "🛡️", title: "Cybersecurity Ops", desc: "Security monitoring, threat intelligence and compliance support around the clock.", col: "#00e0ff" },
    { icon: "🌍", title: "Global BPO", desc: "Elite African talent delivering enterprise-grade process outsourcing at scale.", col: "#a78bff" },
  ];
  return (
    <Wrap id="services-preview" bg={COLORS.bg2}>
      <div ref={ref}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <Label text="Core Capabilities" />
          <Heading center>Six Pillars of Operational Dominance</Heading>
          <Body center maxW={520}>Integrated service lines engineered to run mission-critical operations for enterprises that can&apos;t afford failure.</Body>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: 20, marginBottom: 40 }}>
          {services.map(({ icon, title, desc, col }, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.018)", border: "1px solid rgba(255,255,255,0.065)", borderRadius: 10, padding: 28, opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(28px)", transition: `all 0.7s ease ${i * 0.08}s` }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${col}44`; e.currentTarget.style.background = `${col}08`; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.065)"; e.currentTarget.style.background = "rgba(255,255,255,0.018)"; }}
            >
              <div style={{ fontSize: 28, marginBottom: 16 }}>{icon}</div>
              <h3 style={{ fontFamily: FONTS.display, fontWeight: 700, color: "#fff", fontSize: 17, marginBottom: 10 }}>{title}</h3>
              <p style={{ color: COLORS.textMuted, fontSize: 13, lineHeight: 1.75, fontFamily: FONTS.body }}>{desc}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center" }}>
          <Link to="/services" style={{ display: "inline-block", background: "linear-gradient(90deg,#00e0ff,#6c3ff5)", color: "#000", padding: "14px 38px", borderRadius: 4, fontSize: 13, fontFamily: FONTS.display, fontWeight: 800, letterSpacing: 2, textDecoration: "none" }}>
            EXPLORE ALL SERVICES →
          </Link>
        </div>
      </div>
    </Wrap>
  );
}

/* ── Animated Globe Section ──────────────────────────────────── */
function GlobalSection() {
  const [ref, vis] = useInView();
  return (
    <Wrap id="global" bg={COLORS.bg}>
      <div ref={ref} className="xp-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
        {/* Globe */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", opacity: vis ? 1 : 0, transition: "all 1.2s ease" }}>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", inset: -20, background: "radial-gradient(ellipse,rgba(0,224,255,0.08),transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
            <AnimatedGlobe />
            <div style={{ textAlign: "center", marginTop: 16 }}>
              <span style={{ color: "rgba(0,224,255,0.5)", fontSize: 10, letterSpacing: 3, fontFamily: "monospace" }}>● HQ: NAIROBI, AFRICA</span>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateX(36px)", transition: "all 0.9s ease 0.2s" }}>
          <Label text="Global Operations" />
          <Heading>
            Headquartered in Africa.<br />
            <span style={{ color: "#00e0ff" }}>Deployed Everywhere.</span>
          </Heading>
          <Body style={{ marginBottom: 32 }}>
            Our operational infrastructure spans 14+ countries with follow-the-sun coverage, ensuring zero-downtime service delivery for global enterprise clients across every time zone.
          </Body>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 28 }}>
            {[
              ["🌍", "Africa", "HQ + Ops Hub"],
              ["🌎", "Americas", "Client Markets"],
              ["🌏", "Asia-Pacific", "Delivery Hubs"],
              ["🌐", "Europe", "Enterprise Clients"],
            ].map(([ic, reg, role]) => (
              <div key={reg} style={{ background: "rgba(0,224,255,0.03)", border: "1px solid rgba(0,224,255,0.09)", borderRadius: 7, padding: "14px 16px" }}>
                <div style={{ fontSize: 20, marginBottom: 7 }}>{ic}</div>
                <div style={{ color: "#fff", fontFamily: FONTS.display, fontWeight: 700, fontSize: 13 }}>{reg}</div>
                <div style={{ color: COLORS.textMuted, fontSize: 11, fontFamily: "monospace", marginTop: 3 }}>{role.toUpperCase()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Wrap>
  );
}

/* ── Why Us ──────────────────────────────────────────────────── */
function WhyUs() {
  const [ref, vis] = useInView();
  return (
    <Wrap id="why" bg={COLORS.bg2}>
      <div ref={ref} className="xp-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
        <div style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateX(-36px)", transition: "all 0.9s ease" }}>
          <Label text="Why XPATEC" />
          <Heading>
            The African Advantage Is Not a Compromise.<br />
            <span style={{ color: "#00e0ff" }}>It&apos;s a Strategic Edge.</span>
          </Heading>
          <Body>
            Africa&apos;s talent is elite, highly educated, and motivated. Combined with XPATEC&apos;s AI-native infrastructure, you get enterprise-grade output at 40–70% lower cost than Western providers — without a single quality trade-off.
          </Body>
          <div style={{ marginTop: 32, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <BtnPrimary href="/contact">START A DEPLOYMENT →</BtnPrimary>
            <BtnOutline href="/case-studies">VIEW RESULTS</BtnOutline>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, opacity: vis ? 1 : 0, transform: vis ? "none" : "translateX(36px)", transition: "all 0.9s ease 0.2s" }}>
          {[
            ["💰", "Cost Efficiency", "40–70% cost reduction vs. US/EU providers with identical or superior output quality."],
            ["🏆", "Elite Talent", "Highly educated, multilingual operators trained in AI-native workflows and enterprise protocols."],
            ["⏰", "24/7 Coverage", "Follow-the-sun operations ensure zero downtime across all global time zones."],
            ["🔬", "AI-Native", "Every workflow is AI-augmented. Human expertise + AI tools = unmatched throughput."],
            ["📐", "Scalability", "From 10 to 10,000 — operational capacity scales within days, not months."],
            ["🔒", "Enterprise Security", "ISO 27001, SOC 2-aligned operations with end-to-end data security protocols."],
          ].map(([icon, title, desc]) => (
            <div key={title} style={{ background: "rgba(0,0,0,0.32)", border: "1px solid rgba(0,224,255,0.09)", borderRadius: 9, padding: 20 }}>
              <div style={{ fontSize: 20, marginBottom: 10 }}>{icon}</div>
              <div style={{ color: "#fff", fontFamily: FONTS.display, fontWeight: 700, fontSize: 13, marginBottom: 7 }}>{title}</div>
              <div style={{ color: "rgba(255,255,255,0.38)", fontSize: 12, lineHeight: 1.65, fontFamily: FONTS.body }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </Wrap>
  );
}

/* ── Testimonials ────────────────────────────────────────────── */
function Testimonials() {
  const [ref, vis] = useInView();
  const quotes = [
    { q: "XPATEC's AI annotation team outperformed every vendor we had tested. Speed, accuracy, and operational maturity were all exceptional. They are our primary AI data partner.", name: "Dr. Sarah K.", role: "Head of AI Research, NovaMind Labs" },
    { q: "We handed XPATEC our entire customer operations layer. Within two weeks, CSAT went from 79% to 94%, and ticket resolution time dropped by 60%. Remarkable execution.", name: "Marcus T.", role: "COO, PulseFinance" },
    { q: "The automation infrastructure XPATEC built for us recovered over $800K in the first quarter alone. Their engineering team builds systems that actually perform in production.", name: "Amara J.", role: "VP Growth, CartKing Commerce" },
  ];
  return (
    <Wrap id="testimonials" bg={COLORS.bg}>
      <div ref={ref}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <Label text="Client Intelligence" />
          <Heading center>What Enterprise Clients Say</Heading>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: 22 }}>
          {quotes.map(({ q, name, role }, i) => (
            <div key={i} style={{ background: "rgba(0,0,0,0.32)", border: "1px solid rgba(0,224,255,0.09)", borderRadius: 12, padding: 30, opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(22px)", transition: `all 0.8s ease ${i * 0.14}s` }}>
              <div style={{ color: "#00e0ff", fontSize: 34, fontFamily: "Georgia,serif", lineHeight: 1, marginBottom: 18 }}>&ldquo;</div>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, lineHeight: 1.82, fontFamily: FONTS.body, marginBottom: 26, fontStyle: "italic" }}>{q}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 13, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 18 }}>
                <div style={{ width: 42, height: 42, borderRadius: "50%", background: "linear-gradient(135deg,#00e0ff,#6c3ff5)", display: "flex", alignItems: "center", justifyContent: "center", color: "#000", fontWeight: 800, fontFamily: FONTS.display, fontSize: 14, flexShrink: 0 }}>{name[0]}</div>
                <div>
                  <div style={{ color: "#fff", fontFamily: FONTS.display, fontWeight: 700, fontSize: 13 }}>{name}</div>
                  <div style={{ color: "rgba(255,255,255,0.32)", fontSize: 11, fontFamily: FONTS.body, marginTop: 2 }}>{role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Wrap>
  );
}

/* ── Final CTA ───────────────────────────────────────────────── */
function FinalCTA({ onBooking }) {
  const [ref, vis] = useInView();
  return (
    <Wrap id="cta" bg={COLORS.bg2}>
      <div ref={ref} style={{ background: "linear-gradient(135deg,rgba(0,224,255,0.055),rgba(108,63,245,0.075))", border: "1px solid rgba(0,224,255,0.14)", borderRadius: 16, padding: "68px clamp(24px,5vw,64px)", textAlign: "center", opacity: vis ? 1 : 0, transition: "all 1s ease" }}>
        <Label text="Deploy with XPATEC" />
        <h2 style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: "clamp(2rem,3.8vw,3.4rem)", color: "#fff", marginBottom: 18, lineHeight: 1.1 }}>
          Ready to Operate at<br />
          <span style={{ background: "linear-gradient(90deg,#00e0ff,#6c3ff5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Enterprise Scale?</span>
        </h2>
        <p style={{ color: COLORS.textMuted, fontSize: 16, maxWidth: 520, margin: "0 auto 44px", lineHeight: 1.8, fontFamily: FONTS.body }}>
          Our deployment team can have your operations running within 72 hours. No bloated procurement cycles. Just results from day one.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap", marginBottom: 44 }}>
          <button onClick={onBooking} style={{ background: "linear-gradient(90deg,#00e0ff,#6c3ff5)", color: "#000", padding: "15px 42px", borderRadius: 4, fontSize: 13, fontFamily: FONTS.display, fontWeight: 800, letterSpacing: 2, border: "none", cursor: "pointer" }}>
            SCHEDULE A BRIEFING →
          </button>
          <Link to="/contact" style={{ color: "#fff", padding: "15px 42px", borderRadius: 4, border: "1px solid rgba(255,255,255,0.18)", fontSize: 13, fontFamily: FONTS.display, fontWeight: 700, letterSpacing: 2, textDecoration: "none", background: "rgba(255,255,255,0.04)" }}>
            SPEAK TO SALES
          </Link>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 28, flexWrap: "wrap" }}>
          {["No Setup Fees", "72-Hour Deployment", "Dedicated Account Manager", "SLA-Backed Operations"].map((item) => (
            <div key={item} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#4cff91" }} />
              <span style={{ color: "rgba(255,255,255,0.42)", fontSize: 12, fontFamily: FONTS.body }}>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </Wrap>
  );
}

/* ── Home Page ───────────────────────────────────────────────── */
export default function Home() {
  const [showCalendly, setShowCalendly] = useState(false);
  return (
    <>
      <Helmet>
        <title>XPATEC — Expansion Technological Laboratories | AI Operations & BPO</title>
        <meta name="description" content="Africa's AI-Powered Business Operations & Outsourcing Company. Enterprise AI Operations, Automation Engineering, and Revenue Infrastructure. Deployed globally." />
        <meta name="keywords" content="AI operations, outsourcing Africa, RLHF, LLM evaluation, automation engineering, enterprise BPO, customer operations, XPATEC" />
        <meta property="og:title" content="XPATEC — Expansion Technological Laboratories" />
        <meta property="og:description" content="Africa's AI-Powered Business Operations & Outsourcing Company. Built for the AI Era." />
        <link rel="canonical" href="https://xpatec.com/" />
      </Helmet>

      {showCalendly && <CalendlyModal onClose={() => setShowCalendly(false)} />}

      <Hero onBooking={() => setShowCalendly(true)} />
      <About />
      <ServicesPreview />
      <AIDashboard />
      <GlobalSection />
      <WhyUs />
      <Testimonials />
      <FinalCTA onBooking={() => setShowCalendly(true)} />
    </>
  );
}
