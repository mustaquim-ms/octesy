import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowRight,
  FileText,
  Download,
  ShieldCheck,
  Copy,
  Check,
  Layers,
  Compass,
  FolderKanban,
} from "lucide-react";
import { OCTESY_PRODUCTS, CASE_STUDIES } from "../../data/octesyData";
import { downloadOctesyBrochure } from "../../lib/brochure";
import { soundscape } from "../../lib/soundscape";
import type { AppRoute } from "../layout/Navbar";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onPreviewBrochure: () => void;
}

interface CommandItem {
  id: string;
  group: "Quick Actions" | "Navigation" | "Platforms" | "Case Studies";
  label: string;
  sublabel?: string;
  keywords: string;
  icon: React.FC<{ className?: string }>;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onNavigate,
  onPreviewBrochure,
}) => {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const runAndClose = (fn: () => void) => () => {
      soundscape.playSelect();
      onClose();
      fn();
    };

    const quick: CommandItem[] = [
      {
        id: "act-audit",
        group: "Quick Actions",
        label: "Run Live 360° Security & Speed Audit",
        sublabel: "Scan headers, TLS, TTFB & SEO on any domain",
        keywords: "audit scan security speed seo check domain",
        icon: ShieldCheck,
        action: runAndClose(() => onNavigate("audit")),
      },
      {
        id: "act-brochure-preview",
        group: "Quick Actions",
        label: "Preview Dark Tri-Fold Brochure",
        sublabel: "Interactive 6-panel A4 preview",
        keywords: "brochure preview pdf print trifold",
        icon: FileText,
        action: runAndClose(() => onPreviewBrochure()),
      },
      {
        id: "act-brochure-dl",
        group: "Quick Actions",
        label: "Download Brochure (PDF)",
        sublabel: "Octesy-Trifold-Brochure-2026.pdf",
        keywords: "download brochure pdf export",
        icon: Download,
        action: runAndClose(() => downloadOctesyBrochure()),
      },
      {
        id: "act-copy-email",
        group: "Quick Actions",
        label: copiedEmail
          ? "Copied hello@octesy.com"
          : "Copy Email: hello@octesy.com",
        sublabel: "Direct engineering desk",
        keywords: "email contact copy hello octesy mail",
        icon: copiedEmail ? Check : Copy,
        action: () => {
          soundscape.playSuccess();
          if (typeof navigator !== "undefined" && navigator.clipboard) {
            navigator.clipboard.writeText("hello@octesy.com").catch(() => {});
          }
          setCopiedEmail(true);
          window.setTimeout(() => {
            setCopiedEmail(false);
            onClose();
          }, 550);
        },
      },
    ];

    const nav: CommandItem[] = [
      ["hero", "Home", "Top of page"],
      ["about", "About Octesy", "Company narrative, mission & leadership"],
      [
        "capabilities",
        "Capabilities",
        "Interactive 3D four-layer architecture",
      ],
      [
        "terminal",
        "Interactive Terminal",
        "Query platforms or run a live domain scan",
      ],
      ["process", "Delivery Process", "Four-stage engineering cadence"],
      ["archives", "Platforms & Case Studies", "Full editorial software index"],
      ["reviews", "Client Reviews", "Swipeable partner testimonials carousel"],
      ["team", "Engineering Collective", "Dhaka-to-global senior squads"],
      ["pricing", "Pricing & Scope Estimator", "Transparent BDT / USD tiers"],
      ["faq", "FAQ", "Ownership, security, timezones & support"],
      ["contact", "Start a Project", "Direct engineering intake form"],
    ].map(([id, label, sublabel]) => ({
      id: `nav-${id}`,
      group: "Navigation" as const,
      label,
      sublabel,
      keywords: `${id} ${label} ${sublabel}`.toLowerCase(),
      icon: Compass,
      action: runAndClose(() => onNavigate("home", id)),
    }));

    const products: CommandItem[] = OCTESY_PRODUCTS.map((p) => ({
      id: `prod-${p.id}`,
      group: "Platforms" as const,
      label: p.name,
      sublabel: p.tagline,
      keywords:
        `${p.name} ${p.tagline} ${p.category} ${p.stack.join(" ")}`.toLowerCase(),
      icon: Layers,
      action: runAndClose(() => onNavigate("product", p.id)),
    }));

    const cases: CommandItem[] = CASE_STUDIES.map((cs) => ({
      id: `case-${cs.id}`,
      group: "Case Studies" as const,
      label: cs.title,
      sublabel: `${cs.client} · ${cs.impactMetric}`,
      keywords: `${cs.title} ${cs.client} ${cs.summary}`.toLowerCase(),
      icon: FolderKanban,
      action: runAndClose(() => onNavigate("case", cs.id)),
    }));

    return [...quick, ...nav, ...products, ...cases];
  }, [copiedEmail, onClose, onNavigate, onPreviewBrochure]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.sublabel && item.sublabel.toLowerCase().includes(q)) ||
        item.keywords.includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((idx) =>
        filtered.length ? (idx + 1) % filtered.length : 0,
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((idx) =>
        filtered.length ? (idx - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].action();
    }
  };

  const groups = useMemo(() => {
    const map = new Map<CommandItem["group"], CommandItem[]>();
    filtered.forEach((it) => {
      const list = map.get(it.group) ?? [];
      list.push(it);
      map.set(it.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-1500 bg-black/80 backdrop-blur-md flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-xl rounded-2xl bg-[#0D0D11] border border-[#F5F4F0]/18 shadow-[0_32px_90px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#F5F4F0]/12">
              <Search className="w-4 h-4 text-[#8E8A80] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a platform, run 360° audit, or preview brochure..."
                className="w-full bg-transparent text-sm text-[#FAF9F6] placeholder:text-[#8E8A80] focus:outline-none"
              />
              <kbd className="px-2 py-0.5 rounded-md border border-[#F5F4F0]/14 text-[10px] font-mono text-[#8E8A80] shrink-0">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[58vh] overflow-y-auto p-2 space-y-3">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-[#8E8A80]">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                groups.map(([groupName, groupItems]) => (
                  <div key={groupName}>
                    <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[#8E8A80]">
                      {groupName}
                    </div>
                    <div className="space-y-0.5">
                      {groupItems.map((item) => {
                        const globalIdx = filtered.indexOf(item);
                        const active = globalIdx === activeIndex;
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(globalIdx)}
                            onClick={item.action}
                            className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                              active
                                ? "bg-[#FAF9F6] text-[#070709]"
                                : "text-[#FAF9F6] hover:bg-[#F5F4F0]/8"
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <Icon
                                className={`w-4 h-4 shrink-0 ${
                                  active ? "text-[#070709]" : "text-[#8E8A80]"
                                }`}
                              />
                              <div className="min-w-0">
                                <div className="text-xs sm:text-sm font-medium truncate">
                                  {item.label}
                                </div>
                                {item.sublabel && (
                                  <div
                                    className={`text-[11px] truncate ${
                                      active
                                        ? "text-[#3F3D38]"
                                        : "text-[#8E8A80]"
                                    }`}
                                  >
                                    {item.sublabel}
                                  </div>
                                )}
                              </div>
                            </div>
                            <ArrowRight
                              className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                                active
                                  ? "opacity-100 translate-x-0 text-[#070709]"
                                  : "opacity-0 -translate-x-1"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 border-t border-[#F5F4F0]/10 flex items-center justify-between text-[10px] font-mono text-[#8E8A80]">
              <div className="flex items-center gap-4">
                <span>↑↓ Navigate</span>
                <span>↵ Open</span>
              </div>
              <span className="font-garet font-bold tracking-tight">
                <span className="text-octe">OCTE</span>
                <span className="text-sy">SY</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
