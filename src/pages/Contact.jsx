import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useInView, Wrap, Label, Heading, Body } from "../components/UI.jsx";
import { COLORS, FONTS, EMAILS } from "../constants.js";

const emailDirectory = [
  { role: "Founder & CEO",          email: EMAILS.founder,      icon: "👤", desc: "Direct line to Chris Ndege" },
  { role: "Enterprise Sales",       email: EMAILS.enterprise,   icon: "🤝", desc: "Deployments, proposals & pricing" },
  { role: "General Enquiries",      email: EMAILS.hello,        icon: "💬", desc: "First point of contact" },
  { role: "Partnerships",           email: EMAILS.partnerships, icon: "🔗", desc: "Strategic & referral partnerships" },
  { role: "Operations",             email: EMAILS.operations,   icon: "⚙️", desc: "Active client operations" },
  { role: "Customer Support",       email: EMAILS.support,      icon: "🎯", desc: "Existing client support" },
  { role: "AI & Research Division", email: EMAILS.labs,         icon: "🧠", desc: "AI Ops, RLHF & data projects" },
  { role: "Cybersecurity Division", email: EMAILS.security,     icon: "🛡️", desc: "Security operations & enquiries" },
  { role: "Careers & Hiring",       email: EMAILS.talent,       icon: "🌍", desc: "Join the XPATEC team" },
];

function ContactForm() {
  const [form, setForm] = useState({ name: "", company: "", email: "", service: "", budget: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    // Netlify Forms integration — works automatically when deployed on Netlify
    // The hidden form-name input and netlify attribute handle the submission
    try {
      const body = new URLSearchParams({ "form-name": "xpatec-contact", ...form }).toString();
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      if (res.ok) setStatus("success");
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  const inputStyle = {
    width: "100%", background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 6, padding: "12px 16px", color: "#fff", fontSize: 14, fontFamily: FONTS.body,
    outline: "none", transition: "border-color 0.2s",
  };

  const labelStyle = {
    display: "block", color: "rgba(255,255,255,0.45)", fontSize: 11,
    letterSpacing: 2, fontFamily: "monospace", marginBottom: 8,
  };

  if (status === "success") {
    return (
      <div style={{ background: "rgba(76,255,145,0.06)", border: "1px solid rgba(76,255,145,0.3)", borderRadius: 12, padding: 40, textAlign: "center" }}>
        <div style={{ fontSize: 40, marginBottom: 16 }}>✅</div>
        <h3 style={{ color: "#4cff91", fontFamily: FONTS.display, fontWeight: 800, fontSize: 22, marginBottom: 12 }}>Message Received</h3>
        <p style={{ color: COLORS.textMuted, fontFamily: FONTS.body, lineHeight: 1.7 }}>
          Your enquiry has been submitted. Our enterprise team will respond within <strong style={{ color: "#fff" }}>4 business hours</strong>.
        </p>
        <p style={{ color: "rgba(255,255,255,0.3)", fontFamily: "monospace", fontSize: 12, marginTop: 16 }}>
          For urgent matters: <a href={`mailto:${EMAILS.enterprise}`} style={{ color: "#00e0ff", textDecoration: "none" }}>{EMAILS.enterprise}</a>
        </p>
      </div>
    );
  }

  return (
    // hidden form for Netlify Forms detection
    <>
      <form name="xpatec-contact" data-netlify="true" style={{ display: "none" }}>
        <input name="name" /><input name="company" /><input name="email" />
        <input name="service" /><input name="budget" /><textarea name="message" />
      </form>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <label style={labelStyle}>FULL NAME *</label>
            <input required value={form.name} onChange={set("name")} placeholder="Your full name" style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = "rgba(0,224,255,0.4)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
            />
          </div>
          <div>
            <label style={labelStyle}>COMPANY *</label>
            <input required value={form.company} onChange={set("company")} placeholder="Company name" style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = "rgba(0,224,255,0.4)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
            />
          </div>
        </div>

        <div>
          <label style={labelStyle}>BUSINESS EMAIL *</label>
          <input required type="email" value={form.email} onChange={set("email")} placeholder="you@company.com" style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = "rgba(0,224,255,0.4)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
          />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <label style={labelStyle}>SERVICE INTEREST</label>
            <select value={form.service} onChange={set("service")} style={{ ...inputStyle, cursor: "pointer" }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(0,224,255,0.4)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
            >
              <option value="">Select a service...</option>
              <option value="ai-ops">AI Operations</option>
              <option value="cx">Customer Operations</option>
              <option value="automation">Automation Engineering</option>
              <option value="revenue">Revenue Infrastructure</option>
              <option value="security">Cybersecurity Operations</option>
              <option value="bpo">Global BPO</option>
              <option value="multiple">Multiple Services</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>MONTHLY BUDGET</label>
            <select value={form.budget} onChange={set("budget")} style={{ ...inputStyle, cursor: "pointer" }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(0,224,255,0.4)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
            >
              <option value="">Select budget range...</option>
              <option value="under-5k">Under $5,000/mo</option>
              <option value="5k-15k">$5,000 – $15,000/mo</option>
              <option value="15k-50k">$15,000 – $50,000/mo</option>
              <option value="50k-plus">$50,000+/mo</option>
              <option value="custom">Custom / Enterprise</option>
            </select>
          </div>
        </div>

        <div>
          <label style={labelStyle}>OPERATIONAL CHALLENGE *</label>
          <textarea required value={form.message} onChange={set("message")} rows={5} placeholder="Describe your operational challenge, current pain points, and what success looks like for your team..."
            style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(0,224,255,0.4)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
          />
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          style={{
            background: status === "sending" ? "rgba(0,224,255,0.3)" : "linear-gradient(90deg,#00e0ff,#6c3ff5)",
            color: "#000", padding: "15px 0", borderRadius: 4, fontSize: 13, fontFamily: FONTS.display,
            fontWeight: 800, letterSpacing: 2, border: "none", cursor: status === "sending" ? "wait" : "pointer", width: "100%",
          }}
        >
          {status === "sending" ? "SUBMITTING..." : "SUBMIT ENQUIRY →"}
        </button>

        {status === "error" && (
          <p style={{ color: "#ff6b6b", fontFamily: FONTS.mono, fontSize: 12, textAlign: "center" }}>
            Submission failed. Please email us directly at <a href={`mailto:${EMAILS.enterprise}`} style={{ color: "#00e0ff" }}>{EMAILS.enterprise}</a>
          </p>
        )}

        <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 11, fontFamily: "monospace", textAlign: "center" }}>
          We respond within 4 business hours. Your data is never shared or sold.
        </p>
      </form>
    </>
  );
}

export default function Contact() {
  const [ref, vis] = useInView();
  return (
    <>
      <Helmet>
        <title>Contact XPATEC — Schedule a Deployment Briefing</title>
        <meta name="description" content="Contact XPATEC for enterprise AI operations, automation and BPO deployments. Email directory, contact form, and Calendly booking all in one place." />
        <link rel="canonical" href="https://xpatec.com/contact" />
      </Helmet>

      {/* Hero */}
      <section style={{ background: "linear-gradient(180deg,#04070e,#060c1a)", padding: "160px 0 64px", textAlign: "center" }}>
        <div style={{ maxWidth: 1380, margin: "0 auto", padding: "0 2rem" }}>
          <Label text="Contact XPATEC" />
          <h1 style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: "clamp(2.4rem,4.5vw,4rem)", color: "#fff", marginBottom: 20, lineHeight: 1.08 }}>
            Let&apos;s Build Something{" "}
            <span style={{ background: "linear-gradient(90deg,#00e0ff,#6c3ff5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Significant</span>
          </h1>
          <p style={{ color: COLORS.textMuted, fontSize: 17, maxWidth: 520, margin: "0 auto", lineHeight: 1.8, fontFamily: FONTS.body }}>
            Our enterprise deployment team responds within 4 business hours. No sales runaround — straight to the people who build.
          </p>
        </div>
      </section>

      {/* Main grid */}
      <div style={{ background: COLORS.bg }}>
        <div ref={ref} style={{ maxWidth: 1380, margin: "0 auto", padding: "64px 2rem" }}>
          <div className="xp-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start", opacity: vis ? 1 : 0, transition: "all 0.9s ease" }}>

            {/* Left: Form */}
            <div>
              <div style={{ marginBottom: 28 }}>
                <h2 style={{ fontFamily: FONTS.display, fontWeight: 800, color: "#fff", fontSize: 22, marginBottom: 8 }}>Send an Enquiry</h2>
                <p style={{ color: COLORS.textMuted, fontFamily: FONTS.body, fontSize: 14, lineHeight: 1.7 }}>Fill out the form and our team will reach out with a custom deployment proposal.</p>
              </div>
              <ContactForm />
            </div>

            {/* Right: Info */}
            <div>
              {/* Calendly CTA */}
              <div style={{ background: "linear-gradient(135deg,rgba(0,224,255,0.06),rgba(108,63,245,0.06))", border: "1px solid rgba(0,224,255,0.15)", borderRadius: 12, padding: 28, marginBottom: 28 }}>
                <div style={{ color: "#00e0ff", fontSize: 10, letterSpacing: 3, fontFamily: "monospace", marginBottom: 12 }}>PREFERRED — BOOK A CALL</div>
                <h3 style={{ fontFamily: FONTS.display, fontWeight: 800, color: "#fff", fontSize: 20, marginBottom: 10 }}>30-Min Discovery Briefing</h3>
                <p style={{ color: COLORS.textMuted, fontSize: 14, fontFamily: FONTS.body, lineHeight: 1.7, marginBottom: 20 }}>
                  Speak directly with our enterprise deployment team. We&apos;ll scope your project and outline a custom solution live on the call.
                </p>
                <a href="https://calendly.com/xpatec" target="_blank" rel="noopener noreferrer"
                  style={{ display: "inline-block", background: "linear-gradient(90deg,#00e0ff,#6c3ff5)", color: "#000", padding: "12px 28px", borderRadius: 4, fontSize: 12, fontFamily: FONTS.display, fontWeight: 800, letterSpacing: 2, textDecoration: "none" }}>
                  BOOK ON CALENDLY →
                </a>
                <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 11, fontFamily: "monospace", marginTop: 14 }}>
                  ↳ Replace with your real Calendly URL in Contact.jsx
                </p>
              </div>

              {/* Founder direct */}
              <div style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(0,224,255,0.1)", borderRadius: 10, padding: 22, marginBottom: 28 }}>
                <div style={{ color: "rgba(0,224,255,0.5)", fontSize: 9, letterSpacing: 3, fontFamily: "monospace", marginBottom: 12 }}>DIRECT — FOUNDER & CEO</div>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 46, height: 46, borderRadius: "50%", background: "linear-gradient(135deg,#00e0ff,#6c3ff5)", display: "flex", alignItems: "center", justifyContent: "center", color: "#000", fontWeight: 900, fontFamily: FONTS.display, fontSize: 16, flexShrink: 0 }}>C</div>
                  <div>
                    <div style={{ color: "#fff", fontFamily: FONTS.display, fontWeight: 800, fontSize: 15 }}>Chris Ndege</div>
                    <a href={`mailto:${EMAILS.founder}`} style={{ color: "#00e0ff", fontFamily: "monospace", fontSize: 13, textDecoration: "none" }}>{EMAILS.founder}</a>
                  </div>
                </div>
              </div>

              {/* Response promise */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  ["⚡", "4hr Response", "All enterprise enquiries acknowledged within 4 business hours."],
                  ["📋", "Custom Proposal", "Every response includes a tailored deployment plan and pricing."],
                  ["🔒", "NDA Ready", "We sign NDAs before any operational or technical discussion."],
                ].map(([ic, title, desc]) => (
                  <div key={title} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                    <div style={{ fontSize: 20, flexShrink: 0, marginTop: 2 }}>{ic}</div>
                    <div>
                      <div style={{ color: "#fff", fontFamily: FONTS.display, fontWeight: 700, fontSize: 14, marginBottom: 3 }}>{title}</div>
                      <div style={{ color: "rgba(255,255,255,0.38)", fontSize: 13, fontFamily: FONTS.body, lineHeight: 1.6 }}>{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Email Directory */}
      <Wrap bg={COLORS.bg2}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <Label text="Email Directory" />
          <Heading center>Reach the Right Team Directly</Heading>
          <Body center>Every division has a dedicated inbox. Use the right address to get the fastest response.</Body>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16 }}>
          {emailDirectory.map(({ role, email, icon, desc }, i) => {
            const [ref, vis] = useInView();
            return (
              <a key={i} ref={ref} href={`mailto:${email}`}
                style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, padding: "20px 22px", textDecoration: "none", display: "block", opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(20px)", transition: `all 0.7s ease ${i * 0.06}s` }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(0,224,255,0.3)"; e.currentTarget.style.background = "rgba(0,224,255,0.04)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(0,0,0,0.3)"; }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                  <span style={{ fontSize: 20 }}>{icon}</span>
                  <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 10, letterSpacing: 2, fontFamily: "monospace" }}>{role.toUpperCase()}</span>
                </div>
                <div style={{ color: "#00e0ff", fontFamily: "monospace", fontSize: 13, marginBottom: 6 }}>{email}</div>
                <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, fontFamily: FONTS.body }}>{desc}</div>
              </a>
            );
          })}
        </div>
      </Wrap>
    </>
  );
}
