import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FONTS } from "../constants.js";

const NAV_LINKS = [
  { label: "Home",         path: "/" },
  { label: "Services",     path: "/services" },
  { label: "Case Studies", path: "/case-studies" },
  { label: "Contact",      path: "/contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? "rgba(4,7,14,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(0,224,255,0.08)" : "none",
      transition: "all 0.4s ease",
    }}>
      <div style={{ maxWidth: 1380, margin: "0 auto", padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>

        {/* Logo */}
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
          <div style={{ width: 38, height: 38, background: "linear-gradient(135deg,#00e0ff,#6c3ff5)", clipPath: "polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#000", fontWeight: 900, fontSize: 14, fontFamily: "monospace" }}>X</span>
          </div>
          <div>
            <div style={{ color: "#fff", fontFamily: FONTS.display, fontWeight: 800, fontSize: 17, letterSpacing: 2.5, lineHeight: 1 }}>XPATEC</div>
            <div style={{ color: "rgba(0,224,255,0.55)", fontSize: 8, letterSpacing: 2.5, fontFamily: "monospace", marginTop: 3 }}>EXPANSION TECHNOLOGICAL LABORATORIES</div>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="xp-desktop-nav" style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {NAV_LINKS.map(({ label, path }) => {
            const active = location.pathname === path;
            return (
              <Link key={label} to={path} style={{
                color: active ? "#00e0ff" : "rgba(255,255,255,0.55)",
                fontSize: 12, letterSpacing: 2, fontFamily: FONTS.display,
                fontWeight: 600, textDecoration: "none", transition: "color 0.2s",
                borderBottom: active ? "1px solid #00e0ff" : "1px solid transparent",
                paddingBottom: 2,
              }}
                onMouseEnter={(e) => { if (!active) e.currentTarget.style.color = "#00e0ff"; }}
                onMouseLeave={(e) => { if (!active) e.currentTarget.style.color = "rgba(255,255,255,0.55)"; }}
              >
                {label.toUpperCase()}
              </Link>
            );
          })}
          <Link to="/contact" style={{ background: "linear-gradient(90deg,#00e0ff,#6c3ff5)", color: "#000", padding: "9px 24px", borderRadius: 4, fontSize: 12, fontFamily: FONTS.display, fontWeight: 800, letterSpacing: 1.5, textDecoration: "none" }}>
            DEPLOY NOW
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button className="xp-hamburger" onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", padding: 8 }} aria-label="Menu">
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ width: i === 2 ? 16 : 24, height: 2, background: "#00e0ff", marginBottom: i < 2 ? 5 : 0 }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: "rgba(4,7,14,0.98)", padding: "1.5rem 2rem 2rem", borderTop: "1px solid rgba(0,224,255,0.1)" }}>
          {NAV_LINKS.map(({ label, path }) => (
            <Link key={label} to={path} style={{ display: "block", color: "rgba(255,255,255,0.7)", padding: "12px 0", fontFamily: FONTS.display, fontWeight: 600, letterSpacing: 2, fontSize: 13, textDecoration: "none", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
              {label.toUpperCase()}
            </Link>
          ))}
          <Link to="/contact" style={{ display: "inline-block", marginTop: 20, background: "linear-gradient(90deg,#00e0ff,#6c3ff5)", color: "#000", padding: "11px 28px", borderRadius: 4, fontSize: 12, fontFamily: FONTS.display, fontWeight: 800, letterSpacing: 1.5, textDecoration: "none" }}>
            DEPLOY NOW
          </Link>
        </div>
      )}
    </nav>
  );
}
