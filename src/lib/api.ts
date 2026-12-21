export interface LiveAuditCheck {
  category: "Security" | "Performance" | "SEO";
  name: string;
  status: "pass" | "warn" | "fail";
  detail: string;
  points: number;
  maxPoints: number;
}

export interface LiveAuditResult {
  url: string;
  hostname: string;
  status: number;
  ttfbMs: number;
  redirects: number;
  scannedAt: string;
  score: number;
  grade: string;
  categories: {
    security: number;
    performance: number;
    seo: number;
  };
  checks: LiveAuditCheck[];
}

export interface SubmitContactPayload {
  name: string;
  email: string;
  tier: string;
  timeline: string;
  brief: string;
}

export interface SubmitAuditRequestPayload {
  fullName: string;
  designation: string;
  companyName: string;
  companyEmail: string;
  companyUrl: string;
  whatsappNumber: string;
  scopes: string[];
}

export interface SubmissionReceipt {
  ok: true;
  id: string;
  receivedAt: string;
}

export async function runLiveDomainAudit(
  url: string,
): Promise<LiveAuditResult> {
  const res = await fetch("/api/audit/scan", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      typeof data.error === "string"
        ? data.error
        : "Unable to complete live scan.",
    );
  }
  return data as LiveAuditResult;
}

export async function submitContactInquiry(
  payload: SubmitContactPayload,
): Promise<SubmissionReceipt> {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      typeof data.error === "string"
        ? data.error
        : "Could not send project brief.",
    );
  }
  return data as SubmissionReceipt;
}

export async function submitAuditRequest(
  payload: SubmitAuditRequestPayload,
): Promise<SubmissionReceipt> {
  const res = await fetch("/api/audit/request", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      typeof data.error === "string"
        ? data.error
        : "Could not submit audit request.",
    );
  }
  return data as SubmissionReceipt;
}
