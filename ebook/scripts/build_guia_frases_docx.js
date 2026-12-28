const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, ImageRun,
  Header, Footer, PageNumber, AlignmentType, ShadingType, Table, TableRow, TableCell,
  WidthType, VerticalAlign, ExternalHyperlink,
} = require("docx");
const palette = require("./lib/palette");
const { chapters } = require("./data/guia-frases");

const links = JSON.parse(fs.readFileSync(path.join(__dirname, "lib", "drive-links-guia-frases.json"), "utf8"));

const FONT = "Calibri";
const GREY = palette.grey;

const iconCache = {};
function getIcon(icon) {
  if (!iconCache[icon]) {
    iconCache[icon] = fs.readFileSync(path.join(__dirname, "..", "assets", "icons", "guia-frases", `${icon}.png`));
  }
  return iconCache[icon];
}

function fmHeading(pt, en) {
  return new Paragraph({
    shading: { type: ShadingType.CLEAR, fill: palette.cover },
    spacing: { before: 220, after: 100 },
    children: [
      new TextRun({ text: pt, bold: true, color: "FFFFFF", size: 23, font: FONT }),
      new TextRun({ text: en, italics: true, color: "8fc4ec", size: 16, font: FONT, break: 1 }),
    ],
  });
}

function fmPara(text, opts = {}) {
  return new Paragraph({ spacing: { after: 120, line: 276 }, children: [new TextRun({ text, color: palette.grey, size: 21, font: FONT, bold: opts.bold || false })] });
}

function bulletItem(text) {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 90, line: 264 },
    children: [new TextRun({ text, color: palette.navyDark, size: 21, font: FONT })],
  });
}

function dividerBlock(chapter) {
  const color = palette[chapter.color] || palette.cover;
  return new Table({
    width: { size: 9200, type: WidthType.DXA }, columnWidths: [1500, 7700],
    rows: [new TableRow({ children: [
      new TableCell({
        width: { size: 1500, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: color },
        margins: { top: 450, bottom: 450, left: 450, right: 0 }, verticalAlign: VerticalAlign.TOP,
        children: [new Paragraph({ children: [new ImageRun({ data: getIcon(chapter.icon), transformation: { width: 50, height: 50 }, type: "png" })] })],
      }),
      new TableCell({
        width: { size: 7700, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: color },
        margins: { top: 450, bottom: 450, left: 250, right: 450 },
        children: [
          new Paragraph({ spacing: { after: 30 }, children: [new TextRun({ text: `CAPÍTULO ${chapter.num} DE 5`, bold: true, color: "EAF3FA", size: 19, font: FONT })] }),
          new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: chapter.title, bold: true, color: "FFFFFF", size: 32, font: FONT })] }),
          new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: chapter.titleEn, italics: true, color: "EAF3FA", size: 24, font: FONT })] }),
          new Paragraph({ children: [new TextRun({ text: chapter.tagline, italics: true, color: "EAF3FA", size: 21, font: FONT })] }),
        ],
      }),
    ] })],
  });
}

function hCell(text, width) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    shading: { type: ShadingType.CLEAR, fill: palette.cover },
    margins: { top: 80, bottom: 80, left: 110, right: 110 },
    verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({ children: [new TextRun({ text, bold: true, color: "FFFFFF", size: 19, font: FONT })] })],
  });
}

function phraseRow([en, pt], url) {
  return new TableRow({ children: [
    new TableCell({
      width: { size: 3400, type: WidthType.DXA }, margins: { top: 70, bottom: 70, left: 110, right: 110 }, verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({ children: [new TextRun({ text: en, bold: true, color: palette.cover, size: 19, font: FONT })] })],
    }),
    new TableCell({
      width: { size: 3400, type: WidthType.DXA }, margins: { top: 70, bottom: 70, left: 110, right: 110 }, verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({ children: [new TextRun({ text: pt, color: GREY, size: 19, font: FONT })] })],
    }),
    new TableCell({
      width: { size: 2400, type: WidthType.DXA }, margins: { top: 70, bottom: 70, left: 110, right: 110 }, verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({ children: [new ExternalHyperlink({
        link: url,
        children: [new TextRun({ text: "▶ Ouvir", bold: true, color: palette.cover, size: 19, font: FONT, underline: {} })],
      })] })],
    }),
  ] });
}

function phrasesTable(chapter) {
  const header = new TableRow({ tableHeader: true, children: [hCell("English Phrase", 3400), hCell("Tradução (PT)", 3400), hCell("Áudio", 2400)] });
  const rows = chapter.phrases.map(([en, pt], idx) => {
    const num = String(idx + 1).padStart(2, "0");
    const fileName = `frase-cap${chapter.num}-${num}.mp3`;
    return phraseRow([en, pt], links[fileName]);
  });
  return new Table({ width: { size: 9200, type: WidthType.DXA }, columnWidths: [3400, 3400, 2400], rows: [header, ...rows] });
}

function hiddenHeading(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    pageBreakBefore: true,
    spacing: { after: 0 },
    children: [new TextRun({ text, color: "FFFFFF", size: 2, font: FONT })],
  });
}

async function main() {
  const coverBuffer = fs.readFileSync(path.join(__dirname, "..", "assets", "cover-guia-frases.png"));

  const bodyChildren = [
    hiddenHeading("Guia de Frases Prontas"),
    new Paragraph({ children: [new TextRun({ text: "Guia de Frases Prontas", bold: true, color: palette.cover, size: 50, font: FONT })] }),
    new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: "Ready-to-Use Phrases Guide", italics: true, color: palette.step6, size: 24, font: FONT })] }),

    fmHeading("Como usar este guia", "How to use this guide"),
    fmPara("Este é um guia enxuto, direto ao ponto: 75 frases prontas em inglês, organizadas em 5 capítulos por situação (reuniões, entrevistas, small talk, negociação e atendimento). Para cada frase você encontra três colunas: a frase em inglês, a tradução em português e um link de áudio."),
    fmPara("Clique no link ▶ Ouvir ao lado de qualquer frase para abrir o áudio com a pronúncia em inglês. No Word, esse link abre o arquivo de áudio no seu navegador padrão (use Ctrl+clique, se necessário, dependendo da versão do Word).", { bold: false }),
    bulletItem("Leia a frase em inglês e a tradução em português lado a lado."),
    bulletItem("Clique no áudio e repita em voz alta, imitando a pronúncia."),
    bulletItem("Leve este guia para sua próxima reunião, entrevista ou conversa em inglês — é rápido de consultar na hora H."),
    fmPara("Este material complementa o e-book English Speaking Practice, da Lumos Social, mas funciona também sozinho, como consulta rápida."),

    new Paragraph({ pageBreakBefore: true, spacing: { after: 100 }, children: [new TextRun({ text: "Direitos Autorais e Contato", bold: true, color: palette.cover, size: 28, font: FONT })] }),
    new Paragraph({ spacing: { after: 160 }, children: [new TextRun({ text: "Copyright and Contact", italics: true, color: palette.step6, size: 20, font: FONT })] }),
    fmPara("Guia de Frases Prontas · Ready-to-Use Phrases Guide"),
    fmPara("© 2026 Lumos Social. Todos os direitos reservados."),
    fmPara("Este material é protegido por direitos autorais. É proibida a reprodução, distribuição ou revenda deste conteúdo, total ou parcial, sem autorização prévia por escrito de Lumos Social."),
    new Paragraph({ spacing: { after: 120, line: 276 }, children: [
      new TextRun({ text: "Contato e suporte: ", bold: true, color: palette.cover, size: 21, font: FONT }),
      new TextRun({ text: "contato.lumossocial@gmail.com", color: palette.grey, size: 21, font: FONT }),
    ] }),
    new Paragraph({ spacing: { after: 120, line: 276 }, children: [
      new TextRun({ text: "Garantia: ", bold: true, color: palette.cover, size: 21, font: FONT }),
      new TextRun({ text: "você tem 7 (sete) dias corridos a partir da data da compra para solicitar o reembolso integral, sem necessidade de justificativa, conforme o direito de arrependimento previsto no art. 49 do Código de Defesa do Consumidor para compras realizadas fora do estabelecimento comercial. Basta entrar em contato pelo e-mail acima.", color: palette.grey, size: 21, font: FONT }),
    ] }),
    new Paragraph({ spacing: { after: 200, line: 276 }, children: [
      new TextRun({ text: "Sobre os áudios: ", bold: true, color: palette.cover, size: 21, font: FONT }),
      new TextRun({ text: "os arquivos de áudio deste material são gerados por voz sintética (text-to-speech), e não por um locutor humano. A pronúncia é tecnicamente correta e útil para o treino de listening, mas o tom é mais mecânico do que o de uma voz humana nativa.", color: palette.grey, size: 21, font: FONT }),
    ] }),
  ];

  for (const chapter of chapters) {
    bodyChildren.push(hiddenHeading(`Capítulo ${chapter.num}: ${chapter.title} (${chapter.titleEn})`));
    bodyChildren.push(dividerBlock(chapter));
    bodyChildren.push(new Paragraph({ spacing: { before: 200, after: 120 }, children: [new TextRun({ text: " ", size: 2 })] }));
    bodyChildren.push(phrasesTable(chapter));
  }

  const doc = new Document({
    sections: [
      {
        properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 0, bottom: 0, left: 0, right: 0 } } },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 0, after: 0 },
            children: [new ImageRun({ data: coverBuffer, transformation: { width: 794, height: 1123 }, type: "png" })],
          }),
        ],
      },
      {
        properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 800, bottom: 800, left: 1000, right: 1000 } } },
        headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "Guia de Frases Prontas", color: palette.lightGrey, size: 16, font: FONT })] })] }) },
        footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
          new TextRun({ text: "Página ", color: palette.lightGrey, size: 16, font: FONT }),
          new TextRun({ children: [PageNumber.CURRENT], color: palette.lightGrey, size: 16, font: FONT }),
        ] })] }) },
        children: bodyChildren,
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  const outDir = path.join(__dirname, "..", "output", "master");
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "Guia-de-Frases-Prontas.docx"), buffer);
  console.log("wrote guia-frases docx");
}

main();
