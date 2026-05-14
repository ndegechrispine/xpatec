import { Link } from "react-router-dom";
import { EMAILS, FONTS, COLORS } from "../constants.js";

export default function Footer() {
  const cols = [
    {
      title: "Services",
      links: [
        { label: "AI Operations", path: "/services#ai-ops" },
        { label: "Customer Operations", path: "/services#customer-ops" },
        { label: "Automation Engineering", path: "/services#automation" },
        { label: "Revenue Infrastructure", path: "/services#revenue" },
        { label: "Cybersecurity Ops", path: "/services#security" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Case Studies", path: "/case-studies" },
        { label: "Contact", path: "/contact" },
        { label: "Careers", path: `mailto:${EMAILS.talent}` },
        { label: "Partnerships", path: `mailto:${EMAILS.partnerships}` },
        { label: "Press", path: `mailto:${EMAILS.hello}` },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: `hello@xpatec.com`, path: `mailto:${EMAILS.hello}` },
        { label: `enterprise@xpatec.com`, path: `mailto:${EMAILS.enterprise}` },
        { label: `support@xpatec.com`, path: `mailto:${EMAILS.support}` },
        { label: `labs@xpatec.com`, path: `mailto:${EMAILS.labs}` },
        { label: `security@xpatec.com`, path: `mailto:${EMAILS.security}` },
      ],
    },
  ];

  return (
    <footer style={{ background: COLORS.bg3, borderTop: "1px solid rgba(0,224,255,0.07)", padding: "64px 0 28px" }}>
      <div style={{ maxWidth: 1380, margin: "0 auto", padding: "0 2rem" }}>
        <div className="xp-foot-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 44, marginBottom: 52 }}>

          {/* Brand column */}
          <div>
            <Link to="/" style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18, textDecoration: "none" }}>
              <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#00e0ff,#6c3ff5)", clipPath: "polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "#000", fontWeight: 900, fontSize: 13, fontFamily: "monospace" }}>X</span>
              </div>
              <span style={{ color: "#fff", fontFamily: FONTS.display, fontWeight: 800, fontSize: 16, letterSpacing: 2.5 }}>XPATEC</span>
            </Link>
            <p style={{ color: "rgba(255,255,255,0.28)", fontSize: 13, lineHeight: 1.8, fontFamily: FONTS.body, maxWidth: 270, marginBottom: 24 }}>
              Expansion Technological Laboratories — Africa&apos;s AI-Powered Business Operations &amp; Outsourcing Company.
            </p>

            {/* Founder contact */}
            <div style={{ background: "rgba(0,224,255,0.04)", border: "1px solid rgba(0,224,255,0.1)", borderRadius: 7, padding: "12px 16px", marginBottom: 20 }}>
              <div style={{ color: "rgba(0,224,255,0.5)", fontSize: 9, letterSpacing: 3, fontFamily: "monospace", marginBottom: 6 }}>FOUNDER & CEO</div>
              <a href={`mailto:${EMAILS.founder}`} style={{ color: "#00e0ff", fontSize: 13, fontFamily: FONTS.mono, textDecoration: "none" }}>{EMAILS.founder}</a>
            </div>

            {/* Social icons */}
            <div style={{ display: "flex", gap: 10 }}>
              {[["𝕏", "Twitter"], ["in", "LinkedIn"], ["▶", "YouTube"]].map(([s, label]) => (
                <div
                  key={s}
                  title={label}
                  style={{ width: 35, height: 35, border: "1px solid rgba(255,255,255,0.09)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "rgba(255,255,255,0.35)", fontSize: 12, fontFamily: "monospace", transition: "all 0.2s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(0,224,255,0.35)"; e.currentTarget.style.color = "#00e0ff"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)"; e.currentTarget.style.color = "rgba(255,255,255,0.35)"; }}
                >{s}</div>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {cols.map(({ title, links }) => (
            <div key={title}>
              <div style={{ color: "rgba(255,255,255,0.5)", fontFamily: FONTS.display, fontWeight: 700, fontSize: 11, letterSpacing: 2.5, marginBottom: 18 }}>{title.toUpperCase()}</div>
              {links.map(({ label, path }) => {
                const isEmail = path.startsWith("mailto:");
                return isEmail ? (
                  <a
                    key={label}
                    href={path}
                    style={{ display: "block", color: "rgba(255,255,255,0.27)", fontSize: 13, fontFamily: FONTS.body, marginBottom: 10, textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.target.style.color = "#00e0ff")}
                    onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.27)")}
                  >{label}</a>
                ) : (
                  <Link
                    key={label}
                    to={path}
                    style={{ display: "block", color: "rgba(255,255,255,0.27)", fontSize: 13, fontFamily: FONTS.body, marginBottom: 10, textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.target.style.color = "#00e0ff")}
                    onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.27)")}
                  >{label}</Link>
                );
              })}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: 26, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14 }}>
          <span style={{ color: "rgba(255,255,255,0.17)", fontSize: 11, fontFamily: "monospace" }}>
            © 2025 XPATEC — Expansion Technological Laboratories. All Rights Reserved.
          </span>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {["ISO 27001", "SOC 2", "GDPR"].map((c) => (
              <span key={c} style={{ color: "rgba(0,224,255,0.38)", fontSize: 10, fontFamily: "monospace", border: "1px solid rgba(0,224,255,0.18)", padding: "3px 9px", borderRadius: 3 }}>{c}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
