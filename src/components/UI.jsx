import { useState, useEffect, useRef } from "react";
import { COLORS, FONTS } from "../constants.js";

// ── useInView ─────────────────────────────────────────────────
export function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ── Animated Counter ──────────────────────────────────────────
export function Counter({ target, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [ref, visible] = useInView(0.4);
  useEffect(() => {
    if (!visible) return;
    let current = 0;
    const step = target / (duration / 16);
    const t = setInterval(() => {
      current += step;
      if (current >= target) { setCount(target); clearInterval(t); }
      else setCount(Math.floor(current));
    }, 16);
    return () => clearInterval(t);
  }, [visible, target, duration]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ── Particle Canvas ───────────────────────────────────────────
export function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);
    const pts = Array.from({ length: 100 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.4 + 0.4,
    }));
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,224,255,0.55)";
        ctx.fill();
      });
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(0,224,255,${0.12 * (1 - d / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, opacity: 0.38, pointerEvents: "none" }} />;
}

// ── Animated Globe ────────────────────────────────────────────
export function AnimatedGlobe() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const S = 340;
    canvas.width = S; canvas.height = S;
    const cx = S / 2, cy = S / 2, R = 130;
    let angle = 0;
    const dots = Array.from({ length: 180 }, () => ({
      lat: (Math.random() - 0.5) * Math.PI,
      lng: Math.random() * Math.PI * 2,
    }));
    const cities = [
      { lat: -1.28 * Math.PI / 180 * 57, lng: 36.82 * Math.PI / 180 * 57, label: "Nairobi", hq: true },  // ~radians approx
      { lat: 51.5 * Math.PI / 180, lng: -0.12 * Math.PI / 180, label: "London" },
      { lat: 40.7 * Math.PI / 180, lng: -74 * Math.PI / 180, label: "New York" },
      { lat: 1.35 * Math.PI / 180, lng: 103.8 * Math.PI / 180, label: "Singapore" },
      { lat: 48.85 * Math.PI / 180, lng: 2.35 * Math.PI / 180, label: "Paris" },
      { lat: -33.9 * Math.PI / 180, lng: 18.4 * Math.PI / 180, label: "Cape Town" },
      { lat: 25.2 * Math.PI / 180, lng: 55.3 * Math.PI / 180, label: "Dubai" },
    ];
    let raf;
    const project = (lat, lng, rot) => {
      const x = R * Math.cos(lat) * Math.sin(lng + rot);
      const y = R * Math.sin(lat);
      const z = R * Math.cos(lat) * Math.cos(lng + rot);
      return { x: cx + x, y: cy - y, z };
    };
    const draw = () => {
      ctx.clearRect(0, 0, S, S);
      // Globe base
      const grad = ctx.createRadialGradient(cx - 30, cy - 30, 10, cx, cy, R);
      grad.addColorStop(0, "rgba(0,224,255,0.08)");
      grad.addColorStop(1, "rgba(6,12,26,0.6)");
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = "rgba(0,224,255,0.18)";
      ctx.lineWidth = 1;
      ctx.stroke();
      // Grid lines
      for (let lat = -80; lat <= 80; lat += 20) {
        const la = lat * Math.PI / 180;
        ctx.beginPath();
        for (let lng = 0; lng <= 360; lng += 3) {
          const lo = lng * Math.PI / 180;
          const p = project(la, lo, angle);
          if (p.z > 0) {
            lng === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
          }
        }
        ctx.strokeStyle = "rgba(0,224,255,0.06)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
      for (let lng = 0; lng < 360; lng += 20) {
        const lo = lng * Math.PI / 180;
        ctx.beginPath();
        for (let lat = -90; lat <= 90; lat += 3) {
          const la = lat * Math.PI / 180;
          const p = project(la, lo, angle);
          if (p.z > 0) {
            lat === -90 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
          }
        }
        ctx.strokeStyle = "rgba(0,224,255,0.06)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
      // Dots
      dots.forEach((d) => {
        const p = project(d.lat, d.lng, angle);
        if (p.z > 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.2, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(0,224,255,0.35)";
          ctx.fill();
        }
      });
      // City markers + connection lines from Nairobi
      const nairobi = project(-1.29 * Math.PI / 180, 36.82 * Math.PI / 180, angle);
      cities.forEach((city) => {
        const p = project(city.lat, city.lng, angle);
        if (p.z > 0) {
          if (!city.hq && nairobi.z > 0) {
            ctx.beginPath();
            ctx.moveTo(nairobi.x, nairobi.y);
            ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = "rgba(0,224,255,0.15)";
            ctx.lineWidth = 0.7;
            ctx.setLineDash([3, 3]);
            ctx.stroke();
            ctx.setLineDash([]);
          }
          const r = city.hq ? 6 : 3.5;
          const col = city.hq ? "#00e0ff" : "rgba(0,224,255,0.7)";
          // Pulse for HQ
          if (city.hq) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, r + 6 + Math.sin(Date.now() / 500) * 4, 0, Math.PI * 2);
            ctx.strokeStyle = "rgba(0,224,255,0.25)";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fillStyle = col;
          ctx.fill();
          if (city.hq) {
            ctx.fillStyle = "#fff";
            ctx.font = "bold 9px monospace";
            ctx.fillText(city.label, p.x + 8, p.y - 4);
          }
        }
      });
      angle += 0.004;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <canvas
      ref={canvasRef}
      style={{ width: 340, height: 340, display: "block", margin: "0 auto" }}
    />
  );
}

// ── Section Wrapper ───────────────────────────────────────────
export function Wrap({ id, children, bg = COLORS.bg }) {
  return (
    <section id={id} style={{ background: bg, padding: "96px 0" }}>
      <div style={{ maxWidth: 1380, margin: "0 auto", padding: "0 2rem" }}>{children}</div>
    </section>
  );
}

// ── Section Label ─────────────────────────────────────────────
export function Label({ text }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
      <div style={{ width: 26, height: 1, background: COLORS.cyan }} />
      <span style={{ color: COLORS.cyan, fontSize: 10, letterSpacing: 4, fontFamily: FONTS.mono, fontWeight: 700 }}>{text.toUpperCase()}</span>
    </div>
  );
}

// ── Heading ───────────────────────────────────────────────────
export function Heading({ children, center, size = "clamp(1.9rem,2.8vw,2.7rem)" }) {
  return (
    <h2 style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: size, color: "#fff", lineHeight: 1.12, marginBottom: 18, textAlign: center ? "center" : "left" }}>
      {children}
    </h2>
  );
}

// ── Body text ─────────────────────────────────────────────────
export function Body({ children, center, maxW = 600 }) {
  return (
    <p style={{ color: COLORS.textMuted, fontSize: 15, lineHeight: 1.82, fontFamily: FONTS.body, maxWidth: center ? maxW : "100%", margin: center ? "0 auto" : 0 }}>
      {children}
    </p>
  );
}

// ── CTA Button ────────────────────────────────────────────────
export function BtnPrimary({ children, href = "#", onClick }) {
  return (
    <a href={href} onClick={onClick} style={{ display: "inline-block", background: "linear-gradient(90deg,#00e0ff,#6c3ff5)", color: "#000", padding: "14px 38px", borderRadius: 4, fontSize: 13, fontFamily: FONTS.display, fontWeight: 800, letterSpacing: 2, textDecoration: "none", cursor: "pointer", whiteSpace: "nowrap" }}>
      {children}
    </a>
  );
}

export function BtnOutline({ children, href = "#", onClick }) {
  return (
    <a href={href} onClick={onClick} style={{ display: "inline-block", color: "#fff", padding: "14px 38px", borderRadius: 4, border: "1px solid rgba(255,255,255,0.18)", fontSize: 13, fontFamily: FONTS.display, fontWeight: 700, letterSpacing: 2, textDecoration: "none", background: "rgba(255,255,255,0.03)", cursor: "pointer", whiteSpace: "nowrap" }}>
      {children}
    </a>
  );
}
