import { Link } from "react-router-dom";
import { FONTS } from "../constants.js";

export default function NotFound() {
  return (
    <section style={{ minHeight: "100vh", background: "#04070e", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 2rem" }}>
      <div>
        <div style={{ color: "rgba(0,224,255,0.15)", fontFamily: "monospace", fontSize: "clamp(6rem,15vw,10rem)", fontWeight: 900, lineHeight: 1, marginBottom: 24 }}>404</div>
        <div style={{ color: "rgba(0,224,255,0.5)", fontSize: 11, letterSpacing: 4, fontFamily: "monospace", marginBottom: 20 }}>PAGE NOT FOUND</div>
        <h1 style={{ fontFamily: FONTS.display, fontWeight: 800, color: "#fff", fontSize: "clamp(1.6rem,3vw,2.4rem)", marginBottom: 16 }}>This route doesn&apos;t exist.</h1>
        <p style={{ color: "rgba(255,255,255,0.4)", fontFamily: FONTS.body, fontSize: 15, lineHeight: 1.7, maxWidth: 400, margin: "0 auto 36px" }}>
          The page you&apos;re looking for has been moved, deleted, or never existed. Navigate back to operational territory.
        </p>
        <Link to="/" style={{ display: "inline-block", background: "linear-gradient(90deg,#00e0ff,#6c3ff5)", color: "#000", padding: "13px 32px", borderRadius: 4, fontSize: 13, fontFamily: FONTS.display, fontWeight: 800, letterSpacing: 2, textDecoration: "none" }}>
          RETURN TO BASE →
        </Link>
      </div>
    </section>
  );
}
