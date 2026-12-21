import React, { useState, useRef, useEffect } from "react";
import {
  Terminal as TerminalIcon,
  Copy,
  Check,
  RotateCcw,
  ArrowUpRight,
  CornerDownLeft,
} from "lucide-react";
import {
  OCTESY_PRODUCTS,
  CAPABILITY_PILLARS,
  CASE_STUDIES,
  TEAM_COLLECTIVE,
  PRICING_TIERS,
} from "../../data/octesyData";
import { runLiveDomainAudit } from "../../lib/api";
import { downloadOctesyBrochure } from "../../lib/brochure";
import { Reveal } from "../ui/Reveal";
import { soundscape } from "../../lib/soundscape";
import type { AppRoute } from "../layout/Navbar";

interface InteractiveTerminalProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onPreviewBrochure?: () => void;
}

type LineTone = "default" | "muted" | "accent" | "cream" | "warn" | "error";

interface TerminalLine {
  text: string;
  tone?: LineTone;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface TerminalEntry {
  id: string;
  command: string;
  lines: TerminalLine[];
}

const KNOWN_COMMANDS = [
  "help",
  "whoami",
  "services",
  "products",
  "product",
  "cases",
  "team",
  "pricing",
  "scan",
  "brochure",
  "open",
  "contact",
  "clear",
];

const QUICK_COMMANDS = [
  { label: "help", cmd: "help" },
  { label: "whoami", cmd: "whoami" },
  { label: "products", cmd: "products" },
  { label: "services", cmd: "services" },
  { label: "cases", cmd: "cases" },
  { label: "scan octesy.com", cmd: "scan octesy.com" },
  { label: "pricing", cmd: "pricing" },
  { label: "brochure", cmd: "brochure" },
];

const VALID_SECTIONS = new Set([
  "hero",
  "about",
  "capabilities",
  "terminal",
  "process",
  "archives",
  "reviews",
  "team",
  "pricing",
  "faq",
  "contact",
  "audit",
]);

function toneClass(tone: LineTone = "default"): string {
  switch (tone) {
    case "muted":
      return "text-[#8E8A80]";
    case "accent":
      return "text-[#7ed957]";
    case "cream":
      return "text-[#E8E3D5]";
    case "warn":
      return "text-[#ffb423]";
    case "error":
      return "text-red-400";
    default:
      return "text-[#C9C4B8]";
  }
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  onNavigate,
  onPreviewBrochure,
}) => {
  const [input, setInput] = useState("");
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [entries, setEntries] = useState<TerminalEntry[]>(() => [
    {
      id: "boot-1",
      command: "whoami",
      lines: [
        {
          text: "OCTESY Engineering Studio — Dhaka HQ · Global Edge Delivery",
          tone: "cream",
        },
        {
          text: "Systems, Zero-Trust Security, Cloud Infrastructure, and Digital Experience under one roof.",
          tone: "default",
        },
        {
          text: 'Type "help" for commands or try "scan example.com" to run a real live audit.',
          tone: "muted",
        },
      ],
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [entries, running]);

  const appendEntry = (command: string, lines: TerminalLine[]) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setEntries((prev) => [...prev.slice(-28), { id, command, lines }]);
  };

  const executeCommand = async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed || running) return;

    soundscape.playClick();
    setInput("");
    setHistory((prev) =>
      [trimmed, ...prev.filter((c) => c !== trimmed)].slice(0, 20),
    );
    setHistoryIdx(-1);

    const [cmdRaw, ...restParts] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = restParts.join(" ").trim();

    if (cmd === "clear") {
      setEntries([]);
      return;
    }

    if (cmd === "help") {
      appendEntry(trimmed, [
        { text: "Available commands:", tone: "cream" },
        {
          text: "  whoami            Company overview, HQ, and model",
          tone: "default",
        },
        {
          text: "  services          Four core engineering disciplines",
          tone: "default",
        },
        {
          text: "  products          Flagship software & security platforms",
          tone: "default",
        },
        {
          text: "  product <name>    Inspect a platform (e.g. product ayojon)",
          tone: "default",
        },
        {
          text: "  cases             Client architecture case studies",
          tone: "default",
        },
        {
          text: "  scan <domain>     Live security, latency & SEO audit",
          tone: "accent",
        },
        {
          text: "  pricing           Dual-currency engagement ranges",
          tone: "default",
        },
        { text: "  team              Leadership collective", tone: "default" },
        {
          text: "  brochure          Preview or download the PDF brochure",
          tone: "default",
        },
        {
          text: "  open <section>    Jump to section (e.g. open pricing)",
          tone: "default",
        },
        {
          text: "  contact           Direct contact details & brief link",
          tone: "default",
        },
        { text: "  clear             Clear terminal history", tone: "muted" },
      ]);
      return;
    }

    if (cmd === "whoami" || cmd === "about") {
      appendEntry(trimmed, [
        { text: "OCTESY · Software & ITaaS Engineering Firm", tone: "cream" },
        {
          text: "  HQ         Dhaka, Bangladesh (300+ global edge PoPs)",
          tone: "default",
        },
        { text: "  Founded    2026", tone: "default" },
        {
          text: "  Model      Dedicated Pods · Managed SecOps · Turnkey Delivery",
          tone: "default",
        },
        {
          text: "  Focus      Replacing fragmented vendors with unified systems, security & brand.",
          tone: "muted",
          action: {
            label: "Read About Section",
            onClick: () => onNavigate("home", "about"),
          },
        },
      ]);
      return;
    }

    if (cmd === "services") {
      const lines: TerminalLine[] = [
        ...CAPABILITY_PILLARS.map(
          (p): TerminalLine => ({
            text: `  ${p.index}. ${p.title.padEnd(32, " ")} ${p.stack.slice(0, 3).join(" · ")}`,
            tone: "default",
          }),
        ),
        {
          text: "Explore live 3D architecture blueprints in Capabilities.",
          tone: "muted",
          action: {
            label: "Open Capabilities",
            onClick: () => onNavigate("home", "capabilities"),
          },
        },
      ];
      appendEntry(trimmed, lines);
      return;
    }

    if (cmd === "products") {
      appendEntry(
        trimmed,
        OCTESY_PRODUCTS.map((p) => ({
          text: `  ${p.name.padEnd(20, " ")} ${p.category.padEnd(18, " ")} ${p.latencyMetric}`,
          tone: "default" as LineTone,
          action: {
            label: "Inspect",
            onClick: () => onNavigate("product", p.id),
          },
        })),
      );
      return;
    }

    if (cmd === "product") {
      if (!arg) {
        appendEntry(trimmed, [
          {
            text: "Usage: product <name>  (example: product echoflow)",
            tone: "warn",
          },
        ]);
        return;
      }
      const found = OCTESY_PRODUCTS.find(
        (p) =>
          p.id.toLowerCase().includes(arg.toLowerCase()) ||
          p.name.toLowerCase().includes(arg.toLowerCase()),
      );
      if (!found) {
        appendEntry(trimmed, [
          {
            text: `No platform matched "${arg}". Run "products" to list all.`,
            tone: "error",
          },
        ]);
        return;
      }
      appendEntry(trimmed, [
        { text: `${found.name} — ${found.tagline}`, tone: "cream" },
        { text: `  Domain     ${found.slug}`, tone: "default" },
        { text: `  Category   ${found.category}`, tone: "default" },
        {
          text: `  Benchmark  ${found.latencyMetric} · ${found.availabilityMetric}`,
          tone: "accent",
        },
        { text: `  Stack      ${found.stack.join(" · ")}`, tone: "muted" },
        {
          text: found.description,
          tone: "default",
          action: {
            label: `Open ${found.name}`,
            onClick: () => onNavigate("product", found.id),
          },
        },
      ]);
      return;
    }

    if (cmd === "cases") {
      appendEntry(
        trimmed,
        CASE_STUDIES.map((cs) => ({
          text: `  ${cs.client.padEnd(18, " ")} ${cs.impactMetric.padEnd(28, " ")} ${cs.region}`,
          tone: "default" as LineTone,
          action: {
            label: "Case Study",
            onClick: () => onNavigate("case", cs.id),
          },
        })),
      );
      return;
    }

    if (cmd === "team") {
      const lines: TerminalLine[] = [
        ...TEAM_COLLECTIVE.map(
          (m): TerminalLine => ({
            text: `  ${m.name.padEnd(18, " ")} ${m.role}`,
            tone: "default",
          }),
        ),
        {
          text: "Meet the engineering collective below.",
          tone: "muted",
          action: {
            label: "Open Team",
            onClick: () => onNavigate("home", "team"),
          },
        },
      ];
      appendEntry(trimmed, lines);
      return;
    }

    if (cmd === "pricing") {
      const lines: TerminalLine[] = [
        ...PRICING_TIERS.flatMap((tier): TerminalLine[] => [
          { text: `${tier.name}:`, tone: "cream" },
          ...tier.items.map(
            (item): TerminalLine => ({
              text: `  ${item.label.padEnd(28, " ")} ${item.bdt.padEnd(18, " ")} ${item.usd}`,
              tone: "default",
            }),
          ),
        ]),
        {
          text: "Use the interactive scope configurator to assemble a custom estimate.",
          tone: "muted",
          action: {
            label: "Open Pricing Matrix",
            onClick: () => onNavigate("home", "pricing"),
          },
        },
      ];
      appendEntry(trimmed, lines);
      return;
    }

    if (cmd === "contact") {
      appendEntry(trimmed, [
        { text: "Direct Engineering Desk:", tone: "cream" },
        { text: "  Email      hello@octesy.com", tone: "default" },
        {
          text: "  Studio     Dhaka, Bangladesh (Remote APAC · EU · US)",
          tone: "default",
        },
        {
          text: "  Brief      Send your scope directly through the project form.",
          tone: "muted",
          action: {
            label: "Open Contact Form",
            onClick: () => onNavigate("home", "contact"),
          },
        },
      ]);
      return;
    }

    if (cmd === "brochure") {
      downloadOctesyBrochure();
      appendEntry(trimmed, [
        {
          text: "Generating dark trifold company brochure PDF...",
          tone: "accent",
        },
        {
          text: "Download triggered for your browser.",
          tone: "default",
          action: onPreviewBrochure
            ? {
                label: "Preview Brochure",
                onClick: onPreviewBrochure,
              }
            : undefined,
        },
      ]);
      return;
    }

    if (cmd === "open") {
      const target = arg.toLowerCase();
      if (!VALID_SECTIONS.has(target)) {
        appendEntry(trimmed, [
          {
            text: `Unknown section "${arg || "(empty)"}". Try: ${Array.from(VALID_SECTIONS).join(", ")}`,
            tone: "warn",
          },
        ]);
        return;
      }
      if (target === "audit") {
        onNavigate("audit");
      } else {
        onNavigate("home", target);
      }
      appendEntry(trimmed, [
        { text: `Navigated to #${target}.`, tone: "accent" },
      ]);
      return;
    }

    if (cmd === "scan") {
      const target = arg || "octesy.vercel.app";
      setRunning(true);
      try {
        const res = await runLiveDomainAudit(target);
        soundscape.playSuccess();
        const headerLines: TerminalLine[] = [
          {
            text: `Live Audit Complete · ${res.hostname}  [Score ${res.score}/100 · Grade ${res.grade}]`,
            tone:
              res.score >= 80 ? "accent" : res.score >= 60 ? "warn" : "error",
          },
          {
            text: `  HTTP ${res.status} · TTFB ${res.ttfbMs}ms · Redirects ${res.redirects}`,
            tone: "cream",
          },
          {
            text: `  Security ${res.categories.security}%  ·  Performance ${res.categories.performance}%  ·  SEO ${res.categories.seo}%`,
            tone: "default",
          },
        ];
        const checkLines: TerminalLine[] = res.checks.slice(0, 8).map((c) => ({
          text: `  [${c.status.toUpperCase().padEnd(4, " ")}] ${c.name.padEnd(26, " ")} ${c.detail}`,
          tone:
            c.status === "pass"
              ? "accent"
              : c.status === "warn"
                ? "warn"
                : "error",
        }));
        checkLines.push({
          text: "Open the full 360° Audit Console for downloadable report & remediation roadmap.",
          tone: "muted",
          action: {
            label: "Open Audit Page",
            onClick: () => onNavigate("audit"),
          },
        });
        appendEntry(trimmed, [...headerLines, ...checkLines]);
      } catch (err) {
        appendEntry(trimmed, [
          {
            text:
              err instanceof Error
                ? `Scan failed: ${err.message}`
                : "Scan failed: could not inspect domain.",
            tone: "error",
          },
          {
            text: 'Tip: enter a public domain name such as "example.com" or "octesy.vercel.app".',
            tone: "muted",
          },
        ]);
      } finally {
        setRunning(false);
      }
      return;
    }

    appendEntry(trimmed, [
      {
        text: `Command not found: "${cmd}". Type "help" to view available commands.`,
        tone: "warn",
      },
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      void executeCommand(input);
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(next);
      setInput(history[next]);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
        return;
      }
      const next = historyIdx - 1;
      setHistoryIdx(next);
      setInput(history[next]);
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = KNOWN_COMMANDS.find((c) => c.startsWith(val));
      if (match) setInput(match);
    }
  };

  const handleCopyTranscript = () => {
    soundscape.playClick();
    const text = entries
      .map(
        (entry) =>
          `$ ${entry.command}\n${entry.lines.map((l) => l.text).join("\n")}`,
      )
      .join("\n\n");
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="terminal"
      className="bg-[#070709] text-[#FAF9F6] py-24 sm:py-32 border-t border-[#F5F4F0]/12"
    >
      <div className="mx-auto max-w-330 px-4 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Editorial Guide & Quick Commands */}
            <div className="lg:col-span-4 space-y-6">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E8A80] mb-3">
                  Interactive Console
                </p>
                <h2
                  className="font-garet font-bold tracking-tight text-[#FAF9F6] leading-[1.06] text-balance"
                  style={{ fontSize: "clamp(1.9rem, 3.2vw, 2.9rem)" }}
                >
                  Inspect Octesy from the Terminal
                </h2>
                <p className="mt-4 text-sm text-[#C9C4B8] leading-relaxed">
                  Query our platforms, check engagement ranges, jump to any
                  section, or run a real live security and latency scan on a
                  public domain right from the shell.
                </p>
              </div>

              <div className="pt-5 border-t border-[#F5F4F0]/12 space-y-3">
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#8E8A80]">
                  Quick Run
                </div>
                <div className="flex flex-wrap gap-2">
                  {QUICK_COMMANDS.map((item) => (
                    <button
                      key={item.cmd}
                      type="button"
                      disabled={running}
                      onClick={() => void executeCommand(item.cmd)}
                      className="px-3 py-1.5 rounded-lg bg-[#0B0B0E] border border-[#F5F4F0]/14 hover:border-[#FAF9F6] hover:bg-[#FAF9F6] hover:text-[#070709] font-mono text-xs text-[#E8E3D5] transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-xs font-mono text-[#8E8A80]">
                Tip: press Tab to autocomplete and Up/Down arrows for history.
              </p>
            </div>

            {/* Right Interactive Terminal Window */}
            <div className="lg:col-span-8 rounded-2xl border border-[#F5F4F0]/16 bg-[#0B0B0E] overflow-hidden">
              {/* Terminal Top Chrome */}
              <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 border-b border-[#F5F4F0]/12 bg-[#111115]">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="flex items-center gap-1.5 shrink-0"
                    aria-hidden="true"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#3F3D38]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#5E5B54]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#8E8A80]" />
                  </div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-[#C9C4B8] truncate">
                    <TerminalIcon className="w-3.5 h-3.5 text-[#E8E3D5] shrink-0" />
                    <span className="truncate">guest@octesy — zsh</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyTranscript}
                    title="Copy terminal output"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono text-[#C9C4B8] hover:text-[#FAF9F6] hover:bg-white/[0.06] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#7ed957]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Copy</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundscape.playClick();
                      setEntries([]);
                      inputRef.current?.focus();
                    }}
                    title="Clear terminal"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono text-[#C9C4B8] hover:text-[#FAF9F6] hover:bg-white/[0.06] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Clear</span>
                  </button>
                </div>
              </div>

              {/* Scrollable Output Stream */}
              <div
                ref={scrollRef}
                onClick={() => inputRef.current?.focus()}
                className="h-[360px] sm:h-[400px] overflow-y-auto px-4 sm:px-6 py-5 font-mono text-xs sm:text-[13px] leading-relaxed bg-[#070709] space-y-5 cursor-text"
              >
                {entries.length === 0 && !running && (
                  <div className="text-[#8E8A80]">
                    Terminal cleared. Type &quot;help&quot; to list available
                    commands.
                  </div>
                )}

                {entries.map((entry) => (
                  <div key={entry.id} className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[#FAF9F6]">
                      <span className="text-[#7ed957] shrink-0">
                        octesy@edge
                      </span>
                      <span className="text-[#8E8A80] shrink-0">~ $</span>
                      <span className="break-all">{entry.command}</span>
                    </div>

                    <div className="pl-2 sm:pl-4 space-y-1">
                      {entry.lines.map((line, i) => (
                        <div
                          key={`${entry.id}-${i}`}
                          className="flex flex-wrap items-baseline justify-between gap-2"
                        >
                          <span
                            className={`whitespace-pre-wrap break-words ${toneClass(line.tone)}`}
                          >
                            {line.text}
                          </span>
                          {line.action && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                soundscape.playSelect();
                                line.action?.onClick();
                              }}
                              className="inline-flex items-center gap-1 text-[11px] font-mono text-[#E8E3D5] hover:text-[#FAF9F6] underline underline-offset-4 decoration-[#F5F4F0]/30 shrink-0 cursor-pointer"
                            >
                              <span>{line.action.label}</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {running && (
                  <div className="flex items-center gap-2 text-[#E8E3D5]">
                    <span className="text-[#7ed957]">octesy@edge</span>
                    <span className="text-[#8E8A80]">~ $</span>
                    <span>Running live security &amp; latency scan...</span>
                  </div>
                )}
              </div>

              {/* Command Input Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void executeCommand(input);
                }}
                className="flex items-center gap-2 px-4 sm:px-6 py-3.5 border-t border-[#F5F4F0]/12 bg-[#0B0B0E]"
              >
                <span className="font-mono text-xs sm:text-[13px] text-[#7ed957] shrink-0">
                  $
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={running}
                  spellCheck={false}
                  autoCapitalize="off"
                  autoComplete="off"
                  placeholder={
                    running
                      ? "Scanning..."
                      : "Type a command (e.g. help, scan octesy.com)"
                  }
                  aria-label="Interactive terminal command input"
                  className="flex-1 min-w-0 bg-transparent font-mono text-xs sm:text-[13px] text-[#FAF9F6] placeholder:text-[#8E8A80]/70 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={running || !input.trim()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF9F6] text-[#070709] text-xs font-semibold hover:bg-[#E8E3D5] transition-colors disabled:opacity-40 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Run</span>
                  <CornerDownLeft className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
