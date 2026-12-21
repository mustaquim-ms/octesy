import express from "express";
import type { Request, Response, NextFunction } from "express";
import fs from "node:fs/promises";
import path from "node:path";
import dns from "node:dns/promises";
import net from "node:net";
import crypto from "node:crypto";
import { createServer as createViteServer } from "vite";

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, "server-data");

// In-memory sliding-window rate limiter (IP -> timestamps[])
const rateBuckets = new Map<string, number[]>();

function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number,
): boolean {
  const now = Date.now();
  if (rateBuckets.size > 500) {
    for (const [k, timestamps] of rateBuckets.entries()) {
      const kept = timestamps.filter((ts) => now - ts < windowMs);
      if (kept.length === 0) rateBuckets.delete(k);
      else rateBuckets.set(k, kept);
    }
  }
  const prev = rateBuckets.get(key) ?? [];
  const fresh = prev.filter((ts) => now - ts < windowMs);
  if (fresh.length >= maxRequests) {
    rateBuckets.set(key, fresh);
    return false;
  }
  fresh.push(now);
  rateBuckets.set(key, fresh);
  return true;
}

function getClientIp(req: Request): string {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.trim()) {
    return fwd.split(",")[0].trim();
  }
  return req.socket.remoteAddress ?? "unknown";
}

function isPrivateOrReservedIpv4(ip: string): boolean {
  const parts = ip.split(".").map(Number);
  if (
    parts.length !== 4 ||
    parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)
  )
    return true;
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 192 && b === 0) return true;
  if (a === 198 && (b === 18 || b === 19)) return true;
  if (a >= 224) return true;
  return false;
}

function isPrivateOrReservedIp(ip: string): boolean {
  const ver = net.isIP(ip);
  if (ver === 4) return isPrivateOrReservedIpv4(ip);
  if (ver === 6) {
    const lower = ip.toLowerCase();
    if (lower === "::" || lower === "::1") return true;
    if (lower.startsWith("fc") || lower.startsWith("fd")) return true;
    if (
      lower.startsWith("fe8") ||
      lower.startsWith("fe9") ||
      lower.startsWith("fea") ||
      lower.startsWith("feb")
    ) {
      return true;
    }
    if (lower.startsWith("ff") || lower.startsWith("2001:db8:")) return true;
    if (lower.startsWith("::ffff:")) {
      const mapped = lower.slice(7);
      if (mapped.includes(".")) {
        return isPrivateOrReservedIpv4(mapped);
      }
      // Block hex-form IPv4-mapped addresses safely
      return true;
    }
    return false;
  }
  return true;
}

async function validatePublicTargetUrl(rawUrl: string): Promise<URL> {
  const trimmed = rawUrl.trim();
  const withScheme = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  let parsed: URL;
  try {
    parsed = new URL(withScheme);
  } catch {
    throw new Error("Please enter a valid public domain or URL.");
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Only HTTP and HTTPS targets are supported.");
  }
  if (parsed.username || parsed.password) {
    throw new Error("URLs containing credentials are not allowed.");
  }

  const host = parsed.hostname.toLowerCase();
  if (
    !host ||
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host === "metadata.google.internal" ||
    !host.includes(".")
  ) {
    throw new Error("Please enter a publicly reachable domain name.");
  }

  if (net.isIP(host) !== 0) {
    throw new Error(
      "Direct IP addresses are blocked. Please enter a domain name.",
    );
  }

  const records = await dns.lookup(host, { all: true, verbatim: true });
  if (!records.length) {
    throw new Error("Domain could not be resolved.");
  }
  for (const rec of records) {
    if (isPrivateOrReservedIp(rec.address)) {
      throw new Error("Target resolves to a restricted network address.");
    }
  }

  return parsed;
}

interface AuditCheck {
  category: "Security" | "Performance" | "SEO";
  name: string;
  status: "pass" | "warn" | "fail";
  detail: string;
  points: number;
  maxPoints: number;
}

async function readBodyPrefix(
  response: globalThis.Response,
  maxBytes: number,
): Promise<string> {
  if (!response.body) return "";
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let total = 0;
  let text = "";
  try {
    while (total < maxBytes) {
      const { value, done } = await reader.read();
      if (done) break;
      total += value.byteLength;
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
  } finally {
    await reader.cancel().catch(() => {});
  }
  return text;
}

function gradeFromScore(score: number): string {
  if (score >= 93) return "A+";
  if (score >= 86) return "A";
  if (score >= 78) return "B+";
  if (score >= 70) return "B";
  if (score >= 60) return "C";
  if (score >= 45) return "D";
  return "F";
}

function sanitizeText(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .trim()
    .slice(0, maxLen);
}

async function appendJsonRecord(
  filename: string,
  record: Record<string, unknown>,
): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const targetPath = path.resolve(DATA_DIR, filename);
  if (!targetPath.startsWith(DATA_DIR + path.sep)) {
    throw new Error("Invalid storage target.");
  }
  let list: Record<string, unknown>[] = [];
  try {
    const raw = await fs.readFile(targetPath, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) list = parsed;
  } catch {
    list = [];
  }
  list.push(record);
  await fs.writeFile(
    targetPath,
    JSON.stringify(list.slice(-500), null, 2),
    "utf8",
  );
}

async function startServer() {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "64kb" }));

  // Basic safe headers for API routes
  app.use("/api", (_req: Request, res: Response, next: NextFunction) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("X-Frame-Options", "DENY");
    next();
  });

  // Handle malformed JSON payloads cleanly
  app.use(
    (
      err: Error & { status?: number; type?: string },
      _req: Request,
      res: Response,
      next: NextFunction,
    ) => {
      if (err && (err.status === 400 || err.type === "entity.parse.failed")) {
        res.status(400).json({ error: "Invalid request payload." });
        return;
      }
      next(err);
    },
  );

  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ ok: true, service: "octesy-api" });
  });

  // REAL 360° LIVE DOMAIN AUDIT SCANNER
  app.post("/api/audit/scan", async (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`scan:${ip}`, 12, 60_000)) {
      res.status(429).json({
        error:
          "Rate limit reached. Please wait a minute before scanning again.",
      });
      return;
    }

    const rawUrl = sanitizeText(req.body?.url, 260);
    if (!rawUrl) {
      res
        .status(400)
        .json({ error: "Please provide a domain or URL to scan." });
      return;
    }

    let currentUrl: URL;
    try {
      currentUrl = await validatePublicTargetUrl(rawUrl);
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : "Invalid target URL.",
      });
      return;
    }

    try {
      const startedAt = Date.now();
      let response: globalThis.Response | null = null;
      let redirects = 0;

      while (redirects <= 2) {
        response = await fetch(currentUrl.toString(), {
          method: "GET",
          redirect: "manual",
          signal: AbortSignal.timeout(8000),
          headers: {
            "User-Agent": "Octesy-360-Audit/1.0 (+https://octesy.vercel.app)",
            Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5",
          },
        });

        const isRedirect = response.status >= 300 && response.status < 400;
        const location = response.headers.get("location");
        if (isRedirect && location && redirects < 2) {
          const nextTarget = new URL(location, currentUrl);
          currentUrl = await validatePublicTargetUrl(nextTarget.toString());
          redirects += 1;
          await response.body?.cancel().catch(() => {});
          continue;
        }
        break;
      }

      if (!response) {
        res
          .status(502)
          .json({ error: "No response received from target host." });
        return;
      }

      const ttfbMs = Date.now() - startedAt;
      const headers = response.headers;
      const contentType = headers.get("content-type") ?? "";
      const html = contentType.toLowerCase().includes("text/html")
        ? await readBodyPrefix(response, 180_000)
        : "";

      const checks: AuditCheck[] = [];

      // 1. Security checks
      const isHttps = currentUrl.protocol === "https:";
      checks.push({
        category: "Security",
        name: "HTTPS Transport",
        status: isHttps ? "pass" : "fail",
        detail: isHttps
          ? "Served over encrypted HTTPS connection."
          : "Unencrypted HTTP detected; force TLS redirect.",
        points: isHttps ? 14 : 0,
        maxPoints: 14,
      });

      const hsts = headers.get("strict-transport-security");
      checks.push({
        category: "Security",
        name: "HSTS Policy",
        status: hsts ? "pass" : "fail",
        detail: hsts
          ? `Enabled (${hsts.slice(0, 60)})`
          : "Missing Strict-Transport-Security header.",
        points: hsts ? 10 : 0,
        maxPoints: 10,
      });

      const csp = headers.get("content-security-policy");
      checks.push({
        category: "Security",
        name: "Content-Security-Policy",
        status: csp ? "pass" : "warn",
        detail: csp
          ? "CSP header present to restrict script/asset origins."
          : "No CSP header detected; recommended against XSS.",
        points: csp ? 12 : 2,
        maxPoints: 12,
      });

      const xcto = headers.get("x-content-type-options");
      checks.push({
        category: "Security",
        name: "MIME Sniff Protection",
        status: xcto?.toLowerCase().includes("nosniff") ? "pass" : "warn",
        detail: xcto?.toLowerCase().includes("nosniff")
          ? "X-Content-Type-Options: nosniff active."
          : "Add X-Content-Type-Options: nosniff.",
        points: xcto?.toLowerCase().includes("nosniff") ? 6 : 0,
        maxPoints: 6,
      });

      const xfo = headers.get("x-frame-options");
      const hasFrameAncestors = Boolean(csp && /frame-ancestors/i.test(csp));
      checks.push({
        category: "Security",
        name: "Clickjacking Defense",
        status: xfo || hasFrameAncestors ? "pass" : "warn",
        detail:
          xfo || hasFrameAncestors
            ? "Framing restricted via header policy."
            : "Missing X-Frame-Options or CSP frame-ancestors.",
        points: xfo || hasFrameAncestors ? 6 : 0,
        maxPoints: 6,
      });

      const refPol = headers.get("referrer-policy");
      checks.push({
        category: "Security",
        name: "Referrer Policy",
        status: refPol ? "pass" : "warn",
        detail: refPol
          ? `Configured: ${refPol}`
          : "Add strict-origin-when-cross-origin policy.",
        points: refPol ? 5 : 1,
        maxPoints: 5,
      });

      // 2. Performance checks
      const perfStatus =
        ttfbMs <= 600 ? "pass" : ttfbMs <= 1400 ? "warn" : "fail";
      checks.push({
        category: "Performance",
        name: "Server Response (TTFB)",
        status: perfStatus,
        detail: `Measured ${ttfbMs} ms round-trip latency (HTTP ${response.status}).`,
        points: perfStatus === "pass" ? 14 : perfStatus === "warn" ? 9 : 3,
        maxPoints: 14,
      });

      const encoding = headers.get("content-encoding") ?? "";
      const compressed = /br|gzip|deflate/i.test(encoding);
      checks.push({
        category: "Performance",
        name: "Payload Compression",
        status: compressed ? "pass" : "warn",
        detail: compressed
          ? `Active compression: ${encoding}`
          : "No gzip/Brotli encoding header observed on HTML response.",
        points: compressed ? 8 : 3,
        maxPoints: 8,
      });

      const serverBanner = headers.get("server") ?? "";
      const leakyVersion = /\/\d+\.\d+/.test(serverBanner);
      checks.push({
        category: "Performance",
        name: "Server Fingerprint Hygiene",
        status: leakyVersion ? "warn" : "pass",
        detail: leakyVersion
          ? `Version exposed in Server header (${serverBanner}).`
          : "No exact server software version leaked.",
        points: leakyVersion ? 2 : 5,
        maxPoints: 5,
      });

      // 3. SEO & Metadata checks
      const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      const titleText = titleMatch
        ? titleMatch[1].replace(/\s+/g, " ").trim()
        : "";
      const titleOk = titleText.length >= 20 && titleText.length <= 75;
      checks.push({
        category: "SEO",
        name: "Title Tag",
        status: !titleText ? "fail" : titleOk ? "pass" : "warn",
        detail: !titleText
          ? "No HTML <title> tag detected."
          : `${titleText.length} chars — "${titleText.slice(0, 62)}${titleText.length > 62 ? "…" : ""}"`,
        points: !titleText ? 0 : titleOk ? 7 : 4,
        maxPoints: 7,
      });

      const descMatch =
        html.match(
          /<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i,
        ) ||
        html.match(
          /<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["'][^>]*>/i,
        );
      const descLen = descMatch ? descMatch[1].trim().length : 0;
      checks.push({
        category: "SEO",
        name: "Meta Description",
        status: descLen >= 60 ? "pass" : descLen > 0 ? "warn" : "fail",
        detail:
          descLen > 0
            ? `${descLen} characters defined.`
            : "Missing meta description snippet.",
        points: descLen >= 60 ? 5 : descLen > 0 ? 3 : 0,
        maxPoints: 5,
      });

      const hasOg =
        /property=["']og:title["']/i.test(html) &&
        /property=["']og:image["']/i.test(html);
      checks.push({
        category: "SEO",
        name: "OpenGraph Social Card",
        status: hasOg ? "pass" : "warn",
        detail: hasOg
          ? "og:title and og:image tags present for rich previews."
          : "Missing og:title or og:image social preview tags.",
        points: hasOg ? 4 : 1,
        maxPoints: 4,
      });

      const hasJsonLd = /application\/ld\+json/i.test(html);
      checks.push({
        category: "SEO",
        name: "Structured Data (JSON-LD)",
        status: hasJsonLd ? "pass" : "warn",
        detail: hasJsonLd
          ? "Schema.org JSON-LD markup detected."
          : "No JSON-LD structured data detected.",
        points: hasJsonLd ? 4 : 1,
        maxPoints: 4,
      });

      const totalEarned = checks.reduce((sum, c) => sum + c.points, 0);
      const totalMax = checks.reduce((sum, c) => sum + c.maxPoints, 0);
      const score = Math.round((totalEarned / totalMax) * 100);

      const categoryScore = (cat: AuditCheck["category"]) => {
        const subset = checks.filter((c) => c.category === cat);
        const earned = subset.reduce((s, c) => s + c.points, 0);
        const max = subset.reduce((s, c) => s + c.maxPoints, 0);
        return max ? Math.round((earned / max) * 100) : 0;
      };

      res.json({
        url: currentUrl.toString(),
        hostname: currentUrl.hostname,
        status: response.status,
        ttfbMs,
        redirects,
        scannedAt: new Date().toISOString(),
        score,
        grade: gradeFromScore(score),
        categories: {
          security: categoryScore("Security"),
          performance: categoryScore("Performance"),
          seo: categoryScore("SEO"),
        },
        checks,
      });
    } catch (err) {
      const msg =
        err instanceof Error && err.name === "TimeoutError"
          ? "Target took longer than 8 seconds to respond."
          : "Unable to reach target domain for live inspection.";
      res.status(502).json({ error: msg });
    }
  });

  // REAL AUDIT REQUEST SUBMISSION ENDPOINT
  app.post("/api/audit/request", async (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`audit-req:${ip}`, 10, 60_000)) {
      res
        .status(429)
        .json({ error: "Too many requests. Please try again shortly." });
      return;
    }

    const fullName = sanitizeText(req.body?.fullName, 120);
    const designation = sanitizeText(req.body?.designation, 120);
    const companyName = sanitizeText(req.body?.companyName, 140);
    const companyEmail = sanitizeText(req.body?.companyEmail, 160);
    const companyUrl = sanitizeText(req.body?.companyUrl, 240);
    const whatsappNumber = sanitizeText(req.body?.whatsappNumber, 40);
    const rawScopes = Array.isArray(req.body?.scopes) ? req.body.scopes : [];
    const allowedScopes = new Set([
      "Cyber Security",
      "Infrastructure",
      "Global SEO",
    ]);
    const scopes = rawScopes
      .filter(
        (s: unknown): s is string =>
          typeof s === "string" && allowedScopes.has(s),
      )
      .slice(0, 3);

    if (
      !fullName ||
      !designation ||
      !companyName ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(companyEmail) ||
      !companyUrl ||
      whatsappNumber.replace(/\D/g, "").length < 8
    ) {
      res.status(400).json({
        error: "Please complete all required organization fields validly.",
      });
      return;
    }

    const id = `AUD-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const receivedAt = new Date().toISOString();
    try {
      await appendJsonRecord("audit-requests.json", {
        id,
        receivedAt,
        fullName,
        designation,
        companyName,
        companyEmail,
        companyUrl,
        whatsappNumber,
        scopes: scopes.length ? scopes : ["Cyber Security"],
      });
    } catch {
      res
        .status(500)
        .json({ error: "Could not save your audit request right now." });
      return;
    }

    res.status(201).json({ ok: true, id, receivedAt });
  });

  // REAL CONTACT PROJECT INTAKE ENDPOINT
  app.post("/api/contact", async (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`contact:${ip}`, 10, 60_000)) {
      res
        .status(429)
        .json({ error: "Too many submissions. Please try again shortly." });
      return;
    }

    const name = sanitizeText(req.body?.name, 120);
    const email = sanitizeText(req.body?.email, 160);
    const tier = sanitizeText(req.body?.tier, 80);
    const timeline = sanitizeText(req.body?.timeline, 60);
    const brief = sanitizeText(req.body?.brief, 2500);

    if (
      !name ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      brief.length < 10
    ) {
      res.status(400).json({
        error:
          "Please enter your name, a valid work email, and a short project brief (10+ chars).",
      });
      return;
    }

    const id = `OCT-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const receivedAt = new Date().toISOString();
    try {
      await appendJsonRecord("submissions.json", {
        id,
        receivedAt,
        name,
        email,
        tier: tier || "Engineering & SaaS",
        timeline: timeline || "1–2 Months",
        brief,
      });
    } catch {
      res.status(500).json({ error: "Could not save your inquiry right now." });
      return;
    }

    res.status(201).json({ ok: true, id, receivedAt });
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Octesy server ready at http://localhost:${PORT}`);
  });
}

void startServer();
