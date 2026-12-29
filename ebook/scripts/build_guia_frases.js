const fs = require("fs");
const path = require("path");
const palette = require("./lib/palette");
const { chapters } = require("./data/guia-frases");
const { dividerPage, phrasesTable, guiaCss } = require("./lib/render-guia-frases");

const links = JSON.parse(fs.readFileSync(path.join(__dirname, "lib", "drive-links-guia-frases.json"), "utf8"));

const masterCss = `
  @page {
    size: A4;
    margin: 1.7cm 2cm 1.9cm 2cm;
    @top-right { content: "Guia de Frases Prontas"; font-size: 8pt; color: #${palette.lightGrey}; font-family: 'Helvetica', Arial, sans-serif; }
    @bottom-center { content: "Página " counter(page); font-size: 8pt; color: #${palette.lightGrey}; font-family: 'Helvetica', Arial, sans-serif; }
  }
  @page gfcover { margin: 0; @top-right { content: none; } @bottom-center { content: none; } }
  @page gfnofooter { margin: 1.7cm 2cm 1.9cm 2cm; @bottom-center { content: none; } }
  @page gfdivider { margin: 0; @top-right { content: none; } @bottom-center { content: none; } }
  @page gftable { margin: 1.7cm 2cm 1.9cm 2cm; @top-right { content: "Guia de Frases Prontas"; font-size: 8pt; color: #${palette.lightGrey}; font-family: 'Helvetica', Arial, sans-serif; } @bottom-center { content: "Página " counter(page); font-size: 8pt; color: #${palette.lightGrey}; font-family: 'Helvetica', Arial, sans-serif; } }

  * { box-sizing: border-box; }
  body { font-family: 'Helvetica', Arial, sans-serif; color: #${palette.grey}; font-size: 10.5pt; line-height: 1.42; margin: 0; }

  .gf-cover-page { page: gfcover; margin: 0; padding: 0; width: 21cm; height: 29.7cm; overflow: hidden; }
  .gf-cover-page img { width: 100%; height: 100%; display: block; object-fit: cover; }

  .gf-fm { page: gfnofooter; }
  .gf-fm h1.booktitle { font-size: 24pt; color: #${palette.cover}; margin: 0 0 2px 0; }
  .gf-fm .subtitle-line { font-size: 12pt; color: #${palette.step6}; font-style: italic; margin-bottom: 16px; }
  .gf-fm h2 { background: #${palette.cover}; color: #fff; padding: 6px 12px; font-size: 12pt; border-radius: 3px; margin: 14px 0 4px 0; }
  .gf-fm h2 .en { display: block; font-weight: normal; font-style: italic; font-size: 8.5pt; color: #8fc4ec; margin-top: 1px; }
  .gf-fm p { margin: 0 0 8px 0; }
  .gf-fm ul { margin: 4px 0 10px 0; padding-left: 20px; }
  .gf-fm li { margin-bottom: 5px; }
  .gf-legal-page { page-break-after: always; }
  .gf-legal-en { font-style: italic; color: #97A6B5; font-size: 8.5pt; margin-top: 10px; }

  ${guiaCss}
`;

function introPage() {
  return `<div class="gf-fm gf-intro">
    <h1 class="booktitle">Guia de Frases Prontas</h1>
    <div class="subtitle-line">Ready-to-Use Phrases Guide</div>

    <h2>Como usar este guia<span class="en">How to use this guide</span></h2>
    <p>Este é um guia enxuto, direto ao ponto: <b>75 frases prontas em inglês</b>, organizadas em <b>5 capítulos</b> por situação (reuniões, entrevistas, small talk, negociação e atendimento). Para cada frase você encontra três colunas: a frase em inglês, a tradução em português e um botão de áudio.</p>
    <p><b>Clique no botão &#9654; Ouvir</b> ao lado de qualquer frase para abrir o áudio com a pronúncia em inglês. No PDF e no Word, esse botão é um link clicável: basta tocar ou clicar nele para abrir o arquivo de áudio no seu navegador ou tocador padrão e ouvir a frase sendo falada.</p>
    <ul>
      <li>Leia a frase em inglês e a tradução em português lado a lado.</li>
      <li>Clique no áudio e repita em voz alta, imitando a pronúncia.</li>
      <li>Leve este guia para sua próxima reunião, entrevista ou conversa em inglês — é rápido de consultar na hora H.</li>
    </ul>
    <p class="gf-audio-demo">Este material complementa o e-book <b>English Speaking Practice</b>, da Lumos Social, mas funciona também sozinho, como consulta rápida.</p>
  </div>`;
}

function closingPage() {
  return `<div class="gf-fm gf-legal-page">
    <h2>Direitos Autorais e Contato<span class="en">Copyright and Contact</span></h2>
    <p><b>Guia de Frases Prontas</b> &nbsp;·&nbsp; Ready-to-Use Phrases Guide</p>
    <p><b>Autoria:</b> criação independente de Lucas M P Lopes, produzido para Lumos Social.</p>
    <p>© 2026 Lumos Social. Todos os direitos reservados.</p>
    <p>Este material é protegido por direitos autorais. É proibida a reprodução, distribuição ou revenda deste conteúdo, total ou parcial, sem autorização prévia por escrito de Lumos Social.</p>
    <p><b>Contato e suporte:</b> contato.lumossocial@gmail.com</p>
    <p><b>Garantia:</b> você tem 7 (sete) dias corridos a partir da data da compra para solicitar o reembolso integral, sem necessidade de justificativa, conforme o direito de arrependimento previsto no art. 49 do Código de Defesa do Consumidor para compras realizadas fora do estabelecimento comercial. Basta entrar em contato pelo e-mail acima.</p>
    <p><b>Sobre os áudios:</b> os arquivos de áudio deste material são gerados por voz sintética (text-to-speech), e não por um locutor humano. A pronúncia é tecnicamente correta e útil para o treino de listening, mas o tom é mais mecânico do que o de uma voz humana nativa.</p>
    <p class="gf-legal-en">Authorship: independently created by Lucas M P Lopes, produced for Lumos Social. © 2026 Lumos Social. All rights reserved. Reproduction, distribution or resale of this material, in whole or in part, without prior written authorization from Lumos Social is prohibited. Support: contato.lumossocial@gmail.com. Refund: full refund within 7 days of purchase, no questions asked. About the audio: the audio files are generated with synthetic text-to-speech voice, not a human narrator; pronunciation is accurate but the tone is more mechanical than a native human voice.</p>
  </div>`;
}

function main() {
  const parts = [];
  parts.push(`<div class="gf-cover-page"><img src="file://${path.join(__dirname, "..", "assets", "cover-guia-frases.png")}"></div>`);
  parts.push(introPage());
  for (const chapter of chapters) {
    parts.push(dividerPage(chapter));
    parts.push(phrasesTable(chapter, links));
  }
  parts.push(closingPage());

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Guia de Frases Prontas</title>
<style>${masterCss}</style>
</head>
<body>
${parts.join("\n")}
</body>
</html>`;

  const outDir = path.join(__dirname, "..", "output", "master");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "Guia-de-Frases-Prontas.html");
  fs.writeFileSync(outPath, html);
  console.log("wrote", outPath, `(${(html.length / 1e3).toFixed(0)} KB)`);
}

main();
