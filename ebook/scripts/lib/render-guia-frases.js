const path = require("path");
const palette = require("./palette");
const { audioLink, esc } = require("./render-html");

function iconPath(icon) {
  return "file://" + path.join(__dirname, "..", "..", "assets", "icons", "guia-frases", `${icon}.png`);
}

function dividerPage(chapter) {
  const color = palette[chapter.color] || palette.cover;
  return `<div class="gf-divider-page" id="gf-cap-${chapter.num}" style="background:#${color};">
    <div class="gf-dtop">
      <img src="${iconPath(chapter.icon)}">
      <div class="gf-eyebrow">CAPÍTULO ${chapter.num} DE 5 · CHAPTER ${chapter.num} OF 5</div>
    </div>
    <h1>${esc(chapter.title)}</h1>
    <div class="gf-nameEn">${esc(chapter.titleEn)}</div>
    <div class="gf-tagline">${esc(chapter.tagline)}</div>
  </div>`;
}

function phrasesTable(chapter, links) {
  const rows = chapter.phrases.map(([en, pt], idx) => {
    const num = String(idx + 1).padStart(2, "0");
    const fileName = `frase-cap${chapter.num}-${num}.mp3`;
    const url = links[fileName];
    return `<tr>
      <td class="gf-en">${esc(en)}</td>
      <td class="gf-pt">${esc(pt)}</td>
      <td class="gf-audio">${audioLink("Ouvir", url)}</td>
    </tr>`;
  }).join("");
  return `<div class="gf-table-page">
    <table class="gf-phrase-table">
      <tr><th>English Phrase</th><th>Tradução (PT)</th><th>Áudio</th></tr>
      ${rows}
    </table>
  </div>`;
}

const guiaCss = `
  .gf-divider-page {
    page: gfdivider;
    page-break-before: always;
    color: #fff;
    width: 21cm; height: 29.7cm;
    padding: 3.4cm 2.4cm;
    box-sizing: border-box;
  }
  .gf-dtop { display: flex; align-items: center; gap: 18px; margin-bottom: 10px; }
  .gf-dtop img { width: 64px; height: 64px; opacity: 0.92; }
  .gf-eyebrow { color: #EAF3FA; letter-spacing: 3px; font-weight: bold; font-size: 11pt; opacity: 0.85; }
  .gf-divider-page h1 { font-size: 32pt; margin: 10px 0 2px 0; }
  .gf-nameEn { font-style: italic; color: #EAF3FA; font-size: 15pt; margin-bottom: 10px; opacity: 0.92; }
  .gf-tagline { font-style: italic; color: #EAF3FA; font-size: 13pt; opacity: 0.85; max-width: 14cm; }

  .gf-table-page { page: gftable; page-break-before: always; }
  .gf-phrase-table { width: 100%; border-collapse: collapse; font-size: 10pt; }
  .gf-phrase-table th { background: #${palette.cover}; color: #fff; text-align: left; padding: 7px 10px; font-size: 9.5pt; }
  .gf-phrase-table td { padding: 7px 10px; border-bottom: 1px solid #E3E9EF; vertical-align: middle; }
  .gf-phrase-table tr:nth-child(even) td { background: #F5F9FC; }
  .gf-phrase-table .gf-en { font-weight: bold; color: #${palette.cover}; width: 38%; }
  .gf-phrase-table .gf-pt { color: #${palette.grey}; width: 36%; }
  .gf-phrase-table .gf-audio { width: 26%; }
  .gf-phrase-table .gf-audio .audio-link { margin: 0; }
  .gf-phrase-table .gf-audio .audio-link a { padding: 3px 11px; font-size: 9pt; }

  .audio-link { margin: 0; }
  .audio-link a { display: inline-block; background: #${palette.cover}; color: #fff; text-decoration: none; padding: 5px 12px; border-radius: 14px; font-size: 9.5pt; font-weight: bold; }

  .gf-intro { }
  .gf-intro h1 { font-size: 24pt; color: #${palette.cover}; margin-bottom: 2px; }
  .gf-intro .h1en { font-style: italic; color: #${palette.step6}; font-size: 12pt; margin-bottom: 14px; }
  .gf-intro p { margin: 0 0 9px 0; font-size: 10.5pt; }
  .gf-intro ul { margin: 6px 0 14px 0; padding-left: 20px; }
  .gf-intro li { margin-bottom: 6px; }
  .gf-intro .gf-audio-demo { margin-top: 4px; }
`;

module.exports = { dividerPage, phrasesTable, guiaCss, iconPath };
