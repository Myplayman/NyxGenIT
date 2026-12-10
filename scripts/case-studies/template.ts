/**
 * HTML for the redesigned case study PDFs (printed by scripts/build-case-study-pdfs.py).
 * US Letter pages, the site's type (Syne display, Bricolage Grotesque body), ink and ivory pages,
 * the study's printed band colour, orange only as the brand mark and links.
 * Content: public card (website lib) + protected report (server lib); nothing else.
 */
import { CASE_STUDY_LIST, type CaseStudyCard } from "../../artifacts/nyxgenit-website/src/lib/caseStudies";
import { REPORTS, type Chart, type Report, type Table } from "../../artifacts/api-server/src/lib/caseStudyReports";
import { escapeHtml as e } from "../../artifacts/api-server/src/lib/escapeHtml";

const INK = "#0b0b0f";
const IVORY = "#f3eee4";
const PAPER = "#faf7f2";
const ORANGE = "#ff671e";
const SITE = "https://nyxgenit.com";

function css(fonts: string, band: string) {
  return `
@font-face { font-family: Syne; font-weight: 800; src: url("${fonts}/syne-800.woff2") format("woff2"); }
@font-face { font-family: Bricolage; font-weight: 200 800; src: url("${fonts}/bricolage-grotesque.woff2") format("woff2"); }
@page { size: 8.5in 11in; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: Bricolage, Arial, sans-serif; color: ${INK}; font-size: 10.5pt; line-height: 1.5; font-variant-numeric: lining-nums; }
a { color: inherit; text-decoration-color: ${ORANGE}; text-underline-offset: 2px; }
.page { width: 8.5in; height: 11in; position: relative; overflow: hidden; page-break-after: always; break-after: page; padding: 0.85in 0.8in 0.9in; background: ${PAPER}; }
.page:last-child { page-break-after: auto; break-after: auto; }
.ink { background: ${INK}; color: ${PAPER}; }
.ivory { background: ${IVORY}; }
.display { font-family: Syne, "Arial Black", sans-serif; font-weight: 800; text-transform: uppercase; letter-spacing: -0.02em; line-height: 0.92; }
.run { position: absolute; left: 0.8in; right: 0.8in; display: flex; justify-content: space-between; font-size: 7.5pt; letter-spacing: 0.04em; opacity: 0.62; }
.run.top { top: 0.42in; } .run.bot { bottom: 0.42in; }
.run b { font-weight: 700; }
h2 { font-family: Syne, sans-serif; font-weight: 800; text-transform: uppercase; font-size: 30pt; line-height: 0.95; letter-spacing: -0.02em; margin-bottom: 0.32in; max-width: 6in; }
h3 { font-size: 12pt; font-weight: 700; line-height: 1.25; margin-bottom: 4pt; }
p { max-width: 5.6in; }
.lede { font-size: 13pt; line-height: 1.45; font-weight: 400; }
.muted { opacity: 0.68; }
.small { font-size: 8.5pt; line-height: 1.45; }
.rule { height: 1px; background: currentColor; opacity: 0.18; margin: 0.22in 0; }
.band { background: ${band}; }
/* cover */
.cover { padding: 0; background: ${IVORY}; }
.cover .imprint { position: absolute; top: 0.6in; left: 0.7in; right: 0.7in; display: flex; justify-content: space-between; align-items: center; font-size: 8.5pt; letter-spacing: 0.05em; }
.cover .imprint img { height: 0.34in; }
.cover .title { position: absolute; left: 0.7in; right: 0.7in; top: 1.55in; font-size: 50pt; }
.cover .stripe { position: absolute; left: 0; right: 0; top: 6.15in; height: 1.55in; }
.cover .motif { position: absolute; right: 0.55in; top: 4.6in; width: 3.6in; height: 3.6in; }
.cover .motif svg { width: 100%; height: 100%; fill: none; stroke: ${INK}; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
.cover .foot { position: absolute; left: 0.7in; right: 0.7in; bottom: 0.7in; }
.cover .headline { font-size: 17pt; line-height: 1.25; max-width: 4.6in; font-weight: 500; }
.cover .meta { margin-top: 0.22in; display: flex; gap: 0.3in; font-size: 8.5pt; letter-spacing: 0.04em; text-transform: uppercase; }
.cover .mark { display: inline-block; width: 7pt; height: 7pt; background: ${ORANGE}; margin-right: 6pt; vertical-align: 0; }
.cover .shots { position: absolute; left: 0.7in; right: 0.7in; top: 4.15in; display: grid; gap: 0.16in; }
.cover .shots figure { position: relative; background: #fff; border-radius: 6pt; overflow: hidden; box-shadow: 0 6pt 18pt rgba(0,0,0,0.18); }
.cover .shots img { display: block; width: 100%; }
.cover .shots figcaption { position: absolute; right: 8pt; top: 8pt; background: ${INK}; color: #fff; font-size: 7.5pt; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; padding: 3pt 8pt; border-radius: 99pt; }
/* figures */
.figs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.25in; margin-top: 0.3in; }
.fig .v { font-family: Syne, sans-serif; font-weight: 800; font-size: 34pt; line-height: 1; letter-spacing: -0.02em; }
.fig .l { margin-top: 6pt; font-size: 9pt; line-height: 1.35; opacity: 0.75; }
.fig .c { margin-top: 3pt; font-size: 9pt; font-weight: 700; }
.facts { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.2in; font-size: 8.5pt; }
.facts dt { opacity: 0.6; letter-spacing: 0.04em; text-transform: uppercase; font-size: 7.5pt; }
.facts dd { margin-top: 2pt; font-weight: 600; }
/* tables */
table { width: 100%; border-collapse: collapse; font-size: 8.6pt; font-variant-numeric: tabular-nums; }
caption { text-align: left; font-weight: 700; font-size: 10pt; padding-bottom: 6pt; }
th { text-align: right; font-weight: 600; font-size: 7.6pt; letter-spacing: 0.03em; text-transform: uppercase; opacity: 0.7; padding: 5pt 6pt; border-bottom: 1.2pt solid ${INK}; }
td { text-align: right; padding: 5.5pt 6pt; border-bottom: 0.5pt solid rgba(11,11,15,0.18); }
th:first-child, td:first-child { text-align: left; padding-left: 0; }
td:first-child { font-weight: 600; }
.tnote { margin-top: 5pt; font-size: 7.8pt; opacity: 0.68; max-width: none; }
.kpi td { font-size: 11pt; padding: 8pt 6pt; }
.kpi td.v { font-family: Syne, sans-serif; font-weight: 800; font-size: 15pt; }
.up { color: #3d6b12; } .down { color: #a33b3d; } .flat { opacity: 0.7; }
/* charts */
.charts { display: grid; gap: 0.32in; }
.chart h3 { margin-bottom: 8pt; }
.chart svg text { font-family: Bricolage, sans-serif; }
/* findings */
.find { display: grid; grid-template-columns: 1fr 1fr; gap: 0.32in 0.4in; }
.find div { border-top: 1.4pt solid ${band}; padding-top: 10pt; }
.find p { font-size: 10pt; opacity: 0.85; }
ol.steps { list-style: none; counter-reset: s; }
ol.steps li { counter-increment: s; display: grid; grid-template-columns: 0.45in 1fr; padding: 9pt 0; border-top: 0.5pt solid rgba(11,11,15,0.2); font-size: 11pt; line-height: 1.4; }
ol.steps li::before { content: counter(s, decimal-leading-zero); font-family: Syne, sans-serif; font-weight: 800; color: ${band}; filter: brightness(0.75); }
.notes li { margin-left: 12pt; margin-bottom: 4pt; font-size: 8.6pt; }
.pull { position: absolute; left: 0.8in; right: 0.8in; bottom: 1in; display: flex; align-items: flex-end; gap: 0.3in; border-top: 0.5pt solid rgba(250,247,242,0.25); padding-top: 0.3in; }
.pull .display { font-size: 96pt; line-height: 0.8; }
.pull span:last-child { font-size: 12pt; max-width: 2.6in; opacity: 0.8; padding-bottom: 4pt; }
/* back */
.back .big { font-size: 44pt; margin-top: 2.2in; max-width: 6.6in; }
.back .accent { color: ${ORANGE}; }
.back .contact { position: absolute; left: 0.8in; right: 0.8in; bottom: 1.1in; display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.25in; font-size: 9.5pt; }
.back .contact dt { opacity: 0.6; font-size: 7.5pt; letter-spacing: 0.05em; text-transform: uppercase; }
.back .contact dd { margin-top: 3pt; }
`;
}

function bars(c: Chart, band: string): string {
  const max = Math.max(...c.bars.map((b) => b.value));
  const rowH = 26;
  const labelW = 150;
  const width = 470;
  const h = c.bars.length * rowH;
  const rows = c.bars
    .map((b, i) => {
      const w = Math.max(2, ((width - labelW - 70) * b.value) / max);
      const y = i * rowH;
      const last = i === c.bars.length - 1;
      return `<text x="0" y="${y + 19}" font-size="9.5" fill="${INK}">${e(b.label)}</text>
<rect x="${labelW}" y="${y + 6}" width="${w}" height="18" fill="${last ? band : "rgba(11,11,15,0.22)"}"/>
<text x="${labelW + w + 8}" y="${y + 19.5}" font-size="10" font-weight="700" fill="${INK}">${e(b.display)}</text>`;
    })
    .join("");
  return `<figure class="chart"><h3>${e(c.title)}</h3><svg viewBox="0 0 ${width} ${h}" width="100%" role="img" aria-label="${e(
    c.title + ": " + c.bars.map((b) => `${b.label} ${b.display}`).join(", "),
  )}">${rows}</svg><p class="tnote">${e(c.note)}</p></figure>`;
}

function table(t: Table): string {
  return `<table><caption>${e(t.title)}</caption><thead><tr>${t.columns.map((c) => `<th scope="col">${e(c)}</th>`).join("")}</tr></thead><tbody>${t.rows
    .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row" style="text-align:left;text-transform:none;letter-spacing:0;font-size:8.6pt;opacity:1;border-bottom:0.5pt solid rgba(11,11,15,0.18);padding-left:0">${e(c)}</th>` : `<td>${e(c)}</td>`)).join("")}</tr>`)
    .join("")}</tbody></table>${t.note ? `<p class="tnote">${e(t.note)}</p>` : ""}`;
}

export const kind = (c: CaseStudyCard) => ({ ppc: "Google Ads", seo: "SEO", web: "Web & apps", ai: "AI", sales: "Lead closing" })[c.disciplines[0] ?? "ppc"];

const changeCls = (k: { change?: string; good?: boolean }) => (!k.change ? "flat" : k.good === undefined ? "flat" : k.good ? "up" : "down");

export function renderReport(card: CaseStudyCard, r: Report, fonts: string, logos: { ink: string; paper: string }, shotsBase = ""): { html: string; pages: number } {
  const band = card.cover.band;
  const pages: ((n: number, total: number) => string)[] = [];
  const run = (n: number, total: number) =>
    `<div class="run top"><span><b>Nyxgen IT</b> &nbsp;Case study</span><span>${e(r.name)}</span></div><div class="run bot"><span>${kind(card)} &middot; ${e(card.period)}</span><span>${String(n).padStart(2, "0")} / ${String(total).padStart(2, "0")}</span></div>`;

  // 1 Cover
  pages.push(
    () => `<section class="page cover">
<div class="imprint"><img src="${logos.ink}" alt="Nyxgen IT"><span><span class="mark"></span>Case study &middot; ${e(card.period)}</span></div>
<h1 class="display title" style="font-size:${Math.min(50, 470 / (1.15 * Math.max(...r.name.split(/\s+/).map((w) => w.length))))}pt">${e(r.name)}</h1>
<div class="stripe band"></div>
${card.cover.shots ? `<div class="shots">${(["before", "after"] as const).map((k) => `<figure><img src="${shotsBase}${card.cover.shots![k]}" alt="${k} screenshot"><figcaption>${k}</figcaption></figure>`).join("")}</div>` : `<div class="motif"><svg viewBox="0 0 120 120" aria-hidden="true">${card.cover.motif}</svg></div>`}
<div class="foot"><p class="headline">${e(card.headline)}</p><div class="meta"><span>${e(card.industry)}</span><span>${e(card.service.split(":")[0])}</span><span>${e(r.market)}</span></div></div>
</section>`,
  );
  // 2 Overview (ink)
  pages.push(
    (n, t) => `<section class="page ink">${run(n, t)}
<h2>Executive summary</h2>
${r.summary.map((p, i) => `<p class="${i === 0 ? "lede" : ""}" style="margin-bottom:10pt">${e(p)}</p>`).join("")}
<div class="figs">${card.figures
      .map((f) => `<div class="fig"><div class="v" style="color:${band}">${e(f.value)}</div><div class="l">${e(f.label)}</div>${f.change ? `<div class="c">${e(f.change)} vs ${e(r.comparison.toLowerCase())}</div>` : ""}</div>`)
      .join("")}</div>
<div class="rule" style="margin-top:0.45in"></div>
<dl class="facts"><div><dt>Reporting period</dt><dd>${e(r.period)}</dd></div><div><dt>Compared with</dt><dd>${e(r.comparison)}</dd></div><div><dt>Market</dt><dd>${e(r.market)}</dd></div><div><dt>Channel</dt><dd>${e(r.channel)}</dd></div></dl>
</section>`,
  );
  // 3 Context + account metrics
  pages.push(
    (n, t) => `<section class="page">${run(n, t)}
<h2>The starting point</h2>
<p class="lede">${e(r.context)}</p>
<div class="rule" style="margin:0.35in 0 0.2in"></div>
${r.kpis.length ? `<table class="kpi"><caption>Account results, ${e(r.period)}</caption><thead><tr><th scope="col">Metric</th><th scope="col">This period</th><th scope="col">Change vs ${e(r.comparison.toLowerCase())}</th></tr></thead><tbody>${r.kpis
      .map((k) => `<tr><td>${e(k.label)}</td><td class="v">${e(k.value)}</td><td class="${changeCls(k)}">${e(k.change ?? "–")}</td></tr>`)
      .join("")}</tbody></table>` : ""}
<p class="tnote">Green: the change helps the business. Red: it costs the business. Spend changes are shown without colour.</p>
</section>`,
  );
  // 4 Charts
  if (r.charts.length) pages.push(
    (n, t) => `<section class="page ivory">${run(n, t)}
<h2>What moved</h2>
<div class="charts">${r.charts.map((c) => bars(c, band)).join("")}</div>
</section>`,
  );
  // 5 Campaigns (one page, or two when there are three tables)
  const tables = r.tables;
  const split = [tables];
  split.forEach((group, gi) =>
    pages.push(
      (n, t) => `<section class="page">${run(n, t)}
<h2>${gi === 0 ? "The breakdown" : "The breakdown, continued"}</h2>
${group.map((tb) => `<div style="margin-bottom:0.35in">${table(tb)}</div>`).join("")}
</section>`,
    ),
  );
  // 6 Findings (ink)
  pages.push(
    (n, t) => `<section class="page ink">${run(n, t)}
<h2>Key findings</h2>
<div class="find">${r.findings.map((f) => `<div><h3>${e(f.title)}</h3><p>${e(f.body)}</p></div>`).join("")}</div>
${card.figures[0] ? `<div class="pull"><span class="display" style="color:${band}">${e(card.figures[0].value)}</span><span>${e(card.figures[0].label)}${card.figures[0].change ? `, ${e(card.figures[0].change)} vs ${e(r.comparison.toLowerCase())}` : ""}</span></div>` : ""}
</section>`,
  );
  // 7 Next steps + notes
  pages.push(
    (n, t) => `<section class="page">${run(n, t)}
<h2>What comes next</h2>
<ol class="steps">${r.nextSteps.map((s) => `<li>${e(s)}</li>`).join("")}</ol>
<div class="rule" style="margin-top:0.4in"></div>
<h3>About the data</h3>
<ul class="notes">${r.notes.map((s) => `<li>${e(s)}</li>`).join("")}</ul>
${card.review.note.startsWith("Anonymized") ? `<p class="small muted" style="margin-top:8pt">Anonymized: client names, brand keywords, locations and account details have been removed. Campaign work by the Nyxgen IT team.</p>` : ""}
</section>`,
  );
  // 8 Back cover (ink)
  pages.push(
    () => `<section class="page ink back">
<img src="${logos.paper}" alt="Nyxgen IT" style="height:0.4in">
<p class="display big">Want results like these? <span class="accent">Let&rsquo;s talk.</span></p>
<p class="lede" style="margin-top:0.3in;opacity:0.8">Book a free discovery call and we&rsquo;ll look at your marketing with you.</p>
<p style="margin-top:0.2in"><a href="${SITE}/contact?utm_source=case-study-pdf&amp;utm_medium=pdf&amp;utm_campaign=${e(card.slug)}" style="color:${ORANGE};font-weight:700;font-size:13pt">nyxgenit.com/contact</a></p>
<dl class="contact"><div><dt>Email</dt><dd><a href="mailto:info@nyxgenit.com">info@nyxgenit.com</a></dd></div><div><dt>Phone</dt><dd>+1 707 354 6709<br>+91 70099 56389</dd></div><div><dt>More case studies</dt><dd><a href="${SITE}/case-studies">nyxgenit.com/case-studies</a></dd></div></dl>
</section>`,
  );

  const total = pages.length;
  const body = pages.map((p, i) => p(i + 1, total)).join("\n");
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${e(r.name)}: ${kind(card)} case study | Nyxgen IT</title><style>${css(fonts, band)}</style></head><body>${body}</body></html>`;
  return { html, pages: total };
}

/** Every approved study with its report, in shelf order. */
export function all() {
  return CASE_STUDY_LIST.map((card) => {
    const r = REPORTS.find((x) => x.slug === card.slug);
    if (!r) throw new Error(`No report for ${card.slug}`);
    return { card, report: r };
  });
}
