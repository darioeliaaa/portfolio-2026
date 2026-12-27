/**
 * Genera public/Dario_Elia_CV.pdf dagli stessi contenuti della pagina /cv.
 * Uso: npm run cv (serve Google Chrome; i font arrivano da Google Fonts).
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import * as cv from "../src/app/cv/cv-data.ts";
import { config } from "../src/data/config.ts";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = new URL("../public/Dario_Elia_CV.pdf", import.meta.url).pathname;
const PAGES = 2;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const link = (label, href) => `<a href="${esc(href)}">${esc(label)}</a>`;
const parts = (list) => list.map((p) => (typeof p === "string" ? esc(p) : link(p.label, p.href))).join("");
const mine = (m) => (m ? ` <b>${esc(m.label)}</b> ${esc(m.text)}` : "");

const block = (title, html) => `<section><h2>${esc(title)}</h2>${html}</section>`;
const entry = (e) => `<article class="entry">
  <div class="top"><h3>${esc(e.title)}</h3><span class="when">${esc(e.when)}</span></div>
  ${e.meta ? `<p class="meta">${parts(e.meta)}</p>` : ""}
  <ul>${(e.bullets ?? []).map((b) => `<li>${b.label ? `<b>${esc(b.label)}</b> ` : ""}${esc(b.text)}</li>`).join("")}</ul>
  ${e.tags ? `<p class="tags">${e.tags.map((t) => `<span>${esc(t)}</span>`).join(" ")}</p>` : ""}
</article>`;
const card = (c) => `<article class="card"><h3>${esc(c.title)}</h3><p class="meta">${parts(c.meta ?? [])}</p><p>${parts(c.text)}${mine(c.mine)}</p></article>`;

const phone = config.whatsapp.replace(/^39(\d{3})(\d{3})(\d{4})$/, "+39 $1 $2 $3");
// la seconda pagina comincia da qui: l'ultimo progetto principale non entra nella prima
const [firstProjects, moreProjects] = [cv.MAIN_PROJECTS.slice(0, 2), cv.MAIN_PROJECTS.slice(2)];

const html = `<!doctype html><html lang="it"><head><meta charset="utf-8"><title>Dario Elia - CV</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Unbounded:wght@600;700&display=block">
<style>
@page { size: A4; margin: 0 }
* { box-sizing: border-box; margin: 0; padding: 0 }
body { font: 400 11.4px/1.46 "Space Grotesk", sans-serif; color: #1e293b; -webkit-print-color-adjust: exact }
a { color: #2563eb; font-weight: 600; text-decoration: none }
h1, h2, .p2 strong { font-family: Unbounded, sans-serif }
.page { width: 210mm; min-height: 296.8mm; position: relative; display: flex; flex-direction: column }
.page + .page { break-before: page }
.hero { background: #0f172a; color: #fff; padding: 30px 53px 28px; display: flex; justify-content: space-between; align-items: center }
h1 { font-size: 31px; font-weight: 700; line-height: 1.2 }
.hero .role { color: #a5b8f8; font-size: 14px; font-weight: 500; margin-top: 8px }
.hero .contacts { text-align: right; font-size: 11.4px; line-height: 1.75; color: #cbd5e1 }
.hero .contacts b { color: #fff }
.hero a { color: inherit; font-weight: 400 }
.cols { display: grid; grid-template-columns: 232px 1fr; flex: 1 }
main { grid-column: 2; grid-row: 1; padding: 22px 48px 14px 36px }
aside { grid-column: 1; grid-row: 1; background: #f1f5f9; padding: 22px 26px 14px 34px; font-size: 11px }
section + section { margin-top: 15px }
h2 { display: flex; align-items: center; gap: 10px; font-size: 9.6px; font-weight: 600; letter-spacing: .07em; text-transform: uppercase; color: #2563eb; margin-bottom: 8px }
h2::after { content: ""; flex: 1; height: 1.5px; background: #d5dceb }
h3 { font-size: 13px; font-weight: 700; color: #0f172a; line-height: 1.3 }
.entry + .entry { margin-top: 12px }
.top { display: flex; justify-content: space-between; gap: 12px; align-items: baseline }
.when { font-size: 10.8px; font-weight: 500; color: #64748b; white-space: nowrap }
.meta { color: #64748b; font-size: 10.8px; margin: 1px 0 3px }
/* pallini veri e niente position: gli elementi posizionati vengono stampati per ultimi, e chi legge
   il testo del PDF (i software di selezione) troverebbe le descrizioni staccate dal loro lavoro */
ul { list-style: disc; padding-left: 13px }
li { margin-top: 2px }
li::marker { color: #2563eb }
.tags { margin-top: 5px; display: flex; flex-wrap: wrap; gap: 4px }
.tags span { background: #dfe8fb; color: #1e40af; font-size: 9.6px; font-weight: 600; padding: 1px 7px; border-radius: 6px }
aside h4 { font-size: 10px; font-weight: 700; color: #0f172a; margin-top: 8px }
aside h3 { font-size: 11.6px; margin-top: 8px }
aside .grey { color: #64748b; font-size: 10.6px }
.lang { display: flex; justify-content: space-between }
.p2 { padding: 40px 53px 74px }
.p2 > .bar { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid #0f172a; padding-bottom: 12px; margin-bottom: 20px; color: #64748b }
.p2 > .bar strong { font-size: 14.5px; color: #0f172a }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 11px 26px }
.card { border-top: 1.5px solid #d5dceb; padding-top: 8px }
section > .card { border: 0; padding: 0 }
.more { margin-top: 10px }
.note { color: #64748b; font-size: 10.8px; margin-bottom: 8px }
.gdpr { position: absolute; left: 53px; right: 53px; bottom: 26px; border-top: 1.5px solid #d5dceb; padding-top: 8px; font-size: 8.8px; line-height: 1.4; color: #64748b }
</style></head><body>
<div class="page">
  <header class="hero">
    <div><h1>${esc(config.author)}</h1><p class="role">${esc(cv.ROLE_LINE)}</p></div>
    <div class="contacts"><b>${phone}</b><br>${link(config.contactEmail, `mailto:${config.contactEmail}`)}<br>
      ${link("darioelia.it", config.site)} · ${link("github.com/darioeliaaa", config.social.github)}<br>
      ${link("linkedin.com/in/darioeliaaa", config.social.linkedin)} · ${esc(config.location)}</div>
  </header>
  <div class="cols">
    <main>
      ${block("Profilo", `<p>${esc(cv.PROFILE)}</p>`)}
      ${block("Esperienza", cv.EXPERIENCE_CV.map(entry).join(""))}
      ${block("Progetti principali", firstProjects.map(entry).join(""))}
    </main>
    <aside>
      ${block("Competenze", cv.SKILL_GROUPS.map((g) => `<h4>${esc(g.title)}</h4><p>${esc(g.skills)}</p>`).join(""))}
      ${block("Istruzione", cv.EDUCATION_CV.map((e) => `<h3>${esc(e.title)}</h3><p class="grey">${esc(e.org)}<br>${esc(e.when)}</p>`).join(""))}
      ${block("Lingue", cv.LANGUAGES.map((l) => `<p class="lang"><span>${esc(l.name)}</span> <span class="grey">${esc(l.level)}</span></p>`).join(""))}
      ${block("Disponibilità", `<p>${esc(cv.AVAILABILITY)}</p>`)}
    </aside>
  </div>
</div>
<div class="page p2">
  <div class="bar"><strong>${esc(config.author)}</strong><span>Sviluppatore full-stack junior · pagina 2 di 2</span></div>
  ${block("Progetti principali", moreProjects.map(entry).join(""))}
  ${block("Altri progetti universitari", `<div class="grid">${cv.UNI_PROJECTS.map(card).join("")}</div>`)}
  ${block("Case study personali", `<p class="note">${esc(cv.CASE_NOTE)}</p><div class="grid">${cv.CASE_STUDIES.map(card).join("")}</div><p class="more">${parts(cv.CASE_MORE)}</p>`)}
  ${block("Portfolio", card(cv.PORTFOLIO_CARD))}
  <p class="gdpr">${esc(cv.GDPR)}</p>
</div>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), "cv-"));
try {
    const page = join(dir, "cv.html");
    const pdf = join(dir, "cv.pdf");
    writeFileSync(page, html);
    execFileSync(CHROME, ["--headless=new", `--user-data-dir=${join(dir, "profile")}`, "--no-pdf-header-footer", "--virtual-time-budget=8000", `--print-to-pdf=${pdf}`, `file://${page}`], { stdio: "ignore", timeout: 45000 });
    const bytes = readFileSync(pdf);
    const count = bytes.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length ?? 0;
    if (process.env.CV_DRAFT) writeFileSync(process.env.CV_DRAFT, bytes);
    // se il testo cresce troppo esce una pagina in più: meglio fermarsi che pubblicare un CV rotto
    if (count !== PAGES) throw new Error(`Il CV ha ${count} pagine invece di ${PAGES}: accorcia i testi in cv-data.ts`);
    writeFileSync(OUT, bytes);
    console.log(`Scritto ${OUT} (${PAGES} pagine)`);
} finally {
    rmSync(dir, { recursive: true, force: true });
}
