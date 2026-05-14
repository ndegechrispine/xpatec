// ── XPATEC Brand Constants ────────────────────────────────────

export const EMAILS = {
  founder:       "chris@xpatec.com",
  executive:     "c.ndege@xpatec.com",
  hello:         "hello@xpatec.com",
  enterprise:    "enterprise@xpatec.com",
  partnerships:  "partnerships@xpatec.com",
  operations:    "operations@xpatec.com",
  support:       "support@xpatec.com",
  labs:          "labs@xpatec.com",
  security:      "security@xpatec.com",
  talent:        "talent@xpatec.com",
};

export const COLORS = {
  bg:        "#04070e",
  bg2:       "#060c1a",
  bg3:       "#02040a",
  cyan:      "#00e0ff",
  purple:    "#6c3ff5",
  green:     "#4cff91",
  amber:     "#ffbd2e",
  lavender:  "#a78bff",
  textMuted: "rgba(255,255,255,0.45)",
  textDim:   "rgba(255,255,255,0.25)",
  border:    "rgba(0,224,255,0.1)",
};

export const FONTS = {
  display: "'Syne',sans-serif",
  body:    "'DM Sans',sans-serif",
  mono:    "monospace",
};

export const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: #04070e; color: #fff; overflow-x: hidden; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: #04070e; }
  ::-webkit-scrollbar-thumb { background: rgba(0,224,255,0.3); border-radius: 3px; }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(1.7)} }
  @keyframes float { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-12px)} }
  @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
  .xp-desktop-nav { display: flex !important; }
  .xp-hamburger    { display: none !important; }
  @media (max-width: 768px) {
    .xp-desktop-nav { display: none !important; }
    .xp-hamburger   { display: block !important; }
    .xp-two-col     { grid-template-columns: 1fr !important; gap: 40px !important; }
    .xp-dash-grid   { grid-template-columns: 1fr !important; }
    .xp-foot-grid   { grid-template-columns: 1fr 1fr !important; }
  }
  @media (max-width: 480px) {
    .xp-foot-grid { grid-template-columns: 1fr !important; }
  }
`;
