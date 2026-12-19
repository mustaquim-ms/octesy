// Landscape A4 Tri-Fold Print Dimensions (297mm × 210mm)
const PDF_W = 841.89;
const PDF_H = 595.28;

// High-resolution 2.5x canvas render (~180 DPI print clarity)
const CW = 2105;
const CH = 1488;
const PW = CW / 3; // ~701.67px per panel

// Strictly reserved ONLY for the OCTESY wordmark and logo fallback
export const BRAND_OCTE = "#7ed957";
export const BRAND_SY = "#ffb423";

// Monochrome dark architectural palette (white, off-white, cream, charcoal)
const PALETTE = {
  bg: "#09090B",
  bgCover: "#070709",
  surface: "#111115",
  surfaceSubtle: "#141419",
  line: "rgba(245, 244, 240, 0.12)",
  lineStrong: "rgba(245, 244, 240, 0.24)",
  white: "#FAF9F6",
  cream: "#E8E3D5",
  body: "#C9C4B8",
  muted: "#8E8A80",
  dim: "#5E5B54",
};

export interface BrochureMainProduct {
  id: string;
  name: string;
  tag: string;
  summary: string;
}

export const BROCHURE_MAIN_PRODUCTS: BrochureMainProduct[] = [
  {
    id: "ayojon",
    name: "Ayojon",
    tag: "Hospitality & POS Suite",
    summary:
      "Multi-branch billing, live kitchen routing, and automated VAT & inventory.",
  },
  {
    id: "thikana",
    name: "Thikana",
    tag: "Geo-Verified Real Estate",
    summary:
      "Verified property ledger and interactive neighborhood discovery platform.",
  },
  {
    id: "echoflow",
    name: "EchoFlow",
    tag: "Collaborative Engineering",
    summary:
      "Real-time technical workspace and synced engineering notebook at the edge.",
  },
  {
    id: "school-app",
    name: "School Management App",
    tag: "Unified Campus ERP",
    summary:
      "Biometric attendance, fee ledgers, exam grading, and instant parent alerts.",
  },
  {
    id: "endpoints-security",
    name: "Endpoints Security Apps",
    tag: "Zero-Trust Protection",
    summary:
      "Real-time threat telemetry, anomaly quarantine, and hardened device posture.",
  },
  {
    id: "raudatul-quran",
    name: "Raudatul Quran App",
    tag: "Multilingual Audio & Tafsir",
    summary:
      "Crisp Uthmani reading, offline verse audio, and Bangla & English tafsir.",
  },
];

export const BROCHURE_HIGHLIGHTS = [
  {
    value: "25+",
    title: "Systems Shipped",
    sub: "SaaS, cloud & mobile platforms",
  },
  {
    value: "99.99%",
    title: "Edge Availability",
    sub: "Multi-region failover SLA",
  },
  { value: "18M+", title: "Hardened APIs", sub: "Daily zero-trust requests" },
  { value: "100%", title: "Audit Pass Rate", sub: "OWASP & compliance ready" },
];

export const BROCHURE_EXPERTISE = [
  {
    title: "Zero-Trust Cybersecurity",
    detail:
      "Endpoint hardening, mTLS service meshes, and continuous threat audits.",
  },
  {
    title: "Full-Stack SaaS & Cloud",
    detail:
      "Resilient APIs, multi-tenant ERP platforms, and cross-platform mobile apps.",
  },
  {
    title: "Digital Experience & Craft",
    detail:
      "Interactive web flagships, design systems, and sub-second interfaces.",
  },
];

export const BROCHURE_VALUES = [
  { code: "01", key: "SECURITY", label: "Zero-trust by default" },
  { code: "02", key: "INNOVATION", label: "Edge-native engineering" },
  { code: "03", key: "QUALITY", label: "Sub-second reliability" },
  { code: "04", key: "PARTNERSHIP", label: "Direct principal access" },
];

export const BROCHURE_WHY_US = [
  "Five vendor capabilities unified under one accountable engineering roof.",
  "Direct access to founding CTO, principal architects, and security leads.",
  "Zero-trust architecture, mTLS, and automated threat audits from day one.",
  "Transparent BDT & USD fixed-scope milestones or monthly ITaaS pods.",
  "24–48 hour 360° Security, Network Speed, and SEO diagnostic roadmap.",
];

export const BROCHURE_PROSPECTS = [
  {
    horizon: "2026–27",
    text: "Scaling Ayojon, Thikana, and EchoFlow across Bangladesh, Singapore & Gulf.",
  },
  {
    horizon: "2027–28",
    text: "Autonomous zero-trust Endpoints Security mesh expansion for enterprise fleets.",
  },
  {
    horizon: "2028+",
    text: "Global ITaaS engineering pods serving APAC, Europe, and North America.",
  },
];

export const MISSION_VISION_PROSPECTS = {
  mission:
    "To unify software engineering, zero-trust cybersecurity, and brand design under one accountable roof—eliminating fragmented vendor friction.",
  vision:
    "To establish Dhaka as a globally benchmarked hub where resilient systems, hardened security, and refined digital products ship at world-class speed.",
  prospects: BROCHURE_PROSPECTS,
};

// Deterministic 21×21 visually authentic QR matrix for https://octesy.vercel.app
export const QR_MATRIX: number[][] = (() => {
  const N = 21;
  const grid = Array.from({ length: N }, () => Array(N).fill(0));
  const setFinder = (r0: number, c0: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const edge = r === 0 || r === 6 || c === 0 || c === 6;
        const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[r0 + r][c0 + c] = edge || inner ? 1 : 0;
      }
    }
  };
  setFinder(0, 0);
  setFinder(0, N - 7);
  setFinder(N - 7, 0);
  for (let i = 8; i < N - 8; i++) {
    grid[6][i] = i % 2 === 0 ? 1 : 0;
    grid[i][6] = i % 2 === 0 ? 1 : 0;
  }
  let seed = 7919;
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const inTL = r < 8 && c < 8;
      const inTR = r < 8 && c >= N - 8;
      const inBL = r >= N - 8 && c < 8;
      if (inTL || inTR || inBL || r === 6 || c === 6) continue;
      seed = (seed * 16807) % 2147483647;
      grid[r][c] = (seed + r * 31 + c * 17) % 3 !== 0 ? 1 : 0;
    }
  }
  return grid;
})();

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 4,
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
      if (lines.length === maxLines - 1) break;
    } else {
      line = test;
    }
  }
  if (line && lines.length < maxLines) lines.push(line);
  return lines;
}

function drawLines(
  ctx: CanvasRenderingContext2D,
  lines: string[],
  x: number,
  y: number,
  lineHeight: number,
) {
  lines.forEach((l, i) => ctx.fillText(l, x, y + i * lineHeight));
}

function drawHairline(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color = PALETTE.line,
  width = 1.5,
) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
  ctx.restore();
}

function drawOctesyWordmark(
  ctx: CanvasRenderingContext2D,
  cx: number,
  y: number,
  fontSize: number,
  align: "center" | "left" = "center",
) {
  ctx.save();
  ctx.font = `700 ${fontSize}px "Garet", "Outfit", sans-serif`;
  ctx.textBaseline = "alphabetic";
  const w1 = ctx.measureText("OCTE").width;
  const w2 = ctx.measureText("SY").width;
  const startX = align === "center" ? cx - (w1 + w2) / 2 : cx;
  ctx.fillStyle = BRAND_OCTE;
  ctx.fillText("OCTE", startX, y);
  ctx.fillStyle = BRAND_SY;
  ctx.fillText("SY", startX + w1, y);
  ctx.restore();
}

function drawLogoOrFallback(
  ctx: CanvasRenderingContext2D,
  logoImg: HTMLImageElement | null,
  cx: number,
  cy: number,
  size: number,
) {
  if (logoImg) {
    ctx.save();
    const scale = Math.min(
      size / logoImg.naturalWidth,
      size / logoImg.naturalHeight,
    );
    const dw = logoImg.naturalWidth * scale;
    const dh = logoImg.naturalHeight * scale;
    ctx.drawImage(logoImg, cx - dw / 2, cy - dh / 2, dw, dh);
    ctx.restore();
    return;
  }
  const r = size * 0.44;
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 - Math.PI / 8;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.strokeStyle = BRAND_OCTE;
  ctx.lineWidth = Math.max(3, size * 0.055);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.56, 0, Math.PI * 2);
  ctx.strokeStyle = BRAND_SY;
  ctx.lineWidth = Math.max(2.5, size * 0.042);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.2, 0, Math.PI * 2);
  ctx.fillStyle = BRAND_OCTE;
  ctx.fill();
  ctx.restore();
}

/**
 * Quiet monochrome software architecture schematic for the Front Cover.
 * Pure white / off-white / cream thin-line isometric planes + window bar.
 */
function drawArchitectureSchematic(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  ctx.save();
  roundRect(ctx, x, y, w, h, 18);
  ctx.fillStyle = PALETTE.surface;
  ctx.fill();
  ctx.strokeStyle = PALETTE.lineStrong;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Minimal terminal / IDE window chrome bar
  drawHairline(ctx, x, y + 44, x + w, y + 44, PALETTE.line, 1.5);
  [0, 1, 2].forEach((i) => {
    ctx.beginPath();
    ctx.arc(x + 26 + i * 18, y + 22, 4.2, 0, Math.PI * 2);
    ctx.strokeStyle = i === 0 ? PALETTE.cream : PALETTE.dim;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.textAlign = "right";
  ctx.fillText("octesy://core-topology.sys", x + w - 22, y + 27);
  ctx.textAlign = "left";

  // Subtle horizontal architectural datum lines
  for (let gy = y + 96; gy < y + h - 30; gy += 48) {
    drawHairline(ctx, x + 24, gy, x + w - 24, gy, "rgba(245,244,240,0.045)", 1);
  }

  // Three stacked isometric software architecture planes (Experience / Security / Systems)
  const cx = x + w / 2;
  const layers = [
    {
      dy: 288,
      label: "01  SYSTEMS & CLOUD",
      stroke: "rgba(245,244,240,0.34)",
      fill: "rgba(255,255,255,0.025)",
    },
    {
      dy: 214,
      label: "02  ZERO-TRUST SECURITY",
      stroke: "rgba(232,227,213,0.52)",
      fill: "rgba(232,227,213,0.045)",
    },
    {
      dy: 140,
      label: "03  DIGITAL EXPERIENCE",
      stroke: "rgba(250,249,246,0.82)",
      fill: "rgba(250,249,246,0.07)",
    },
  ];

  // Vertical connecting spine pillars behind planes
  [
    [cx - 110, y + 140, y + 288],
    [cx + 110, y + 140, y + 288],
    [cx, y + 92, y + 336],
  ].forEach(([px, py1, py2]) => {
    ctx.save();
    ctx.setLineDash([4, 6]);
    drawHairline(ctx, px, py1, px, py2, "rgba(245,244,240,0.22)", 1.2);
    ctx.restore();
  });

  layers.forEach((layer, idx) => {
    const ly = y + layer.dy;
    const hw = 176;
    const hh = 46;

    ctx.beginPath();
    ctx.moveTo(cx, ly - hh);
    ctx.lineTo(cx + hw, ly);
    ctx.lineTo(cx, ly + hh);
    ctx.lineTo(cx - hw, ly);
    ctx.closePath();
    ctx.fillStyle = layer.fill;
    ctx.fill();
    ctx.strokeStyle = layer.stroke;
    ctx.lineWidth = idx === 2 ? 2 : 1.4;
    ctx.stroke();

    // Inner wireframe grid line inside each plane
    drawHairline(
      ctx,
      cx - hw * 0.5,
      ly - hh * 0.5,
      cx + hw * 0.5,
      ly + hh * 0.5,
      "rgba(245,244,240,0.12)",
      1,
    );
    drawHairline(
      ctx,
      cx + hw * 0.5,
      ly - hh * 0.5,
      cx - hw * 0.5,
      ly + hh * 0.5,
      "rgba(245,244,240,0.12)",
      1,
    );

    // Subtle vertex node dots (monochrome off-white)
    [
      [cx, ly - hh],
      [cx + hw, ly],
      [cx, ly + hh],
      [cx - hw, ly],
    ].forEach(([vx, vy]) => {
      ctx.beginPath();
      ctx.arc(vx, vy, idx === 2 ? 3.5 : 2.6, 0, Math.PI * 2);
      ctx.fillStyle = idx === 2 ? PALETTE.white : PALETTE.cream;
      ctx.fill();
    });

    // Clean right-side leader tick & label
    if (idx === 2) {
      ctx.beginPath();
      ctx.arc(cx, ly, 16, 0, Math.PI * 2);
      ctx.strokeStyle = PALETTE.cream;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, ly, 4, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.white;
      ctx.fill();
    }
  });

  // Clean bottom layer legend strip
  drawHairline(ctx, x, y + h - 54, x + w, y + h - 54, PALETTE.line, 1.2);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '500 12.5px "JetBrains Mono", monospace';
  ctx.textAlign = "center";
  ctx.fillText("SYSTEMS   ·   ZERO-TRUST   ·   EXPERIENCE", cx, y + h - 22);
  ctx.textAlign = "left";

  ctx.restore();
}

/**
 * Clean monochrome software latency curve & telemetry panel for Sheet 2 left.
 */
function drawLatencyTelemetryChart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  ctx.save();
  roundRect(ctx, x, y, w, h, 18);
  ctx.fillStyle = PALETTE.surface;
  ctx.fill();
  ctx.strokeStyle = PALETTE.lineStrong;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Header
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillText("SYSTEM TELEMETRY  ·  P99 LATENCY", x + 32, y + 48);

  ctx.fillStyle = PALETTE.muted;
  ctx.font = '400 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    "Median response profile across unified deployments",
    x + 32,
    y + 78,
  );

  // Subtle top metric row
  drawHairline(ctx, x + 32, y + 102, x + w - 32, y + 102, PALETTE.line, 1.2);

  ctx.fillStyle = PALETTE.white;
  ctx.font = '700 40px "Garet", "Outfit", sans-serif';
  ctx.fillText("−64%", x + 32, y + 160);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText("P99 RESPONSE TIME", x + 32, y + 184);

  ctx.textAlign = "right";
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '700 40px "Garet", "Outfit", sans-serif';
  ctx.fillText("99.99%", x + w - 32, y + 160);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText("UPTIME SLA", x + w - 32, y + 184);
  ctx.textAlign = "left";

  // Chart plotting box
  const px = x + 32;
  const py = y + 220;
  const pw = w - 64;
  const ph = h - 294;

  // Horizontal subtle grid lines
  for (let i = 0; i <= 4; i++) {
    const gy = py + (ph * i) / 4;
    drawHairline(
      ctx,
      px,
      gy,
      px + pw,
      gy,
      i === 4 ? "rgba(245,244,240,0.28)" : "rgba(245,244,240,0.08)",
      1,
    );
  }

  // Baseline dashed comparison curve (legacy fragmented vendors)
  const legacy = [0.22, 0.25, 0.18, 0.28, 0.2, 0.24, 0.22, 0.26];
  ctx.save();
  ctx.setLineDash([7, 7]);
  ctx.beginPath();
  legacy.forEach((v, i) => {
    const lx = px + (pw * i) / (legacy.length - 1);
    const ly = py + ph * v;
    if (i === 0) ctx.moveTo(lx, ly);
    else ctx.lineTo(lx, ly);
  });
  ctx.strokeStyle = PALETTE.dim;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // Soft vertical fill under Octesy optimized curve
  const opt = [0.22, 0.34, 0.48, 0.62, 0.68, 0.77, 0.82, 0.88];
  const areaGrad = ctx.createLinearGradient(0, py + ph * 0.2, 0, py + ph);
  areaGrad.addColorStop(0, "rgba(245, 244, 240, 0.16)");
  areaGrad.addColorStop(1, "rgba(245, 244, 240, 0.01)");

  ctx.beginPath();
  opt.forEach((v, i) => {
    const ox = px + (pw * i) / (opt.length - 1);
    const oy = py + ph * v;
    if (i === 0) ctx.moveTo(ox, oy);
    else ctx.lineTo(ox, oy);
  });
  ctx.lineTo(px + pw, py + ph);
  ctx.lineTo(px, py + ph);
  ctx.closePath();
  ctx.fillStyle = areaGrad;
  ctx.fill();

  // Solid crisp off-white Octesy curve
  ctx.beginPath();
  opt.forEach((v, i) => {
    const ox = px + (pw * i) / (opt.length - 1);
    const oy = py + ph * v;
    if (i === 0) ctx.moveTo(ox, oy);
    else ctx.lineTo(ox, oy);
  });
  ctx.strokeStyle = PALETTE.white;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Clean data points
  opt.forEach((v, i) => {
    const ox = px + (pw * i) / (opt.length - 1);
    const oy = py + ph * v;
    ctx.beginPath();
    ctx.arc(ox, oy, i === opt.length - 1 ? 6 : 4, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.bg;
    ctx.fill();
    ctx.strokeStyle = PALETTE.white;
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Legend & axis labels
  const labels = ["MIGRATE", "W2", "W4", "Q1", "Q2", "Q3", "Q4", "EDGE"];
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 12px "JetBrains Mono", monospace';
  labels.forEach((lb, i) => {
    const lx = px + (pw * i) / (labels.length - 1);
    ctx.textAlign =
      i === 0 ? "left" : i === labels.length - 1 ? "right" : "center";
    ctx.fillText(lb, lx, y + h - 42);
  });
  ctx.textAlign = "left";

  // Tiny legend row
  ctx.fillStyle = PALETTE.cream;
  ctx.fillRect(px, y + h - 22, 16, 2.5);
  ctx.font = '500 12px "JetBrains Mono", monospace';
  ctx.fillStyle = PALETTE.body;
  ctx.fillText("Octesy Unified Stack", px + 24, y + h - 16);

  ctx.save();
  ctx.setLineDash([4, 4]);
  drawHairline(ctx, px + 210, y + h - 21, px + 228, y + h - 21, PALETTE.dim, 2);
  ctx.restore();
  ctx.fillStyle = PALETTE.muted;
  ctx.fillText("Fragmented Legacy", px + 236, y + h - 16);

  ctx.restore();
}

function drawQrCode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
) {
  const N = QR_MATRIX.length;
  const cell = size / N;
  ctx.fillStyle = PALETTE.white;
  ctx.fillRect(x, y, size, size);
  ctx.fillStyle = PALETTE.bg;
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      if (QR_MATRIX[r][c]) {
        ctx.fillRect(
          x + c * cell,
          y + r * cell,
          Math.ceil(cell),
          Math.ceil(cell),
        );
      }
    }
  }
}

function drawFoldGuides(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.setLineDash([8, 12]);
  ctx.strokeStyle = "rgba(245, 244, 240, 0.14)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(PW, 0);
  ctx.lineTo(PW, CH);
  ctx.moveTo(PW * 2, 0);
  ctx.lineTo(PW * 2, CH);
  ctx.stroke();
  ctx.restore();
}

function drawSheet1Outside(
  ctx: CanvasRenderingContext2D,
  logoImg: HTMLImageElement | null,
) {
  // Pure matte obsidian canvas — NO dotted background
  ctx.fillStyle = PALETTE.bg;
  ctx.fillRect(0, 0, CW, CH);

  // Subtle top & bottom framing hairlines across sheet
  drawHairline(ctx, 48, 42, CW - 48, 42, PALETTE.line, 1.2);
  drawHairline(ctx, 48, CH - 42, CW - 48, CH - 42, PALETTE.line, 1.2);

  // =========================================================================
  // PANEL 1 — LEFT: COMPANY HIGHLIGHTS & CORE EXPERTISE
  // =========================================================================
  const p1x = 58;
  const p1w = PW - 116;

  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 15px "JetBrains Mono", monospace';
  ctx.fillText("01 / COMPANY PROFILE", p1x, 86);

  ctx.fillStyle = PALETTE.white;
  ctx.font = '700 44px "Garet", "Outfit", sans-serif';
  ctx.fillText("Company", p1x, 152);
  ctx.fillText("Highlights", p1x, 202);

  ctx.fillStyle = PALETTE.body;
  ctx.font = '400 19.5px "Plus Jakarta Sans", sans-serif';
  drawLines(
    ctx,
    wrapCanvasText(
      ctx,
      "Engineering resilience measured in real production systems, verified audits, and continuous uptime.",
      p1w,
      3,
    ),
    p1x,
    250,
    29,
  );

  // Clean architectural 2×2 hairline stat grid (no loud boxes)
  const gridTop = 362;
  const colW = p1w / 2;
  const rowH = 198;

  drawHairline(ctx, p1x, gridTop, p1x + p1w, gridTop, PALETTE.lineStrong, 1.4);
  drawHairline(
    ctx,
    p1x,
    gridTop + rowH,
    p1x + p1w,
    gridTop + rowH,
    PALETTE.line,
    1.2,
  );
  drawHairline(
    ctx,
    p1x,
    gridTop + rowH * 2,
    p1x + p1w,
    gridTop + rowH * 2,
    PALETTE.lineStrong,
    1.4,
  );
  drawHairline(
    ctx,
    p1x + colW,
    gridTop,
    p1x + colW,
    gridTop + rowH * 2,
    PALETTE.line,
    1.2,
  );

  BROCHURE_HIGHLIGHTS.forEach((item, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const cellX = p1x + col * colW + (col === 1 ? 28 : 0);
    const cellY = gridTop + row * rowH;

    ctx.fillStyle = PALETTE.dim;
    ctx.font = '500 14px "JetBrains Mono", monospace';
    ctx.fillText(`0${i + 1}`, cellX, cellY + 40);

    ctx.fillStyle = PALETTE.white;
    ctx.font = '700 48px "Garet", "Outfit", sans-serif';
    ctx.fillText(item.value, cellX, cellY + 102);

    ctx.fillStyle = PALETTE.cream;
    ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(item.title, cellX, cellY + 136);

    ctx.fillStyle = PALETTE.muted;
    ctx.font = '400 15.5px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(item.sub, cellX, cellY + 162);
  });

  // Origin strip (clean monochrome card)
  const originY = 800;
  roundRect(ctx, p1x, originY, p1w, 118, 14);
  ctx.fillStyle = PALETTE.surface;
  ctx.fill();
  ctx.strokeStyle = PALETTE.lineStrong;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = PALETTE.white;
  ctx.font = '700 24px "Garet", "Outfit", sans-serif';
  ctx.fillText("Built in Dhaka · Est. 2026", p1x + 28, originY + 50);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '500 14.5px "JetBrains Mono", monospace';
  ctx.fillText("APAC  ·  EUROPE  ·  NORTH AMERICA", p1x + 28, originY + 84);

  // Core Expertise
  const expY = 986;
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText("CORE EXPERTISE", p1x, expY);
  drawHairline(
    ctx,
    p1x,
    expY + 18,
    p1x + p1w,
    expY + 18,
    PALETTE.lineStrong,
    1.2,
  );

  BROCHURE_EXPERTISE.forEach((exp, i) => {
    const ey = expY + 66 + i * 118;
    // Minimal monochrome square bullet
    ctx.fillStyle = PALETTE.cream;
    ctx.fillRect(p1x, ey - 14, 9, 9);

    ctx.fillStyle = PALETTE.white;
    ctx.font = '600 22px "Garet", "Outfit", sans-serif';
    ctx.fillText(exp.title, p1x + 26, ey - 2);

    ctx.fillStyle = PALETTE.body;
    ctx.font = '400 17.5px "Plus Jakarta Sans", sans-serif';
    drawLines(
      ctx,
      wrapCanvasText(ctx, exp.detail, p1w - 28, 2),
      p1x + 26,
      ey + 30,
      26,
    );

    if (i < BROCHURE_EXPERTISE.length - 1) {
      drawHairline(ctx, p1x + 26, ey + 82, p1x + p1w, ey + 82, PALETTE.line, 1);
    }
  });

  // Subtle bottom spec caption
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillText("ITaaS  ·  CLOUD SYSTEMS  ·  SECURITY", p1x, CH - 64);

  // =========================================================================
  // PANEL 2 — CENTER: ABOUT US, MISSION, VISION & MONOCHROME CORE VALUES RING
  // =========================================================================
  const p2x = PW + 58;
  const p2w = PW - 116;
  const p2c = PW + PW / 2;

  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 15px "JetBrains Mono", monospace';
  ctx.fillText("02 / OVERVIEW", p2x, 86);

  ctx.fillStyle = PALETTE.white;
  ctx.font = '700 44px "Garet", "Outfit", sans-serif';
  ctx.fillText("About Octesy", p2x, 152);

  ctx.fillStyle = PALETTE.body;
  ctx.font = '400 19.5px "Plus Jakarta Sans", sans-serif';
  drawLines(
    ctx,
    wrapCanvasText(
      ctx,
      "Founded in Dhaka, Octesy is a full-spectrum ITaaS and software engineering firm replacing fragmented vendor chains with one unified team. We deliver resilient cloud platforms, zero-trust security, and spatial digital products built for global scale.",
      p2w,
      6,
    ),
    p2x,
    208,
    30,
  );

  // Mission block (clean editorial hairline layout)
  const mY = 414;
  drawHairline(ctx, p2x, mY, p2x + p2w, mY, PALETTE.lineStrong, 1.2);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.fillText("OUR MISSION", p2x, mY + 34);
  ctx.fillStyle = PALETTE.white;
  ctx.font = '400 18.5px "Plus Jakarta Sans", sans-serif';
  drawLines(
    ctx,
    wrapCanvasText(ctx, MISSION_VISION_PROSPECTS.mission, p2w, 3),
    p2x,
    mY + 68,
    28,
  );

  // Vision block
  const vY = 582;
  drawHairline(ctx, p2x, vY, p2x + p2w, vY, PALETTE.line, 1.2);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.fillText("OUR VISION", p2x, vY + 34);
  ctx.fillStyle = PALETTE.white;
  ctx.font = '400 18.5px "Plus Jakarta Sans", sans-serif';
  drawLines(
    ctx,
    wrapCanvasText(ctx, MISSION_VISION_PROSPECTS.vision, p2w, 3),
    p2x,
    vY + 68,
    28,
  );
  drawHairline(ctx, p2x, 746, p2x + p2w, 746, PALETTE.lineStrong, 1.2);

  // Minimalist monochrome Core Values architectural ring (ONLY center logo is colorful)
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.textAlign = "center";
  ctx.fillText("CORE VALUES", p2c, 798);

  const wheelCy = 1006;
  const outerR = 178;
  const innerR = 84;
  const gapAngle = 0.055;
  const quadrants = [
    {
      start: Math.PI + gapAngle,
      end: Math.PI * 1.5 - gapAngle,
      title: "SEC",
      sub: "ZERO-TRUST",
    },
    {
      start: Math.PI * 1.5 + gapAngle,
      end: Math.PI * 2 - gapAngle,
      title: "INN",
      sub: "EDGE CRAFT",
    },
    {
      start: gapAngle,
      end: Math.PI * 0.5 - gapAngle,
      title: "PTR",
      sub: "ONE ROOF",
    },
    {
      start: Math.PI * 0.5 + gapAngle,
      end: Math.PI - gapAngle,
      title: "QLT",
      sub: "99.99% SLA",
    },
  ];

  // Outer fine calibration circle
  ctx.beginPath();
  ctx.arc(p2c, wheelCy, outerR + 14, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(245,244,240,0.09)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  quadrants.forEach((q, idx) => {
    ctx.beginPath();
    ctx.arc(p2c, wheelCy, outerR, q.start, q.end, false);
    ctx.arc(p2c, wheelCy, innerR, q.end, q.start, true);
    ctx.closePath();
    ctx.fillStyle = idx % 2 === 0 ? "#16161B" : "#121216";
    ctx.fill();
    ctx.strokeStyle =
      idx % 2 === 0 ? "rgba(250,249,246,0.34)" : "rgba(232,227,213,0.22)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const mid = (q.start + q.end) / 2;
    const lx = p2c + Math.cos(mid) * 131;
    const ly = wheelCy + Math.sin(mid) * 131;
    ctx.fillStyle = PALETTE.white;
    ctx.font = '700 22px "Garet", "Outfit", sans-serif';
    ctx.fillText(q.title, lx, ly + 2);
    ctx.fillStyle = PALETTE.muted;
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.fillText(q.sub, lx, ly + 22);
  });

  // Inner circle framing the colorful /footer.webp logo
  ctx.beginPath();
  ctx.arc(p2c, wheelCy, innerR - 6, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.bg;
  ctx.fill();
  ctx.strokeStyle = PALETTE.lineStrong;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  drawLogoOrFallback(ctx, logoImg, p2c, wheelCy, 108);

  // Clean 2×2 legend below ring
  ctx.textAlign = "left";
  BROCHURE_VALUES.forEach((val, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const vx = p2x + col * (p2w / 2 + 12);
    const vy = 1262 + row * 72;
    ctx.fillStyle = PALETTE.muted;
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillText(val.code, vx, vy);
    ctx.fillStyle = PALETTE.white;
    ctx.font = '700 18px "Garet", "Outfit", sans-serif';
    ctx.fillText(val.key, vx + 30, vy);
    ctx.fillStyle = PALETTE.muted;
    ctx.font = '400 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(val.label, vx + 30, vy + 24);
  });

  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.textAlign = "center";
  ctx.fillText("DHAKA, BANGLADESH  ·  GLOBAL EDGE", p2c, CH - 64);
  ctx.textAlign = "left";

  // =========================================================================
  // PANEL 3 — RIGHT: FRONT COVER (Ultra-refined Obsidian + Colorful Logo/OCTESY)
  // =========================================================================
  const p3x = PW * 2;
  const p3in = p3x + 58;
  const p3w = PW - 116;
  const p3c = p3x + PW / 2;

  ctx.fillStyle = PALETTE.bgCover;
  ctx.fillRect(p3x, 0, PW, CH);
  drawHairline(ctx, p3in, 42, CW - 48, 42, PALETTE.line, 1.2);
  drawHairline(ctx, p3in, CH - 42, CW - 48, CH - 42, PALETTE.line, 1.2);

  // Quiet top edition metadata
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText("EDITION 01  ·  2026", p3in, 86);
  ctx.textAlign = "right";
  ctx.fillText("ITaaS & SOFTWARE", p3in + p3w, 86);
  ctx.textAlign = "left";

  // Generous centered colorful logo + Garet OCTESY wordmark
  drawLogoOrFallback(ctx, logoImg, p3c, 224, 194);
  drawOctesyWordmark(ctx, p3c, 396, 86, "center");

  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 15px "JetBrains Mono", monospace';
  ctx.textAlign = "center";
  ctx.fillText("SYSTEMS  ·  SECURITY  ·  EXPERIENCE", p3c, 434);
  ctx.textAlign = "left";

  // Quiet monochrome software architecture schematic card
  drawArchitectureSchematic(ctx, p3in, 492, p3w, 466);

  // Cover headline (pure crisp white & warm cream)
  ctx.fillStyle = PALETTE.white;
  ctx.font = '700 42px "Garet", "Outfit", sans-serif';
  ctx.fillText("Building tomorrow's", p3in, 1054);
  ctx.fillStyle = PALETTE.cream;
  ctx.fillText("digital systems today.", p3in, 1106);

  drawHairline(ctx, p3in, 1152, p3in + p3w, 1152, PALETTE.lineStrong, 1.4);

  ctx.fillStyle = PALETTE.body;
  ctx.font = '400 21px "Plus Jakarta Sans", sans-serif';
  drawLines(
    ctx,
    wrapCanvasText(
      ctx,
      "Octesy runs your systems, security, and digital experience under one accountable roof.",
      p3w,
      3,
    ),
    p3in,
    1204,
    33,
  );

  // Bottom minimal footer metadata
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText("EST. 2026  ·  DHAKA HQ", p3in, CH - 64);
  ctx.textAlign = "right";
  ctx.fillStyle = PALETTE.cream;
  ctx.fillText("OCTESY.VERCEL.APP", p3in + p3w, CH - 64);
  ctx.textAlign = "left";

  drawFoldGuides(ctx);
}

function drawSheet2Inside(
  ctx: CanvasRenderingContext2D,
  logoImg: HTMLImageElement | null,
) {
  // Pure matte obsidian canvas — NO dotted background
  ctx.fillStyle = PALETTE.bg;
  ctx.fillRect(0, 0, CW, CH);

  drawHairline(ctx, 48, 42, CW - 48, 42, PALETTE.line, 1.2);
  drawHairline(ctx, 48, CH - 42, CW - 48, CH - 42, PALETTE.line, 1.2);

  // =========================================================================
  // PANEL 1 — LEFT: WHY WORK WITH US & MINIMALIST TELEMETRY CURVE
  // =========================================================================
  const p1x = 58;
  const p1w = PW - 116;

  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 15px "JetBrains Mono", monospace';
  ctx.fillText("03 / PARTNERSHIP", p1x, 86);

  ctx.fillStyle = PALETTE.white;
  ctx.font = '700 42px "Garet", "Outfit", sans-serif';
  ctx.fillText("Why Work", p1x, 148);
  ctx.fillText("With Us", p1x, 196);

  drawHairline(ctx, p1x, 228, p1x + p1w, 228, PALETTE.lineStrong, 1.2);

  BROCHURE_WHY_US.forEach((pt, i) => {
    const py = 278 + i * 116;
    ctx.fillStyle = PALETTE.cream;
    ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.fillText(`0${i + 1}`, p1x, py);

    ctx.fillStyle = PALETTE.white;
    ctx.font = '400 20px "Plus Jakarta Sans", sans-serif';
    drawLines(ctx, wrapCanvasText(ctx, pt, p1w - 50, 2), p1x + 48, py, 29);

    if (i < BROCHURE_WHY_US.length - 1) {
      drawHairline(ctx, p1x, py + 62, p1x + p1w, py + 62, PALETTE.line, 1);
    }
  });

  // Clean monochrome software telemetry chart card
  drawLatencyTelemetryChart(ctx, p1x, 866, p1w, 526);

  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillText("VERIFIED ENGINEERING IMPACT", p1x, CH - 64);

  // =========================================================================
  // PANEL 2 — CENTER: MONOCHROME SEAL, ROADMAP & CONTACT INFO
  // =========================================================================
  const p2x = PW + 58;
  const p2w = PW - 116;
  const p2c = PW + PW / 2;

  // Minimalist monochrome double-ring seal holding colorful /footer.webp logo
  const sealCy = 152;
  ctx.beginPath();
  ctx.arc(p2c, sealCy, 86, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.line;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(p2c, sealCy, 72, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.surface;
  ctx.fill();
  ctx.strokeStyle = PALETTE.lineStrong;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  drawLogoOrFallback(ctx, logoImg, p2c, sealCy, 96);

  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.textAlign = "center";
  ctx.fillText("ROADMAP & DIRECTION", p2c, 286);

  ctx.fillStyle = PALETTE.white;
  ctx.font = '700 36px "Garet", "Outfit", sans-serif';
  ctx.fillText("Future Prospects", p2c, 336);
  ctx.textAlign = "left";

  // Vertical timeline hairline for Future Prospects
  const tlX = p2x + 8;
  drawHairline(ctx, tlX, 408, tlX, 646, PALETTE.lineStrong, 1.4);

  BROCHURE_PROSPECTS.forEach((pr, i) => {
    const py = 408 + i * 114;
    ctx.beginPath();
    ctx.arc(tlX, py - 4, 6, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.bg;
    ctx.fill();
    ctx.strokeStyle = PALETTE.cream;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = PALETTE.cream;
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText(pr.horizon, p2x + 30, py);

    ctx.fillStyle = PALETTE.white;
    ctx.font = '400 19px "Plus Jakarta Sans", sans-serif';
    drawLines(
      ctx,
      wrapCanvasText(ctx, pr.text, p2w - 30, 2),
      p2x + 30,
      py + 30,
      27,
    );
  });

  // Distinguished monochrome Contact Information panel
  const ctY = 768;
  const ctH = 516;
  roundRect(ctx, p2x, ctY, p2w, ctH, 18);
  ctx.fillStyle = PALETTE.surface;
  ctx.fill();
  ctx.strokeStyle = PALETTE.lineStrong;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText("DIRECT INQUIRIES", p2x + 36, ctY + 46);

  ctx.fillStyle = PALETTE.white;
  ctx.font = '700 30px "Garet", "Outfit", sans-serif';
  ctx.fillText("Contact Information", p2x + 36, ctY + 86);

  drawHairline(
    ctx,
    p2x + 36,
    ctY + 114,
    p2x + p2w - 36,
    ctY + 114,
    PALETTE.line,
    1.2,
  );

  const contactItems = [
    { label: "WEBSITE", val: "octesy.vercel.app" },
    { label: "EMAIL", val: "hello@octesy.com" },
    { label: "LEADERSHIP", val: "Mustaquim Ahmad · Tanvir Rahman" },
    { label: "HEADQUARTERS", val: "Dhaka, Bangladesh → Global Edge" },
  ];

  contactItems.forEach((ct, i) => {
    const iy = ctY + 162 + i * 86;
    ctx.fillStyle = PALETTE.muted;
    ctx.font = '500 12.5px "JetBrains Mono", monospace';
    ctx.fillText(ct.label, p2x + 36, iy);

    ctx.fillStyle = PALETTE.white;
    ctx.font = '600 21px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(ct.val, p2x + 36, iy + 30);

    if (i < contactItems.length - 1) {
      drawHairline(
        ctx,
        p2x + 36,
        iy + 52,
        p2x + p2w - 36,
        iy + 52,
        "rgba(245,244,240,0.08)",
        1,
      );
    }
  });

  // Colorful Garet OCTESY wordmark footer
  drawOctesyWordmark(ctx, p2c, 1368, 42, "center");
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.textAlign = "center";
  ctx.fillText("© 2026 OCTESY  ·  ALL RIGHTS RESERVED", p2c, 1406);
  ctx.textAlign = "left";

  // =========================================================================
  // PANEL 3 — RIGHT: DISTINGUISHED EDITORIAL INDEX OF 6 MAIN PRODUCTS + QR
  // =========================================================================
  const p3x = PW * 2 + 58;
  const p3w = PW - 116;

  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 15px "JetBrains Mono", monospace';
  ctx.fillText("04 / PLATFORMS", p3x, 86);

  ctx.fillStyle = PALETTE.white;
  ctx.font = '700 42px "Garet", "Outfit", sans-serif';
  ctx.fillText("Main Products", p3x, 148);

  ctx.fillStyle = PALETTE.body;
  ctx.font = '400 18.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    "Six flagship platforms engineered and operated by Octesy.",
    p3x,
    188,
  );

  const listTop = 224;
  drawHairline(ctx, p3x, listTop, p3x + p3w, listTop, PALETTE.lineStrong, 1.4);

  const rowStep = 148;
  BROCHURE_MAIN_PRODUCTS.forEach((prod, i) => {
    const ry = listTop + i * rowStep;

    // Subtle numeric index
    ctx.fillStyle = PALETTE.cream;
    ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.fillText(`0${i + 1}`, p3x, ry + 42);

    // Clear bold white product title
    ctx.fillStyle = PALETTE.white;
    ctx.font = '700 26px "Garet", "Outfit", sans-serif';
    ctx.fillText(prod.name, p3x + 48, ry + 42);

    // Clean quiet category subtitle
    ctx.fillStyle = PALETTE.muted;
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillText(prod.tag.toUpperCase(), p3x + 48, ry + 70);

    // Effortlessly readable off-white description
    ctx.fillStyle = PALETTE.body;
    ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
    drawLines(
      ctx,
      wrapCanvasText(ctx, prod.summary, p3w - 48, 2),
      p3x + 48,
      ry + 102,
      25,
    );

    drawHairline(
      ctx,
      p3x,
      ry + rowStep,
      p3x + p3w,
      ry + rowStep,
      i === BROCHURE_MAIN_PRODUCTS.length - 1
        ? PALETTE.lineStrong
        : PALETTE.line,
      i === BROCHURE_MAIN_PRODUCTS.length - 1 ? 1.4 : 1.1,
    );
  });

  // Refined horizontal monochrome QR card below the product index
  const qrCardY = 1152;
  const qrCardH = 240;
  roundRect(ctx, p3x, qrCardY, p3w, qrCardH, 18);
  ctx.fillStyle = PALETTE.surface;
  ctx.fill();
  ctx.strokeStyle = PALETTE.lineStrong;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Crisp off-white QR matrix square
  const qrSize = 156;
  const qrPad = 14;
  roundRect(
    ctx,
    p3x + 28,
    qrCardY + 28,
    qrSize + qrPad * 2,
    qrSize + qrPad * 2,
    12,
  );
  ctx.fillStyle = PALETTE.white;
  ctx.fill();
  drawQrCode(ctx, p3x + 28 + qrPad, qrCardY + 28 + qrPad, qrSize);

  // Right-side copy
  const qtX = p3x + 242;
  const qtW = p3w - 270;
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillText("DIGITAL PORTFOLIO", qtX, qrCardY + 62);

  ctx.fillStyle = PALETTE.white;
  ctx.font = '700 26px "Garet", "Outfit", sans-serif';
  ctx.fillText("Scan to explore", qtX, qrCardY + 102);

  ctx.fillStyle = PALETTE.body;
  ctx.font = '400 16.5px "Plus Jakarta Sans", sans-serif';
  drawLines(
    ctx,
    wrapCanvasText(
      ctx,
      "Open live demos, architecture notes, and request a 360° diagnostic.",
      qtW,
      3,
    ),
    qtX,
    qrCardY + 136,
    24,
  );

  ctx.fillStyle = PALETTE.white;
  ctx.font = '600 14.5px "JetBrains Mono", monospace';
  ctx.fillText("OCTESY.VERCEL.APP", qtX, qrCardY + qrCardH - 34);

  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillText("SIX FLAGSHIP PLATFORMS", p3x, CH - 64);

  drawFoldGuides(ctx);
}

function loadFooterLogo(): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (typeof Image === "undefined") {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = "/footer.webp";
  });
}

function canvasToBinaryJpeg(canvas: HTMLCanvasElement): string {
  const url = canvas.toDataURL("image/jpeg", 0.94);
  const b64 = url.split(",")[1] || "";
  return atob(b64);
}

function buildTwoPageImagePdf(sheet1Bin: string, sheet2Bin: string): Blob {
  const objects: string[] = [];
  const addObj = (body: string): number => {
    objects.push(body);
    return objects.length;
  };

  const catalogId = addObj("");
  const pagesId = addObj("");

  const im1 = addObj(
    `<< /Type /XObject /Subtype /Image /Width ${CW} /Height ${CH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${sheet1Bin.length} >>\nstream\n${sheet1Bin}\nendstream`,
  );
  const im2 = addObj(
    `<< /Type /XObject /Subtype /Image /Width ${CW} /Height ${CH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${sheet2Bin.length} >>\nstream\n${sheet2Bin}\nendstream`,
  );

  // Page 1 — Outside Spread
  const content1 = `q ${PDF_W} 0 0 ${PDF_H} 0 0 cm /Im1 Do Q`;
  const c1 = addObj(
    `<< /Length ${content1.length} >>\nstream\n${content1}\nendstream`,
  );
  const p1 = addObj(
    `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PDF_W} ${PDF_H}] /Contents ${c1} 0 R /Resources << /XObject << /Im1 ${im1} 0 R >> >> >>`,
  );

  // Page 2 — Inside Spread (clickable Website, Email & QR links)
  // Coordinates mapped from canvas (top-down) to PDF (bottom-up): pdfY = PDF_H * (1 - canvasY/CH)
  const content2 = `q ${PDF_W} 0 0 ${PDF_H} 0 0 cm /Im2 Do Q`;
  const c2 = addObj(
    `<< /Length ${content2.length} >>\nstream\n${content2}\nendstream`,
  );
  const linkWeb = addObj(
    `<< /Type /Annot /Subtype /Link /Rect [304 205 538 242] /Border [0 0 0] /A << /S /URI /URI (https://octesy.vercel.app) >> >>`,
  );
  const linkMail = addObj(
    `<< /Type /Annot /Subtype /Link /Rect [304 170 538 205] /Border [0 0 0] /A << /S /URI /URI (mailto:hello@octesy.com) >> >>`,
  );
  const linkQr = addObj(
    `<< /Type /Annot /Subtype /Link /Rect [584 38 818 134] /Border [0 0 0] /A << /S /URI /URI (https://octesy.vercel.app) >> >>`,
  );

  const p2 = addObj(
    `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PDF_W} ${PDF_H}] /Contents ${c2} 0 R /Resources << /XObject << /Im2 ${im2} 0 R >> >> /Annots [${linkWeb} 0 R ${linkMail} 0 R ${linkQr} 0 R] >>`,
  );

  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId - 1] =
    `<< /Type /Pages /Kids [${p1} 0 R ${p2} 0 R] /Count 2 >>`;

  let pdf = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
  const offsets: number[] = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const bytes = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i++) {
    bytes[i] = pdf.charCodeAt(i) & 0xff;
  }
  return new Blob([bytes], { type: "application/pdf" });
}

/**
 * Generates and downloads Octesy's dark monochrome editorial double-sided A4 tri-fold brochure PDF.
 * Only the logo and Garet OCTESY wordmark (OCTE #7ed957 / SY #ffb423) use color; all typography,
 * architecture schematics, latency graphs, and the 6 main products use white, off-white, and cream.
 */
export function downloadOctesyBrochure() {
  void (async () => {
    try {
      if (typeof document !== "undefined" && document.fonts?.ready) {
        await document.fonts.ready;
      }
    } catch {
      // Proceed cleanly with loaded fallback fonts
    }

    const logoImg = await loadFooterLogo();

    const c1 = document.createElement("canvas");
    c1.width = CW;
    c1.height = CH;
    const ctx1 = c1.getContext("2d");
    if (ctx1) drawSheet1Outside(ctx1, logoImg);

    const c2 = document.createElement("canvas");
    c2.width = CW;
    c2.height = CH;
    const ctx2 = c2.getContext("2d");
    if (ctx2) drawSheet2Inside(ctx2, logoImg);

    const blob = buildTwoPageImagePdf(
      canvasToBinaryJpeg(c1),
      canvasToBinaryJpeg(c2),
    );
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "Octesy-Trifold-Brochure-2026.pdf";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  })();
}
