import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Server,
  Globe,
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  Loader2,
  Download,
  AlertTriangle,
  XCircle,
  ScanLine,
} from "lucide-react";
import { AUDIT_DELIVERABLES } from "../../data/octesyData";
import {
  runLiveDomainAudit,
  submitAuditRequest,
  type LiveAuditResult,
} from "../../lib/api";
import { soundscape } from "../../lib/soundscape";

interface AuditPageProps {
  onBackHome: () => void;
}

type AuditScope = "Cyber Security" | "Infrastructure" | "Global SEO";

const SCOPE_OPTIONS: {
  id: AuditScope;
  title: string;
  description: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    id: "Cyber Security",
    title: "Cyber Security",
    description: "Endpoint exposure, TLS posture & auth boundary testing.",
    icon: Shield,
  },
  {
    id: "Infrastructure",
    title: "Infrastructure",
    description: "Edge routing, TTFB latency & cloud bottleneck diagnostics.",
    icon: Server,
  },
  {
    id: "Global SEO",
    title: "Global SEO",
    description: "Core Web Vitals, schema structure & competitive index.",
    icon: Globe,
  },
];

export const AuditPage: React.FC<AuditPageProps> = ({ onBackHome }) => {
  // Live Instant Scanner state
  const [scanUrl, setScanUrl] = useState("");
  const [scanning, setScanning] = useState(false);
  const [scanError, setScanError] = useState("");
  const [scanResult, setScanResult] = useState<LiveAuditResult | null>(null);

  // Full 360° Request Intake state
  const [selectedScopes, setSelectedScopes] = useState<AuditScope[]>([
    "Cyber Security",
  ]);
  const [formData, setFormData] = useState({
    fullName: "",
    designation: "",
    companyName: "",
    companyEmail: "",
    companyUrl: "",
    whatsappNumber: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [receiptId, setReceiptId] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleScope = (scope: AuditScope) => {
    soundscape.playClick();
    setSelectedScopes((prev) =>
      prev.includes(scope)
        ? prev.length > 1
          ? prev.filter((s) => s !== scope)
          : prev
        : [...prev, scope],
    );
  };

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleRunLiveScan = async (e: React.FormEvent) => {
    e.preventDefault();
    setScanError("");
    if (!scanUrl.trim()) {
      setScanError(
        "Enter a public domain name to inspect (e.g., octesy.vercel.app).",
      );
      return;
    }

    setScanning(true);
    try {
      const result = await runLiveDomainAudit(scanUrl.trim());
      setScanResult(result);
      soundscape.playSuccess();
      if (!formData.companyUrl) {
        updateField("companyUrl", result.url);
      }
    } catch (err) {
      setScanError(
        err instanceof Error ? err.message : "Unable to scan domain right now.",
      );
    } finally {
      setScanning(false);
    }
  };

  const handleDownloadReport = () => {
    if (!scanResult) return;
    const lines = [
      `OCTESY LIVE 360° DIAGNOSTIC REPORT`,
      `Target: ${scanResult.url}`,
      `Scanned: ${scanResult.scannedAt}`,
      `Overall Score: ${scanResult.score}/100 (Grade ${scanResult.grade})`,
      `Measured TTFB: ${scanResult.ttfbMs} ms (HTTP ${scanResult.status})`,
      `Breakdown — Security: ${scanResult.categories.security}% | Performance: ${scanResult.categories.performance}% | SEO: ${scanResult.categories.seo}%`,
      ``,
      `CHECKS:`,
      ...scanResult.checks.map(
        (c) =>
          `[${c.status.toUpperCase()}] ${c.category} · ${c.name} (${c.points}/${c.maxPoints}) — ${c.detail}`,
      ),
    ];
    const blob = new Blob([lines.join("\n")], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Octesy-Audit-${scanResult.hostname}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const {
      fullName,
      designation,
      companyName,
      companyEmail,
      companyUrl,
      whatsappNumber,
    } = formData;
    if (
      !fullName.trim() ||
      !designation.trim() ||
      !companyName.trim() ||
      !companyEmail.trim() ||
      !companyUrl.trim() ||
      !whatsappNumber.trim()
    ) {
      setError(
        "All six organization fields are required to initiate your 360° diagnostic.",
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(companyEmail.trim())) {
      setError("Please enter a valid company email address.");
      return;
    }

    if (
      !/^(https?:\/\/)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(companyUrl.trim())
    ) {
      setError(
        "Please enter a valid company domain or URL (e.g., https://example.com).",
      );
      return;
    }

    if (whatsappNumber.replace(/\D/g, "").length < 8) {
      setError("Please include a valid WhatsApp number with country code.");
      return;
    }

    setSubmitting(true);
    try {
      const receipt = await submitAuditRequest({
        fullName: fullName.trim(),
        designation: designation.trim(),
        companyName: companyName.trim(),
        companyEmail: companyEmail.trim(),
        companyUrl: companyUrl.trim(),
        whatsappNumber: whatsappNumber.trim(),
        scopes: selectedScopes,
      });
      setReceiptId(receipt.id);
      soundscape.playSuccess();
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to submit request right now. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello Octesy, I requested a 360° Digital Health Check for ${formData.companyName} (${formData.companyUrl}) [${receiptId}] covering: ${selectedScopes.join(", ")}.`,
  );

  return (
    <section className="relative min-h-screen bg-[#070709] text-[#FAF9F6] pt-32 pb-28 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-330 px-4 sm:px-8 space-y-16">
        <div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-mono text-[#8E8A80] hover:text-[#FAF9F6] transition-colors mb-10 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Octesy Overview</span>
          </button>

          <div className="max-w-3xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E8A80] mb-3">
              Live Diagnostics &amp; Deep Audit
            </p>
            <h1
              className="font-garet font-bold tracking-tight text-[#FAF9F6] leading-[0.98] uppercase text-balance"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.75rem)" }}
            >
              360° Audit
            </h1>
            <p className="mt-5 text-base text-[#C9C4B8] leading-relaxed">
              Run an instant live check of your domain&apos;s security headers,
              transport latency, and SEO metadata—or request a full manual
              engineering assessment in 24–48 hours.
            </p>
          </div>
        </div>

        {/* LIVE INSTANT DOMAIN SCANNER */}
        <div className="rounded-2xl bg-[#111115] border border-[#F5F4F0]/18 p-6 sm:p-9 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#070709] border border-[#F5F4F0]/16 flex items-center justify-center text-[#E8E3D5]">
                <ScanLine className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-garet text-lg sm:text-xl font-bold text-[#FAF9F6]">
                  Instant Live Domain Scan
                </h2>
                <p className="text-xs text-[#8E8A80]">
                  Inspects real HTTPS, security headers, compression, TTFB &amp;
                  metadata.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 text-[10.5px] font-mono text-[#8E8A80]">
              {["octesy.vercel.app", "github.com"].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => setScanUrl(sample)}
                  className="px-2.5 py-1 rounded-md border border-[#F5F4F0]/14 hover:text-[#FAF9F6] hover:border-[#F5F4F0]/35 transition-colors cursor-pointer"
                >
                  Try {sample}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleRunLiveScan}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="text"
              value={scanUrl}
              onChange={(e) => setScanUrl(e.target.value)}
              placeholder="Enter domain (e.g., yourcompany.com)"
              aria-label="Domain to scan"
              className="flex-1 px-4 py-3.5 rounded-xl bg-[#070709] border border-[#F5F4F0]/18 text-sm text-[#FAF9F6] placeholder:text-[#5E5B54] focus:outline-none focus:border-[#FAF9F6] font-mono"
            />
            <button
              type="submit"
              disabled={scanning}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#FAF9F6] text-[#070709] text-sm font-bold hover:bg-[#E8E3D5] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {scanning ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Scanning...</span>
                </>
              ) : (
                <span>Run Live Scan</span>
              )}
            </button>
          </form>

          {scanError && (
            <p
              role="alert"
              className="text-xs font-mono text-[#E8E3D5] bg-[#070709] border border-[#F5F4F0]/22 rounded-lg px-4 py-3"
            >
              {scanError}
            </p>
          )}

          <AnimatePresence>
            {scanResult && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="pt-6 border-t border-[#F5F4F0]/14 space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-4 flex items-center gap-5">
                    <div className="w-20 h-20 rounded-2xl bg-[#070709] border border-[#F5F4F0]/28 flex flex-col items-center justify-center shrink-0">
                      <span className="font-garet text-3xl font-bold text-[#FAF9F6] leading-none">
                        {scanResult.grade}
                      </span>
                      <span className="text-[10px] font-mono text-[#E8E3D5] mt-1">
                        {scanResult.score}/100
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-xs text-[#E8E3D5] truncate">
                        {scanResult.hostname}
                      </div>
                      <div className="text-xs text-[#8E8A80] mt-1 font-mono">
                        HTTP {scanResult.status} · {scanResult.ttfbMs} ms TTFB
                      </div>
                      <button
                        type="button"
                        onClick={handleDownloadReport}
                        className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-mono text-[#FAF9F6] underline underline-offset-4 hover:text-[#E8E3D5] cursor-pointer"
                      >
                        <Download className="w-3 h-3" />
                        <span>Download Report</span>
                      </button>
                    </div>
                  </div>

                  <div className="md:col-span-8 grid grid-cols-3 gap-4">
                    {[
                      {
                        label: "Security",
                        value: scanResult.categories.security,
                      },
                      {
                        label: "Performance",
                        value: scanResult.categories.performance,
                      },
                      { label: "SEO", value: scanResult.categories.seo },
                    ].map((cat) => (
                      <div
                        key={cat.label}
                        className="p-4 rounded-xl bg-[#070709] border border-[#F5F4F0]/12"
                      >
                        <div className="text-[10px] font-mono text-[#8E8A80] uppercase">
                          {cat.label}
                        </div>
                        <div className="mt-1 font-garet text-2xl font-bold text-[#FAF9F6]">
                          {cat.value}%
                        </div>
                        <div className="mt-2 h-1 w-full bg-[#F5F4F0]/10 overflow-hidden rounded-full">
                          <div
                            className="h-full bg-[#E8E3D5] transition-all duration-500"
                            style={{ width: `${cat.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Checks list */}
                <div className="divide-y divide-[#F5F4F0]/10 border-y border-[#F5F4F0]/14">
                  {scanResult.checks.map((chk) => (
                    <div
                      key={`${chk.category}-${chk.name}`}
                      className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center text-xs"
                    >
                      <div className="sm:col-span-4 flex items-center gap-2.5 font-medium text-[#FAF9F6]">
                        {chk.status === "pass" ? (
                          <CheckCircle2 className="w-4 h-4 text-[#7ed957] shrink-0" />
                        ) : chk.status === "warn" ? (
                          <AlertTriangle className="w-4 h-4 text-[#ffb423] shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-[#E8E3D5] shrink-0" />
                        )}
                        <span>{chk.name}</span>
                      </div>
                      <div className="sm:col-span-6 text-[#C9C4B8]">
                        {chk.detail}
                      </div>
                      <div className="sm:col-span-2 sm:text-right font-mono text-[#8E8A80]">
                        {chk.points}/{chk.maxPoints}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* FULL 360° MANUAL AUDIT INTAKE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-garet text-2xl font-bold text-[#FAF9F6]">
              Deep Audit Deliverables
            </h2>
            <div className="rounded-2xl bg-[#111115] border border-[#F5F4F0]/16 p-6 divide-y divide-[#F5F4F0]/10">
              {AUDIT_DELIVERABLES.map((item) => (
                <div key={item.index} className="py-4 first:pt-0 last:pb-0">
                  <div className="font-garet text-sm font-bold text-[#FAF9F6]">
                    {item.index}. {item.title}
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-[#8E8A80] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-7 sm:p-10 rounded-2xl bg-[#111115] border border-[#F5F4F0]/18">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="audit-success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-10 text-center space-y-6"
                  >
                    <div className="mx-auto w-14 h-14 rounded-full bg-[#070709] border border-[#F5F4F0]/28 flex items-center justify-center text-[#FAF9F6]">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-[#E8E3D5] tracking-[0.18em] uppercase">
                        Queued · Ref {receiptId}
                      </div>
                      <h3 className="mt-2 font-garet text-2xl sm:text-3xl font-bold text-[#FAF9F6]">
                        360° Audit Scheduled
                      </h3>
                      <p className="mt-3 text-sm text-[#C9C4B8] max-w-lg mx-auto leading-relaxed">
                        Your diagnostic request for{" "}
                        <span className="font-semibold text-[#FAF9F6]">
                          {formData.companyName}
                        </span>{" "}
                        is queued across {selectedScopes.join(", ")}. Expect
                        your full report within 24–48 hours.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                      <a
                        href={`https://wa.me/8801700000000?text=${whatsappText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#FAF9F6] text-[#070709] font-bold text-sm hover:bg-[#E8E3D5] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Open WhatsApp Signal</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="px-6 py-3.5 rounded-xl border border-[#F5F4F0]/22 text-[#E8E3D5] hover:text-[#FAF9F6] text-sm font-medium transition-colors cursor-pointer"
                      >
                        Submit Another Domain
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="audit-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-7"
                    noValidate
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <label className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8E8A80]">
                          Step 1. Select Audit Scope
                        </label>
                        <span className="text-[11px] text-[#8E8A80]">
                          Pick one or more
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {SCOPE_OPTIONS.map((opt) => {
                          const Icon = opt.icon;
                          const selected = selectedScopes.includes(opt.id);
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => toggleScope(opt.id)}
                              className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                                selected
                                  ? "bg-[#FAF9F6] text-[#070709] border-[#FAF9F6]"
                                  : "bg-[#070709] text-[#FAF9F6] border-[#F5F4F0]/14 hover:border-[#F5F4F0]/35"
                              }`}
                            >
                              <Icon className="w-4 h-4 mb-3" />
                              <div className="font-garet font-bold text-xs">
                                {opt.title}
                              </div>
                              <p
                                className={`mt-1 text-[10.5px] leading-snug ${
                                  selected ? "text-[#3F3D38]" : "text-[#8E8A80]"
                                }`}
                              >
                                {opt.description}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        ["fullName", "Full Name", "Amina Rahman", "text"],
                        [
                          "designation",
                          "Role / Designation",
                          "VP of Engineering",
                          "text",
                        ],
                        [
                          "companyName",
                          "Company Name",
                          "Meridian Labs",
                          "text",
                        ],
                        [
                          "companyEmail",
                          "Company Email",
                          "amina@company.com",
                          "email",
                        ],
                        [
                          "companyUrl",
                          "Production Domain",
                          "https://company.com",
                          "url",
                        ],
                        [
                          "whatsappNumber",
                          "WhatsApp Number",
                          "+880 17XX-XXXXXX",
                          "tel",
                        ],
                      ].map(([key, label, placeholder, type]) => (
                        <div key={key}>
                          <label
                            htmlFor={`audit-${key}`}
                            className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#8E8A80] mb-2"
                          >
                            {label}
                          </label>
                          <input
                            id={`audit-${key}`}
                            type={type}
                            value={formData[key as keyof typeof formData]}
                            onChange={(e) =>
                              updateField(
                                key as keyof typeof formData,
                                e.target.value,
                              )
                            }
                            placeholder={placeholder}
                            className="w-full px-4 py-3 rounded-xl bg-[#070709] border border-[#F5F4F0]/16 text-sm text-[#FAF9F6] placeholder:text-[#5E5B54] focus:outline-none focus:border-[#FAF9F6]"
                          />
                        </div>
                      ))}
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="text-xs font-mono text-[#E8E3D5] bg-[#070709] border border-[#F5F4F0]/25 rounded-lg px-3.5 py-2.5"
                      >
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#FAF9F6] text-[#070709] text-sm font-bold hover:bg-[#E8E3D5] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting Request...</span>
                        </>
                      ) : (
                        <span>Request Full 360° Diagnostic</span>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
