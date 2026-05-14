import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useInView, Wrap, Label, Heading, Body, BtnPrimary } from "../components/UI.jsx";
import { COLORS, FONTS, EMAILS } from "../constants.js";

const allServices = [
  {
    id: "ai-ops",
    icon: "🧠",
    col: "#00e0ff",
    title: "AI Operations",
    tagline: "End-to-end AI data infrastructure at industrial scale",
    desc: "XPATEC operates the full AI development pipeline — from raw data ingestion to deployed, continuously monitored models. Our AI Ops division serves the world's leading AI labs, research institutions, and enterprise AI teams.",
    items: [
      { name: "AI Data Annotation", detail: "High-quality labeling for text, image, video, audio and multimodal datasets." },
      { name: "RLHF Pipelines", detail: "Human feedback collection and reinforcement learning pipelines for LLM alignment." },
      { name: "LLM Evaluation", detail: "Systematic benchmarking, red-teaming, and capability testing for production models." },
      { name: "AI Moderation", detail: "Real-time content moderation combining AI classifiers with expert human review." },
      { name: "Voice AI Training", detail: "Multilingual voice datasets, transcription and model fine-tuning in 30+ languages." },
      { name: "OCR & Document Intelligence", detail: "Structured extraction, classification and compliance-ready document processing." },
    ],
    caseMetric: ["500K+", "samples annotated at 99.1% quality in 67 days"],
    email: EMAILS.labs,
  },
  {
    id: "customer-ops",
    icon: "🎯",
    col: "#a78bff",
    title: "Customer Operations",
    tagline: "Multichannel support infrastructure that drives retention",
    desc: "Enterprise-grade customer operations designed for global scale. We manage the full customer lifecycle — from first contact through resolution — with AI-augmented agents operating 24/7.",
    items: [
      { name: "Multichannel Support", detail: "Email, chat, phone, social and WhatsApp support with unified CX management." },
      { name: "Technical Support Tiers", detail: "L1, L2 and L3 technical support for SaaS, fintech and healthcare platforms." },
      { name: "CRM Management", detail: "Full CRM administration, pipeline hygiene and data integrity management." },
      { name: "Appointment Setting", detail: "Outbound and inbound appointment setting for sales and healthcare teams." },
      { name: "Sales Support Operations", detail: "Pre-sales qualification, proposal support and post-sale onboarding." },
    ],
    caseMetric: ["94%", "CSAT achieved at 10× volume within 48 hours of ramp"],
    email: EMAILS.operations,
  },
  {
    id: "automation",
    icon: "⚡",
    col: "#4cff91",
    title: "Automation Engineering",
    tagline: "AI agents and workflow systems that run autonomously",
    desc: "We build custom automation infrastructure that eliminates manual processes and creates self-running operational loops. Every system is built for production — not demos.",
    items: [
      { name: "AI Agent Development", detail: "Custom autonomous agents for customer service, sales, ops and research workflows." },
      { name: "Workflow Automation", detail: "End-to-end process automation with conditional logic, error handling and monitoring." },
      { name: "CRM Automation", detail: "Intelligent lead scoring, automated routing, follow-up sequences and reporting." },
      { name: "WhatsApp Automation", detail: "Conversational AI bots for customer support, sales funnels and notifications." },
      { name: "Dashboard Systems", detail: "Custom ops dashboards with real-time KPIs, alerts and data visualization." },
    ],
    caseMetric: ["98%", "automation rate with $800K revenue recovered in Q1"],
    email: EMAILS.operations,
  },
  {
    id: "revenue",
    icon: "📈",
    col: "#ffbd2e",
    title: "Revenue Infrastructure",
    tagline: "Growth engineering from lead generation to closed deals",
    desc: "We build and operate the systems that generate, qualify, nurture and close enterprise pipeline. From outbound infrastructure to inbound SEO engines — we engineer revenue.",
    items: [
      { name: "Lead Generation Systems", detail: "Multi-channel lead generation with ICP targeting, enrichment and delivery." },
      { name: "LinkedIn Outreach", detail: "Managed LinkedIn campaigns with personalized sequences and inbox management." },
      { name: "Email Infrastructure", detail: "Cold email setup, deliverability management, sequences and performance analytics." },
      { name: "Funnel Systems", detail: "Full-funnel architecture from top-of-funnel content to conversion optimization." },
      { name: "SEO Infrastructure", detail: "Technical SEO, content operations and link-building systems for organic growth." },
    ],
    caseMetric: ["4.2×", "revenue ROI and 120K leads captured in 90 days"],
    email: EMAILS.enterprise,
  },
  {
    id: "security",
    icon: "🛡️",
    col: "#00e0ff",
    title: "Cybersecurity Operations",
    tagline: "24/7 security monitoring and compliance support",
    desc: "XPATEC provides security operations support that protects enterprise environments. Our security analysts work alongside your internal team to extend coverage, accelerate response and maintain compliance.",
    items: [
      { name: "Security Monitoring", detail: "24/7 SOC support, log analysis and alert triage for enterprise environments." },
      { name: "Threat Intelligence", detail: "Ongoing threat intelligence gathering, analysis and advisory support." },
      { name: "Compliance Support", detail: "ISO 27001, SOC 2, GDPR and HIPAA compliance documentation and operations." },
      { name: "Cloud Security Ops", detail: "AWS, GCP and Azure security monitoring, misconfiguration detection and remediation." },
      { name: "Incident Response Support", detail: "First-response support, containment assistance and post-incident reporting." },
    ],
    caseMetric: ["100%", "uptime on security monitoring SLA across all deployments"],
    email: EMAILS.security,
  },
  {
    id: "bpo",
    icon: "🌍",
    col: "#a78bff",
    title: "Global BPO",
    tagline: "Elite African talent delivering enterprise-grade output",
    desc: "Our BPO division delivers precision business process outsourcing powered by Africa's most capable talent — with AI-augmented workflows that produce consistent, scalable, enterprise-quality results.",
    items: [
      { name: "Back-Office Operations", detail: "Data entry, processing, reconciliation and administrative operations at scale." },
      { name: "Data Processing", detail: "Large-scale structured and unstructured data processing with QA pipelines." },
      { name: "Research & Analysis", detail: "Market research, competitive analysis, due diligence and data synthesis." },
      { name: "Document Management", detail: "Document review, classification, extraction and compliance management." },
      { name: "Quality Assurance", detail: "QA operations for software, content, data and customer-facing deliverables." },
    ],
    caseMetric: ["40-70%", "cost reduction vs. Western providers, zero quality loss"],
    email: EMAILS.enterprise,
  },
];

function ServiceBlock({ service, index }) {
  const [ref, vis] = useInView();
  const isEven = index % 2 === 0;
  return (
    <div ref={ref} id={service.id} style={{ padding: "72px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", opacity: vis ? 1 : 0, transition: "all 0.9s ease" }}>
      <div className="xp-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>
        {/* Left — always service info on mobile, alternates on desktop */}
        <div style={{ order: isEven ? 0 : 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 20, background: `${service.col}10`, border: `1px solid ${service.col}30`, padding: "6px 16px", borderRadius: 100 }}>
            <span style={{ fontSize: 16 }}>{service.icon}</span>
            <span style={{ color: service.col, fontSize: 10, letterSpacing: 3, fontFamily: "monospace" }}>{service.title.toUpperCase()}</span>
          </div>
          <h2 style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: "clamp(1.7rem,2.4vw,2.4rem)", color: "#fff", marginBottom: 12, lineHeight: 1.15 }}>{service.title}</h2>
          <p style={{ color: service.col, fontFamily: FONTS.mono, fontSize: 13, marginBottom: 18, letterSpacing: 0.5 }}>{service.tagline}</p>
          <p style={{ color: COLORS.textMuted, fontSize: 15, lineHeight: 1.82, fontFamily: FONTS.body, marginBottom: 28 }}>{service.desc}</p>

          {/* Case metric */}
          <div style={{ background: `${service.col}08`, border: `1px solid ${service.col}25`, borderRadius: 8, padding: "18px 22px", marginBottom: 28, display: "flex", gap: 16, alignItems: "center" }}>
            <div style={{ color: service.col, fontFamily: FONTS.display, fontWeight: 800, fontSize: 28, flexShrink: 0 }}>{service.caseMetric[0]}</div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, fontFamily: FONTS.body, lineHeight: 1.5 }}>{service.caseMetric[1]}</div>
          </div>

          <a href={`mailto:${service.email}`} style={{ display: "inline-block", background: "linear-gradient(90deg,#00e0ff,#6c3ff5)", color: "#000", padding: "12px 28px", borderRadius: 4, fontSize: 12, fontFamily: FONTS.display, fontWeight: 800, letterSpacing: 2, textDecoration: "none" }}>
            ENQUIRE ABOUT THIS SERVICE →
          </a>
        </div>

        {/* Right — capability cards */}
        <div style={{ order: isEven ? 1 : 0 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {service.items.map(({ name, detail }, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.018)", border: "1px solid rgba(255,255,255,0.065)", borderRadius: 8, padding: "16px 20px", transition: "all 0.25s" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${service.col}44`; e.currentTarget.style.background = `${service.col}06`; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.065)"; e.currentTarget.style.background = "rgba(255,255,255,0.018)"; }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: service.col, marginTop: 6, flexShrink: 0 }} />
                  <div>
                    <div style={{ color: "#fff", fontFamily: FONTS.display, fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{name}</div>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, fontFamily: FONTS.body, lineHeight: 1.6 }}>{detail}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Services — XPATEC | AI Operations, Automation & Enterprise BPO</title>
        <meta name="description" content="XPATEC offers AI Operations, Customer Ops, Automation Engineering, Revenue Infrastructure, Cybersecurity and Global BPO for enterprise clients worldwide." />
        <link rel="canonical" href="https://xpatec.com/services" />
      </Helmet>

      {/* Page hero */}
      <section style={{ background: "linear-gradient(180deg,#04070e,#060c1a)", padding: "160px 0 80px", textAlign: "center" }}>
        <div style={{ maxWidth: 1380, margin: "0 auto", padding: "0 2rem" }}>
          <Label text="All Services" />
          <h1 style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: "clamp(2.4rem,4.5vw,4rem)", color: "#fff", marginBottom: 20, lineHeight: 1.08 }}>
            Six Pillars of{" "}
            <span style={{ background: "linear-gradient(90deg,#00e0ff,#6c3ff5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Operational Dominance
            </span>
          </h1>
          <p style={{ color: COLORS.textMuted, fontSize: 17, maxWidth: 580, margin: "0 auto", lineHeight: 1.8, fontFamily: FONTS.body }}>
            Every service line is mission-critical infrastructure — built to run at enterprise scale with AI-native precision.
          </p>
          {/* Quick-jump pills */}
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 12, marginTop: 40 }}>
            {allServices.map((s) => (
              <a key={s.id} href={`#${s.id}`} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 100, padding: "7px 18px", color: "rgba(255,255,255,0.55)", fontSize: 12, fontFamily: FONTS.display, fontWeight: 600, letterSpacing: 1.5, textDecoration: "none", transition: "all 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(0,224,255,0.4)"; e.currentTarget.style.color = "#00e0ff"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(255,255,255,0.55)"; }}
              >
                {s.icon} {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Service blocks */}
      <div style={{ background: COLORS.bg }}>
        <div style={{ maxWidth: 1380, margin: "0 auto", padding: "0 2rem" }}>
          {allServices.map((service, i) => (
            <ServiceBlock key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>

      {/* CTA */}
      <Wrap bg={COLORS.bg2}>
        <div style={{ textAlign: "center" }}>
          <Label text="Get Started" />
          <Heading center>Ready to Deploy?</Heading>
          <Body center maxW={480}>Tell us your operational challenge and we&apos;ll respond with a custom deployment plan within 24 hours.</Body>
          <div style={{ marginTop: 32, display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
            <BtnPrimary href="/contact">REQUEST A PROPOSAL →</BtnPrimary>
            <a href={`mailto:${EMAILS.enterprise}`} style={{ color: "#00e0ff", padding: "14px 0", fontSize: 13, fontFamily: FONTS.mono, textDecoration: "none" }}>{EMAILS.enterprise}</a>
          </div>
        </div>
      </Wrap>
    </>
  );
}
