/**
 * Generates a valid, downloadable PDF brochure for Octesy without external static file dependencies.
 */
export function downloadOctesyBrochure() {
  const lines = [
    'OCTESY - SOFTWARE ENGINEERING & CYBERSECURITY AGENCY',
    'Originating from Dhaka. Built for the Global Edge.',
    '----------------------------------------------------------------',
    '',
    '01. CORE ENGINEERING CAPABILITIES',
    '  - Zero-Trust Cybersecurity & Penetration Auditing',
    '  - Distributed Cloud & Multi-Region Edge Infrastructure',
    '  - High-Throughput SaaS, ERP & Fintech Clearing Platforms',
    '  - Cross-Platform Native & Flutter Mobile Engineering',
    '',
    '02. ENGAGEMENT TIERS (BDT / USD)',
    '  [Tier 01] Web Ecosystems',
    '    - Portfolio & Launch Systems: 10K - 20K BDT / $100 - $150',
    '    - Startup & Growth Platforms: 35K - 50K BDT / $200 - $300',
    '    - Dynamic Corporate Hubs:     80K - 1L BDT  / $500 - $900',
    '',
    '  [Tier 02] Engineering & SaaS (Recommended)',
    '    - Advanced E-Commerce Core:   60K - 1.5L+ BDT / $520 - $1.3K+',
    '    - Multi-Tenant SaaS & BI:     1.5L - 5L BDT   / $1.3K - $4.3K',
    '    - Enterprise ERP Systems:     5L - 20L+ BDT   / $4.3K - $17K+',
    '',
    '  [Tier 03] Mobile & Dedicated Ops',
    '    - Hybrid Flutter / React App: 1L - 3L BDT     / $870 - $2.6K',
    '    - Complex Distributed Apps:   4L - 7L+ BDT    / $3.5K - $6K+',
    '    - Monthly Retainer & SRE:     5K - 15K+ BDT   / $40 - $130/mo',
    '',
    '03. 360-DEGREE DIGITAL HEALTH CHECK',
    '  Request a Vulnerability Map, Latency Audit, and SEO Scorecard',
    '  delivered within 24-48 hours via our dedicated Audit Console.',
    '',
    'Contact: hello@octesy.com | Dhaka, Bangladesh -> Global Edge',
  ];

  const escapedLines = lines.map((line) =>
    line.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
  );

  let streamContent = 'BT\n/F1 11 Tf\n54 742 Td\n16 TL\n';
  escapedLines.forEach((line, idx) => {
    if (idx === 0) {
      streamContent += `(${line}) Tj\n`;
    } else {
      streamContent += `T* (${line}) Tj\n`;
    }
  });
  streamContent += 'ET\n';

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}endstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Octesy-Capabilities-Brochure.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
