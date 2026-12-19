import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Download,
  FileText,
  FlipHorizontal2,
  ArrowUpRight,
} from "lucide-react";
import {
  BRAND_OCTE,
  BRAND_SY,
  BROCHURE_MAIN_PRODUCTS,
  BROCHURE_HIGHLIGHTS,
  BROCHURE_EXPERTISE,
  BROCHURE_VALUES,
  BROCHURE_WHY_US,
  BROCHURE_PROSPECTS,
  MISSION_VISION_PROSPECTS,
  QR_MATRIX,
  downloadOctesyBrochure,
} from "../../lib/brochure";
import { soundscape } from "../../lib/soundscape";

interface BrochurePreviewModalProps {
  open: boolean;
  onClose: () => void;
}

type BrochureSide = "outside" | "inside";

/**
 * The ONLY colorful text element across the entire brochure:
 * Garet wordmark with OCTE (#7ed957) and SY (#ffb423).
 */
const OctesyWordmark: React.FC<{ className?: string }> = ({
  className = "text-2xl",
}) => (
  <span
    className={`font-garet font-bold tracking-tight inline-flex items-baseline ${className}`}
  >
    <span className="text-octe">OCTE</span>
    <span className="text-sy">SY</span>
  </span>
);

/**
 * Renders /footer.webp with a clean octagonal vector fallback.
 */
const OctesyLogoBadge: React.FC<{ sizeClass?: string }> = ({
  sizeClass = "w-14 h-14",
}) => {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      <img
        src="/footer.webp"
        alt="Octesy logo"
        onError={() => setFailed(true)}
        className={`${sizeClass} object-contain select-none`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      className={sizeClass}
      fill="none"
      aria-hidden="true"
    >
      <polygon
        points="32,4 52,12 60,32 52,52 32,60 12,52 4,32 12,12"
        stroke={BRAND_OCTE}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="15" stroke={BRAND_SY} strokeWidth="3" />
      <circle cx="32" cy="32" r="6" fill={BRAND_OCTE} />
    </svg>
  );
};

/**
 * Monochrome software-architecture isometric layer schematic for the Front Cover.
 */
const ArchitectureSchematicSvg: React.FC = () => (
  <div className="rounded-xl bg-[#111115] border border-[#F5F4F0]/22 overflow-hidden">
    <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#F5F4F0]/12">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="w-2 h-2 rounded-full border border-[#E8E3D5]" />
        <span className="w-2 h-2 rounded-full border border-[#5E5B54]" />
        <span className="w-2 h-2 rounded-full border border-[#5E5B54]" />
      </div>
      <span className="text-[9px] font-mono text-[#8E8A80]">
        octesy://core-topology.sys
      </span>
    </div>

    <svg
      viewBox="0 0 320 198"
      className="w-full h-auto block"
      aria-hidden="true"
    >
      {/* Horizontal subtle datum lines */}
      {[42, 82, 122, 162].map((y) => (
        <line
          key={y}
          x1="18"
          y1={y}
          x2="302"
          y2={y}
          stroke="#F5F4F0"
          strokeOpacity="0.05"
          strokeWidth="1"
        />
      ))}

      {/* Vertical dashed spine connectors */}
      {[
        { x: 96, y1: 60, y2: 146 },
        { x: 224, y1: 60, y2: 146 },
        { x: 160, y1: 30, y2: 174 },
      ].map((l, i) => (
        <line
          key={i}
          x1={l.x}
          y1={l.y1}
          x2={l.x}
          y2={l.y2}
          stroke="#F5F4F0"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
      ))}

      {/* Three isometric software planes (Systems / Security / Experience) */}
      {[
        { cy: 144, strokeOp: 0.34, fillOp: 0.025, width: 1.1 },
        { cy: 102, strokeOp: 0.54, fillOp: 0.045, width: 1.2 },
        { cy: 60, strokeOp: 0.85, fillOp: 0.075, width: 1.5 },
      ].map((layer, idx) => {
        const cx = 160;
        const hw = 104;
        const hh = 26;
        return (
          <g key={idx}>
            <polygon
              points={`${cx},${layer.cy - hh} ${cx + hw},${layer.cy} ${cx},${layer.cy + hh} ${cx - hw},${layer.cy}`}
              fill="#FAF9F6"
              fillOpacity={layer.fillOp}
              stroke="#FAF9F6"
              strokeOpacity={layer.strokeOp}
              strokeWidth={layer.width}
            />
            <line
              x1={cx - hw * 0.5}
              y1={layer.cy - hh * 0.5}
              x2={cx + hw * 0.5}
              y2={layer.cy + hh * 0.5}
              stroke="#F5F4F0"
              strokeOpacity="0.12"
              strokeWidth="0.9"
            />
            <line
              x1={cx + hw * 0.5}
              y1={layer.cy - hh * 0.5}
              x2={cx - hw * 0.5}
              y2={layer.cy + hh * 0.5}
              stroke="#F5F4F0"
              strokeOpacity="0.12"
              strokeWidth="0.9"
            />
            {[
              [cx, layer.cy - hh],
              [cx + hw, layer.cy],
              [cx, layer.cy + hh],
              [cx - hw, layer.cy],
            ].map(([vx, vy], vi) => (
              <circle
                key={vi}
                cx={vx}
                cy={vy}
                r={idx === 2 ? 2.4 : 1.8}
                fill={idx === 2 ? "#FAF9F6" : "#E8E3D5"}
              />
            ))}
            {idx === 2 && (
              <>
                <circle
                  cx={cx}
                  cy={layer.cy}
                  r="9"
                  fill="none"
                  stroke="#E8E3D5"
                  strokeWidth="1"
                />
                <circle cx={cx} cy={layer.cy} r="2.6" fill="#FAF9F6" />
              </>
            )}
          </g>
        );
      })}
    </svg>

    <div className="px-3 py-2 border-t border-[#F5F4F0]/12 text-center text-[8.5px] font-mono text-[#E8E3D5] tracking-[0.16em]">
      SYSTEMS · ZERO-TRUST · EXPERIENCE
    </div>
  </div>
);

/**
 * Monochrome smooth latency reduction area/line curve for Sheet 2 left panel.
 */
const LatencyTelemetrySvg: React.FC = () => {
  const opt = [0.22, 0.34, 0.48, 0.62, 0.68, 0.77, 0.82, 0.88];
  const legacy = [0.22, 0.25, 0.18, 0.28, 0.2, 0.24, 0.22, 0.26];
  const w = 300;
  const h = 112;
  const padX = 8;
  const padY = 10;
  const plotW = w - padX * 2;
  const plotH = h - padY * 2;

  const toCoords = (vals: number[]) =>
    vals.map((v, i) => ({
      x: padX + (plotW * i) / (vals.length - 1),
      y: padY + plotH * v,
    }));

  const optPts = toCoords(opt);
  const legPts = toCoords(legacy);

  const linePath = (pts: { x: number; y: number }[]) =>
    pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  const areaPath = `${linePath(optPts)} L ${optPts[optPts.length - 1].x} ${padY + plotH} L ${optPts[0].x} ${padY + plotH} Z`;

  return (
    <div className="rounded-xl bg-[#111115] border border-[#F5F4F0]/22 p-4 space-y-3">
      <div>
        <div className="text-[9px] font-mono font-medium text-[#E8E3D5] tracking-[0.14em]">
          SYSTEM TELEMETRY · P99 LATENCY
        </div>
        <div className="text-[10.5px] text-[#8E8A80] mt-0.5">
          Median response profile across unified deployments
        </div>
      </div>

      <div className="flex items-end justify-between pt-2 border-t border-[#F5F4F0]/12">
        <div>
          <div className="font-garet font-bold text-2xl text-[#FAF9F6] leading-none">
            −64%
          </div>
          <div className="text-[8.5px] font-mono text-[#8E8A80] mt-1 tracking-wider">
            P99 RESPONSE TIME
          </div>
        </div>
        <div className="text-right">
          <div className="font-garet font-bold text-2xl text-[#E8E3D5] leading-none">
            99.99%
          </div>
          <div className="text-[8.5px] font-mono text-[#8E8A80] mt-1 tracking-wider">
            UPTIME SLA
          </div>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-auto block"
        aria-label="Monochrome p99 latency reduction telemetry chart"
      >
        <defs>
          <linearGradient id="mono-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FAF9F6" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FAF9F6" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => (
          <line
            key={i}
            x1={padX}
            y1={padY + plotH * t}
            x2={w - padX}
            y2={padY + plotH * t}
            stroke="#F5F4F0"
            strokeOpacity={t === 1 ? 0.26 : 0.08}
            strokeWidth="1"
          />
        ))}

        <path
          d={linePath(legPts)}
          fill="none"
          stroke="#5E5B54"
          strokeWidth="1.4"
          strokeDasharray="4 4"
        />
        <path d={areaPath} fill="url(#mono-area)" />
        <path
          d={linePath(optPts)}
          fill="none"
          stroke="#FAF9F6"
          strokeWidth="2"
        />

        {optPts.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={i === optPts.length - 1 ? 3.5 : 2.3}
            fill="#09090B"
            stroke="#FAF9F6"
            strokeWidth="1.5"
          />
        ))}
      </svg>

      <div className="flex items-center justify-between text-[8px] font-mono text-[#8E8A80]">
        <span>MIGRATE</span>
        <span>Q1</span>
        <span>Q2</span>
        <span>Q3</span>
        <span>Q4</span>
        <span>EDGE</span>
      </div>

      <div className="flex items-center gap-4 text-[8.5px] font-mono pt-1">
        <span className="inline-flex items-center gap-1.5 text-[#C9C4B8]">
          <span className="w-3 h-0.5 bg-[#E8E3D5] inline-block" />
          Octesy Unified
        </span>
        <span className="inline-flex items-center gap-1.5 text-[#8E8A80]">
          <span className="w-3 border-t border-dashed border-[#5E5B54] inline-block" />
          Legacy Vendors
        </span>
      </div>
    </div>
  );
};

/**
 * Monochrome architectural Core Values ring — only the center logo uses color.
 */
const CoreValuesWheel: React.FC = () => {
  const cx = 150;
  const cy = 150;
  const outerR = 128;
  const innerR = 60;
  const gap = 0.055;

  const arcPath = (start: number, end: number) => {
    const x1 = cx + Math.cos(start) * outerR;
    const y1 = cy + Math.sin(start) * outerR;
    const x2 = cx + Math.cos(end) * outerR;
    const y2 = cy + Math.sin(end) * outerR;
    const x3 = cx + Math.cos(end) * innerR;
    const y3 = cy + Math.sin(end) * innerR;
    const x4 = cx + Math.cos(start) * innerR;
    const y4 = cy + Math.sin(start) * innerR;
    return [
      `M ${x1} ${y1}`,
      `A ${outerR} ${outerR} 0 0 1 ${x2} ${y2}`,
      `L ${x3} ${y3}`,
      `A ${innerR} ${innerR} 0 0 0 ${x4} ${y4}`,
      "Z",
    ].join(" ");
  };

  const quadrants = [
    {
      start: Math.PI + gap,
      end: Math.PI * 1.5 - gap,
      title: "SEC",
      sub: "ZERO-TRUST",
    },
    {
      start: Math.PI * 1.5 + gap,
      end: Math.PI * 2 - gap,
      title: "INN",
      sub: "EDGE CRAFT",
    },
    { start: gap, end: Math.PI * 0.5 - gap, title: "PTR", sub: "ONE ROOF" },
    {
      start: Math.PI * 0.5 + gap,
      end: Math.PI - gap,
      title: "QLT",
      sub: "99.99% SLA",
    },
  ];

  return (
    <div className="relative w-52 h-52 mx-auto my-2">
      <svg
        viewBox="0 0 300 300"
        className="w-full h-full"
        aria-label="Octesy core values diagram"
      >
        <circle
          cx={cx}
          cy={cy}
          r={outerR + 10}
          fill="none"
          stroke="#F5F4F0"
          strokeOpacity="0.09"
          strokeWidth="1.2"
        />
        {quadrants.map((q, idx) => {
          const mid = (q.start + q.end) / 2;
          const lx = cx + Math.cos(mid) * 94;
          const ly = cy + Math.sin(mid) * 94;
          return (
            <g key={q.title}>
              <path
                d={arcPath(q.start, q.end)}
                fill={idx % 2 === 0 ? "#16161B" : "#121216"}
                stroke={
                  idx % 2 === 0
                    ? "rgba(250,249,246,0.34)"
                    : "rgba(232,227,213,0.22)"
                }
                strokeWidth="1.5"
              />
              <text
                x={lx}
                y={ly + 1}
                textAnchor="middle"
                fill="#FAF9F6"
                className="font-garet font-bold"
                fontSize="17"
              >
                {q.title}
              </text>
              <text
                x={lx}
                y={ly + 16}
                textAnchor="middle"
                fill="#8E8A80"
                className="font-mono font-medium"
                fontSize="8.2"
              >
                {q.sub}
              </text>
            </g>
          );
        })}
        <circle
          cx={cx}
          cy={cy}
          r={innerR - 5}
          fill="#09090B"
          stroke="rgba(245,244,240,0.24)"
          strokeWidth="1.5"
        />
      </svg>

      {/* Colorful /footer.webp logo centered inside the quiet monochrome ring */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-16 h-16 flex items-center justify-center p-1">
          <OctesyLogoBadge sizeClass="w-full h-full" />
        </div>
      </div>
    </div>
  );
};

const MonochromeSeal: React.FC = () => (
  <div className="w-24 h-24 mx-auto rounded-full border border-[#F5F4F0]/14 flex items-center justify-center">
    <div className="w-20 h-20 rounded-full bg-[#111115] border border-[#F5F4F0]/26 flex items-center justify-center p-2.5">
      <OctesyLogoBadge sizeClass="w-full h-full" />
    </div>
  </div>
);

const QrMatrixSvg: React.FC = () => {
  const N = QR_MATRIX.length;
  return (
    <svg
      viewBox={`0 0 ${N} ${N}`}
      className="w-full h-full block bg-[#FAF9F6]"
      shapeRendering="crispEdges"
      aria-label="QR code linking to octesy.vercel.app"
    >
      {QR_MATRIX.map((row, r) =>
        row.map((cell, c) =>
          cell ? (
            <rect
              key={`${r}-${c}`}
              x={c}
              y={r}
              width="1"
              height="1"
              fill="#09090B"
            />
          ) : null,
        ),
      )}
    </svg>
  );
};

export const BrochurePreviewModal: React.FC<BrochurePreviewModalProps> = ({
  open,
  onClose,
}) => {
  const [side, setSide] = useState<BrochureSide>("outside");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        setSide((prev) => (prev === "outside" ? "inside" : "outside"));
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const handleDownload = () => {
    soundscape.playSuccess();
    downloadOctesyBrochure();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-1000 bg-black/92 backdrop-blur-md flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Octesy Double-Sided Tri-Fold Brochure Preview"
        >
          {/* Top Viewer Bar — restrained monochrome chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-8 py-3.5 bg-[#09090B] border-b border-[#F5F4F0]/12 shrink-0">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#141419] border border-[#F5F4F0]/18">
                <FileText className="w-4 h-4 text-[#E8E3D5]" />
              </div>
              <div>
                <div className="text-sm font-garet font-bold text-[#FAF9F6] leading-none flex items-center gap-1.5">
                  <OctesyWordmark className="text-sm" />
                  <span>Tri-Fold Brochure · 2026 Edition</span>
                </div>
                <div className="mt-1 text-[11px] font-mono text-[#8E8A80]">
                  Double-Sided Landscape A4 · 6 Panels (297 × 210 mm)
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundscape.playClick();
                  setSide((s) => (s === "outside" ? "inside" : "outside"));
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#141419] border border-[#F5F4F0]/18 text-[#E8E3D5] text-xs font-medium hover:text-[#FAF9F6] hover:border-[#F5F4F0]/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FlipHorizontal2 className="w-3.5 h-3.5 text-[#E8E3D5]" />
                <span>
                  {side === "outside" ? "Flip to Inside" : "Flip to Outside"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FAF9F6] text-[#09090B] text-xs font-bold hover:bg-[#E8E3D5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundscape.playClick();
                  onClose();
                }}
                aria-label="Close brochure preview"
                className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#141419] border border-[#F5F4F0]/14 text-[#C9C4B8] hover:text-[#FAF9F6] hover:border-[#F5F4F0]/35 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center Canvas */}
          <div className="flex-1 overflow-auto px-4 sm:px-8 py-6 sm:py-8 flex flex-col items-center justify-start">
            {/* Side Toggle */}
            <div className="mb-5 inline-flex items-center gap-1 p-1 rounded-lg bg-[#111115] border border-[#F5F4F0]/14">
              <button
                type="button"
                onClick={() => {
                  soundscape.playClick();
                  setSide("outside");
                }}
                className={`px-4 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                  side === "outside"
                    ? "bg-[#FAF9F6] text-[#09090B] font-bold"
                    : "text-[#8E8A80] hover:text-[#FAF9F6]"
                }`}
              >
                Outside · Profile | Overview | Cover
              </button>
              <button
                type="button"
                onClick={() => {
                  soundscape.playClick();
                  setSide("inside");
                }}
                className={`px-4 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                  side === "inside"
                    ? "bg-[#FAF9F6] text-[#09090B] font-bold"
                    : "text-[#8E8A80] hover:text-[#FAF9F6]"
                }`}
              >
                Inside · Why Us | Contact | Main Products
              </button>
            </div>

            <div className="w-full max-w-6xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={side}
                  initial={{
                    opacity: 0,
                    rotateY: side === "inside" ? -8 : 8,
                    scale: 0.99,
                  }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    rotateY: side === "inside" ? 8 : -8,
                    scale: 0.99,
                  }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformPerspective: 1400 }}
                  className="grid grid-cols-1 lg:grid-cols-3 rounded-lg overflow-hidden shadow-[0_36px_90px_-24px_rgba(0,0,0,0.95)] border border-[#F5F4F0]/18 bg-[#09090B]"
                >
                  {side === "outside" ? (
                    <>
                      {/* OUTSIDE PANEL 1 — COMPANY HIGHLIGHTS & EXPERTISE */}
                      <div className="relative bg-[#09090B] text-[#FAF9F6] p-7 flex flex-col justify-between gap-6 lg:border-r lg:border-dashed lg:border-[#F5F4F0]/14">
                        <div
                          aria-hidden="true"
                          className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-7 bg-linear-to-l from-black/50 to-transparent"
                        />

                        <div className="relative space-y-5">
                          <div className="pt-2 border-t border-[#F5F4F0]/12">
                            <div className="text-[9.5px] font-mono text-[#8E8A80] tracking-[0.14em]">
                              01 / COMPANY PROFILE
                            </div>
                            <h3 className="mt-2 font-garet font-bold text-[26px] leading-[1.08] text-[#FAF9F6]">
                              Company
                              <br />
                              Highlights
                            </h3>
                            <p className="mt-2.5 text-[11.5px] text-[#C9C4B8] leading-relaxed">
                              Engineering resilience measured in real production
                              systems, verified audits, and continuous uptime.
                            </p>
                          </div>

                          {/* Clean hairline-divided 2×2 metric grid */}
                          <div className="grid grid-cols-2 border-y border-[#F5F4F0]/22">
                            {BROCHURE_HIGHLIGHTS.map((item, idx) => (
                              <div
                                key={item.title}
                                className={`py-4 ${
                                  idx % 2 === 1
                                    ? "pl-4 border-l border-[#F5F4F0]/12"
                                    : "pr-4"
                                } ${idx < 2 ? "border-b border-[#F5F4F0]/12" : ""}`}
                              >
                                <div className="text-[9px] font-mono text-[#5E5B54]">
                                  0{idx + 1}
                                </div>
                                <div className="mt-1 font-garet font-bold text-[26px] leading-none text-[#FAF9F6]">
                                  {item.value}
                                </div>
                                <div className="mt-1.5 text-[11px] font-semibold text-[#E8E3D5]">
                                  {item.title}
                                </div>
                                <div className="mt-0.5 text-[10px] text-[#8E8A80] leading-snug">
                                  {item.sub}
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Clean monochrome HQ strip */}
                          <div className="rounded-xl bg-[#111115] border border-[#F5F4F0]/22 px-4 py-3.5">
                            <div className="font-garet font-bold text-sm text-[#FAF9F6]">
                              Built in Dhaka · Est. 2026
                            </div>
                            <div className="mt-1 text-[9.5px] font-mono text-[#E8E3D5] tracking-[0.12em]">
                              APAC · EUROPE · NORTH AMERICA
                            </div>
                          </div>

                          {/* Core Expertise */}
                          <div>
                            <div className="text-[9px] font-mono text-[#8E8A80] tracking-[0.14em] pb-2 border-b border-[#F5F4F0]/22">
                              CORE EXPERTISE
                            </div>
                            <div className="divide-y divide-[#F5F4F0]/10">
                              {BROCHURE_EXPERTISE.map((exp) => (
                                <div
                                  key={exp.title}
                                  className="py-3 flex items-start gap-3"
                                >
                                  <span
                                    className="mt-1.5 w-1.5 h-1.5 bg-[#E8E3D5] shrink-0"
                                    aria-hidden="true"
                                  />
                                  <div>
                                    <div className="font-garet font-semibold text-[13px] text-[#FAF9F6] leading-tight">
                                      {exp.title}
                                    </div>
                                    <p className="mt-1 text-[11px] text-[#C9C4B8] leading-snug">
                                      {exp.detail}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="relative pt-2 border-t border-[#F5F4F0]/12 text-[9px] font-mono text-[#8E8A80] tracking-[0.1em]">
                          ITaaS · CLOUD SYSTEMS · SECURITY
                        </div>
                      </div>

                      {/* OUTSIDE PANEL 2 — ABOUT US, MISSION, VISION & CORE VALUES */}
                      <div className="relative bg-[#09090B] text-[#FAF9F6] p-7 flex flex-col justify-between gap-5 lg:border-r lg:border-dashed lg:border-[#F5F4F0]/14">
                        <div
                          aria-hidden="true"
                          className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-6 bg-linear-to-r from-black/45 to-transparent"
                        />
                        <div
                          aria-hidden="true"
                          className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-6 bg-linear-to-l from-black/45 to-transparent"
                        />

                        <div className="relative space-y-4">
                          <div className="pt-2 border-t border-[#F5F4F0]/12">
                            <div className="text-[9.5px] font-mono text-[#8E8A80] tracking-[0.14em]">
                              02 / OVERVIEW
                            </div>
                            <h3 className="mt-2 font-garet font-bold text-[26px] leading-[1.08] text-[#FAF9F6]">
                              About Octesy
                            </h3>
                          </div>

                          <p className="text-[11.5px] text-[#C9C4B8] leading-relaxed">
                            Founded in Dhaka, Octesy is a full-spectrum ITaaS
                            and software engineering firm replacing fragmented
                            vendor chains with one unified team. We deliver
                            resilient cloud platforms, zero-trust security, and
                            spatial digital products built for global scale.
                          </p>

                          <div className="border-y border-[#F5F4F0]/22 divide-y divide-[#F5F4F0]/12">
                            <div className="py-3.5">
                              <div className="text-[9px] font-mono font-semibold text-[#E8E3D5] tracking-[0.14em]">
                                OUR MISSION
                              </div>
                              <p className="mt-1.5 text-[11px] text-[#FAF9F6] leading-relaxed">
                                {MISSION_VISION_PROSPECTS.mission}
                              </p>
                            </div>
                            <div className="py-3.5">
                              <div className="text-[9px] font-mono font-semibold text-[#E8E3D5] tracking-[0.14em]">
                                OUR VISION
                              </div>
                              <p className="mt-1.5 text-[11px] text-[#FAF9F6] leading-relaxed">
                                {MISSION_VISION_PROSPECTS.vision}
                              </p>
                            </div>
                          </div>

                          <div className="pt-1">
                            <div className="text-center text-[9px] font-mono text-[#8E8A80] tracking-[0.18em]">
                              CORE VALUES
                            </div>
                            <CoreValuesWheel />
                          </div>

                          <div className="grid grid-cols-2 gap-x-4 gap-y-3 pt-1">
                            {BROCHURE_VALUES.map((val) => (
                              <div
                                key={val.key}
                                className="flex items-start gap-2"
                              >
                                <span className="text-[9px] font-mono text-[#8E8A80] mt-0.5">
                                  {val.code}
                                </span>
                                <div>
                                  <div className="font-garet font-bold text-[11px] text-[#FAF9F6] leading-tight">
                                    {val.key}
                                  </div>
                                  <div className="text-[9.5px] text-[#8E8A80] leading-tight mt-0.5">
                                    {val.label}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="relative pt-2 border-t border-[#F5F4F0]/12 text-center text-[9px] font-mono text-[#8E8A80] tracking-[0.12em]">
                          DHAKA, BANGLADESH · GLOBAL EDGE
                        </div>
                      </div>

                      {/* OUTSIDE PANEL 3 — FRONT COVER */}
                      <div className="relative bg-[#070709] text-[#FAF9F6] p-7 flex flex-col justify-between gap-5">
                        <div
                          aria-hidden="true"
                          className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-7 bg-linear-to-r from-black/55 to-transparent"
                        />

                        <div className="relative flex items-center justify-between pt-2 border-t border-[#F5F4F0]/12 text-[9px] font-mono text-[#8E8A80] tracking-[0.12em]">
                          <span>EDITION 01 · 2026</span>
                          <span>ITaaS &amp; SOFTWARE</span>
                        </div>

                        <div className="relative flex flex-col items-center text-center py-2">
                          <OctesyLogoBadge sizeClass="w-24 h-24 sm:w-28 sm:h-28" />
                          <OctesyWordmark className="text-5xl mt-3 leading-none" />
                          <div className="mt-2.5 text-[9.5px] font-mono text-[#8E8A80] tracking-[0.18em]">
                            SYSTEMS · SECURITY · EXPERIENCE
                          </div>
                        </div>

                        <div className="relative">
                          <ArchitectureSchematicSvg />
                        </div>

                        <div className="relative space-y-3">
                          <h2 className="font-garet font-bold text-[24px] leading-[1.14] text-[#FAF9F6]">
                            Building tomorrow&apos;s
                            <br />
                            <span className="text-[#E8E3D5]">
                              digital systems today.
                            </span>
                          </h2>
                          <div className="h-px bg-[#F5F4F0]/22" />
                          <p className="text-[12px] text-[#C9C4B8] leading-relaxed">
                            Octesy runs your systems, security, and digital
                            experience under one accountable roof.
                          </p>
                        </div>

                        <div className="relative pt-2 border-t border-[#F5F4F0]/12 flex items-center justify-between text-[9px] font-mono tracking-[0.12em]">
                          <span className="text-[#8E8A80]">
                            EST. 2026 · DHAKA HQ
                          </span>
                          <span className="text-[#E8E3D5]">
                            OCTESY.VERCEL.APP
                          </span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* INSIDE PANEL 1 — WHY WORK WITH US & LATENCY TELEMETRY */}
                      <div className="relative bg-[#09090B] text-[#FAF9F6] p-7 flex flex-col justify-between gap-6 lg:border-r lg:border-dashed lg:border-[#F5F4F0]/14">
                        <div
                          aria-hidden="true"
                          className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-7 bg-linear-to-l from-black/50 to-transparent"
                        />

                        <div className="relative space-y-5">
                          <div className="pt-2 border-t border-[#F5F4F0]/12">
                            <div className="text-[9.5px] font-mono text-[#8E8A80] tracking-[0.14em]">
                              03 / PARTNERSHIP
                            </div>
                            <h3 className="mt-2 font-garet font-bold text-[26px] leading-[1.08] text-[#FAF9F6]">
                              Why Work
                              <br />
                              With Us
                            </h3>
                          </div>

                          <div className="border-t border-[#F5F4F0]/22 divide-y divide-[#F5F4F0]/10">
                            {BROCHURE_WHY_US.map((pt, i) => (
                              <div
                                key={pt}
                                className="py-3 flex items-start gap-3"
                              >
                                <span className="font-mono text-[10px] font-semibold text-[#E8E3D5] mt-0.5 shrink-0">
                                  0{i + 1}
                                </span>
                                <p className="text-[11.5px] text-[#FAF9F6] leading-snug">
                                  {pt}
                                </p>
                              </div>
                            ))}
                          </div>

                          <LatencyTelemetrySvg />
                        </div>

                        <div className="relative pt-2 border-t border-[#F5F4F0]/12 text-[9px] font-mono text-[#8E8A80] tracking-[0.12em]">
                          VERIFIED ENGINEERING IMPACT
                        </div>
                      </div>

                      {/* INSIDE PANEL 2 — SEAL, PROSPECTS & CONTACT INFO */}
                      <div className="relative bg-[#09090B] text-[#FAF9F6] p-7 flex flex-col justify-between gap-5 lg:border-r lg:border-dashed lg:border-[#F5F4F0]/14">
                        <div
                          aria-hidden="true"
                          className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-6 bg-linear-to-r from-black/45 to-transparent"
                        />
                        <div
                          aria-hidden="true"
                          className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-6 bg-linear-to-l from-black/45 to-transparent"
                        />

                        <div className="relative space-y-5 pt-2 border-t border-[#F5F4F0]/12">
                          <MonochromeSeal />

                          <div>
                            <div className="text-center text-[9px] font-mono text-[#8E8A80] tracking-[0.16em]">
                              ROADMAP &amp; DIRECTION
                            </div>
                            <h3 className="mt-1 text-center font-garet font-bold text-[22px] text-[#FAF9F6]">
                              Future Prospects
                            </h3>

                            <div className="mt-4 relative pl-6 space-y-4">
                              <span
                                aria-hidden="true"
                                className="absolute left-[5px] top-1.5 bottom-1.5 w-px bg-[#F5F4F0]/22"
                              />
                              {BROCHURE_PROSPECTS.map((pr) => (
                                <div key={pr.horizon} className="relative">
                                  <span
                                    aria-hidden="true"
                                    className="absolute -left-[22px] top-1 w-2.5 h-2.5 rounded-full bg-[#09090B] border border-[#E8E3D5]"
                                  />
                                  <div className="text-[9.5px] font-mono font-semibold text-[#E8E3D5] tracking-wider">
                                    {pr.horizon}
                                  </div>
                                  <p className="mt-0.5 text-[11px] text-[#FAF9F6] leading-snug">
                                    {pr.text}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Distinguished Contact Information Panel */}
                          <div className="rounded-xl bg-[#111115] border border-[#F5F4F0]/22 p-5 space-y-3">
                            <div className="pb-2.5 border-b border-[#F5F4F0]/12">
                              <div className="text-[9px] font-mono text-[#8E8A80] tracking-[0.14em]">
                                DIRECT INQUIRIES
                              </div>
                              <h4 className="mt-1 font-garet font-bold text-lg text-[#FAF9F6]">
                                Contact Information
                              </h4>
                            </div>

                            <div className="divide-y divide-[#F5F4F0]/8">
                              <a
                                href="https://octesy.vercel.app"
                                target="_blank"
                                rel="noreferrer"
                                className="py-2.5 block group"
                              >
                                <div className="text-[8.5px] font-mono text-[#8E8A80] tracking-wider">
                                  WEBSITE
                                </div>
                                <div className="text-[12.5px] font-semibold text-[#FAF9F6] group-hover:underline inline-flex items-center gap-1 mt-0.5">
                                  <span>octesy.vercel.app</span>
                                  <ArrowUpRight className="w-3 h-3 text-[#E8E3D5]" />
                                </div>
                              </a>

                              <a
                                href="mailto:hello@octesy.com"
                                className="py-2.5 block group"
                              >
                                <div className="text-[8.5px] font-mono text-[#8E8A80] tracking-wider">
                                  EMAIL
                                </div>
                                <div className="text-[12.5px] font-semibold text-[#FAF9F6] group-hover:underline mt-0.5">
                                  hello@octesy.com
                                </div>
                              </a>

                              <div className="py-2.5">
                                <div className="text-[8.5px] font-mono text-[#8E8A80] tracking-wider">
                                  LEADERSHIP
                                </div>
                                <div className="text-[12px] font-semibold text-[#FAF9F6] mt-0.5">
                                  Mustaquim Ahmad · Tanvir Rahman
                                </div>
                              </div>

                              <div className="pt-2.5">
                                <div className="text-[8.5px] font-mono text-[#8E8A80] tracking-wider">
                                  HEADQUARTERS
                                </div>
                                <div className="text-[12px] font-semibold text-[#FAF9F6] mt-0.5">
                                  Dhaka, Bangladesh → Global Edge
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="relative pt-2 border-t border-[#F5F4F0]/12 text-center">
                          <OctesyWordmark className="text-2xl leading-none" />
                          <div className="mt-1.5 text-[8.5px] font-mono text-[#8E8A80] tracking-[0.14em]">
                            © 2026 OCTESY · ALL RIGHTS RESERVED
                          </div>
                        </div>
                      </div>

                      {/* INSIDE PANEL 3 — DISTINGUISHED EDITORIAL INDEX OF 6 MAIN PRODUCTS + QR */}
                      <div className="relative bg-[#09090B] text-[#FAF9F6] p-7 flex flex-col justify-between gap-5">
                        <div
                          aria-hidden="true"
                          className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-7 bg-linear-to-r from-black/50 to-transparent"
                        />

                        <div className="relative space-y-4">
                          <div className="pt-2 border-t border-[#F5F4F0]/12">
                            <div className="text-[9.5px] font-mono text-[#8E8A80] tracking-[0.14em]">
                              04 / PLATFORMS
                            </div>
                            <h3 className="mt-2 font-garet font-bold text-[26px] leading-[1.08] text-[#FAF9F6]">
                              Main Products
                            </h3>
                            <p className="mt-1.5 text-[11px] text-[#C9C4B8]">
                              Six flagship platforms engineered and operated by
                              Octesy.
                            </p>
                          </div>

                          {/* Clean typographic hairline list — NO garish colored boxes */}
                          <div className="border-y border-[#F5F4F0]/22 divide-y divide-[#F5F4F0]/12">
                            {BROCHURE_MAIN_PRODUCTS.map((prod, i) => (
                              <div
                                key={prod.id}
                                className="py-3 flex items-start gap-3"
                              >
                                <span className="font-mono text-[10px] font-semibold text-[#E8E3D5] mt-1 shrink-0">
                                  0{i + 1}
                                </span>
                                <div className="min-w-0">
                                  <div className="font-garet font-bold text-[15px] text-[#FAF9F6] leading-tight">
                                    {prod.name}
                                  </div>
                                  <div className="mt-0.5 text-[8.5px] font-mono uppercase text-[#8E8A80] tracking-[0.1em]">
                                    {prod.tag}
                                  </div>
                                  <p className="mt-1 text-[11px] text-[#C9C4B8] leading-snug">
                                    {prod.summary}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Refined horizontal monochrome QR card */}
                          <div className="rounded-xl bg-[#111115] border border-[#F5F4F0]/22 p-4 flex items-center gap-4">
                            <div className="w-20 h-20 rounded-lg bg-[#FAF9F6] p-1.5 shrink-0">
                              <QrMatrixSvg />
                            </div>
                            <div className="min-w-0 space-y-1">
                              <div className="text-[8.5px] font-mono text-[#E8E3D5] tracking-[0.14em]">
                                DIGITAL PORTFOLIO
                              </div>
                              <div className="font-garet font-bold text-sm text-[#FAF9F6] leading-tight">
                                Scan to explore
                              </div>
                              <p className="text-[10px] text-[#C9C4B8] leading-snug">
                                Open live demos, architecture notes, and request
                                a 360° diagnostic.
                              </p>
                              <a
                                href="https://octesy.vercel.app"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-block text-[9.5px] font-mono font-semibold text-[#FAF9F6] tracking-wider hover:underline pt-0.5"
                              >
                                OCTESY.VERCEL.APP
                              </a>
                            </div>
                          </div>
                        </div>

                        <div className="relative pt-2 border-t border-[#F5F4F0]/12 text-[9px] font-mono text-[#8E8A80] tracking-[0.12em]">
                          SIX FLAGSHIP PLATFORMS
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>

              <p className="mt-4 text-center text-[11px] font-mono text-[#8E8A80]">
                Print double-sided (flip on short edge) at 100% scale on A4
                landscape paper and fold along the dashed guides.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
