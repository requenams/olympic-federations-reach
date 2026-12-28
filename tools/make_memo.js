const fs = require("fs");
const { Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType,
        AlignmentType, BorderStyle, ShadingType, LevelFormat } = require("docx");
const F = "Calibri";
const p = (text, opts = {}) => new Paragraph({ spacing: { after: 120, line: 276 }, ...opts.para,
  children: (Array.isArray(text) ? text : [{ text }]).map(r => new TextRun({ font: F, size: 22, ...r })) });
const h = (text) => new Paragraph({ spacing: { before: 200, after: 80 }, keepNext: true,
  children: [new TextRun({ text, font: F, size: 26, bold: true, color: "1F2A37" })] });
const bullet = (runs) => new Paragraph({ numbering: { reference: "b", level: 0 }, spacing: { after: 80, line: 276 },
  children: runs.map(r => new TextRun({ font: F, size: 22, ...r })) });
const meta = (k, v) => new Paragraph({ spacing: { after: 20 }, children: [
  new TextRun({ text: k + "\t", font: F, size: 22, bold: true }), new TextRun({ text: v, font: F, size: 22 })],
  tabStops: [{ type: "left", position: 1100 }] });

const W = [3400, 1300, 1500, 1500, 1660];
const cell = (t, i, head) => new TableCell({ width: { size: W[i], type: WidthType.DXA },
  margins: { top: 60, bottom: 60, left: 100, right: 100 },
  shading: head ? { type: ShadingType.CLEAR, fill: "1F2A37" } : undefined,
  children: [new Paragraph({ alignment: i === 0 ? AlignmentType.LEFT : AlignmentType.RIGHT,
    children: [new TextRun({ text: t, font: F, size: 20, bold: head, color: head ? "FFFFFF" : "191919" })] })] });
const row = (cells, head) => new TableRow({ children: cells.map((c, i) => cell(c, i, head)) });
const table = new Table({ width: { size: 9360, type: WidthType.DXA }, columnWidths: W, rows: [
  row(["Group", "Federations", "Median members", "Range", "Median year founded"], true),
  row(["Summer programme", "31", "172", "95 to 226", "1924"]),
  row(["LA28 additional sports", "5", "105", "75 to 143", "1998"]),
  row(["Winter programme", "8", "72.5", "53 to 132", "1940.5"]),
  row(["Recognised, not on the programme", "33", "98", "28 to 201", "1959"]),
]});

const doc = new Document({
  creator: "Miguel Requena Micó", title: "Global reach of IOC-recognised International Federations",
  numbering: { config: [{ reference: "b", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•",
    alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 240 } } } }] }] },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1200, bottom: 1200, left: 1273, right: 1273 } } },
    children: [
      new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: "MEMO", font: F, size: 20, bold: true, color: "F47230", characterSpacing: 60 })] }),
      new Paragraph({ spacing: { after: 160 }, children: [new TextRun({ text: "Global reach of IOC-recognised International Federations", font: F, size: 36, bold: true, color: "1F2A37" })] }),
      meta("From", "Miguel Requena Micó"),
      meta("Date", "28 December 2026"),
      new Paragraph({ spacing: { after: 160 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "D0D5DD", space: 6 } },
        tabStops: [{ type: "left", position: 1100 }], children: [
        new TextRun({ text: "Subject\t", font: F, size: 22, bold: true }),
        new TextRun({ text: "How widespread are the 77 federations, and does reach explain who is on the Olympic programme?", font: F, size: 22 })] }),

      h("Summary"),
      p([{ text: "Federations on the summer programme have a median of 172 member national federations; recognised federations outside the programme have 98. " , bold: true },
         { text: "Reach separates the two groups clearly, but it does not explain the five sports added for Los Angeles 2028: ten recognised federations are at least as widespread as every one of them." }]),

      h("Three findings"),
      bullet([{ text: "The summer programme is in a different league. ", bold: true }, { text: "Its smallest federation (sport climbing, 95 members) is close to the median recognised federation (98). Only three recognised federations reach the summer median: chess (201), karate (200) and lifesaving (180)." }]),
      bullet([{ text: "Reach did not decide the LA28 additions. ", bold: true }, { text: "Baseball and softball, cricket, flag football, lacrosse and squash have a median of 105 members and none has more than 143. Ten recognised federations have 143 or more, and 19 of the 33 have at least as many as sport climbing." }]),
      bullet([{ text: "The programme is old. ", bold: true }, { text: "The median summer federation was founded in 1924 and 77% of them before 1950. The median recognised federation dates from 1959, and the LA28 additions from 1998." }]),

      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 120, after: 40 },
        children: [new ImageRun({ type: "png", data: fs.readFileSync("figures/reach_by_group.png"), transformation: { width: 560, height: 252 } })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 160 }, children: [new TextRun({ text: "Figure 1. Member national federations, one dot per International Federation. The black bar is the group median.", font: F, size: 18, color: "666666" })] }),

      table,
      new Paragraph({ spacing: { before: 60, after: 120 }, children: [new TextRun({ text: "Table 1. Reach and age by group. Boxing is counted in the summer programme under World Boxing.", font: F, size: 18, color: "666666" })] }),

      h("What this suggests"),
      bullet([{ text: "Reach works as a threshold. ", bold: true }, { text: "Almost every summer federation has more than 100 members, so a recognised federation below that level is far from the programme on this measure alone." }]),
      bullet([{ text: "Above the threshold, other criteria take over. ", bold: true }, { text: "The LA28 additions were proposed by the Organising Committee, and their reach is modest. Popularity in the host country, cost and venue fit are the likely drivers, and they are outside this data set." }]),
      bullet([{ text: "A short list for development support. ", bold: true }, { text: "Ten recognised federations already have 143 members or more, among them karate, wushu and muaythai. For them reach is no longer the constraint." }]),

      h("Method and limits"),
      p("The data set has one row per federation: sport, group, number of member national federations and year founded. It covers the 31 federations of the summer programme, the five additional sports, the eight winter federations (ski mountaineering included, after Milano Cortina 2026) and the 33 other IOC-recognised federations."),
      bullet([{ text: "Source. ", bold: true }, { text: "Membership tables of ASOIF, the Winter Olympic Federations and ARISF as published on Wikipedia, read in December 2026. The counts are not yet checked against each federation's own member list." }]),
      bullet([{ text: "Definitions differ. ", bold: true }, { text: "Some federations count associate or provisional members and some do not. Where two tables disagreed, the table of the federation's own group was used." }]),
      bullet([{ text: "Members are not participants. ", bold: true }, { text: "A member federation says the sport is organised in a country, not how many people practise it." }]),
      p([{ text: "Next step: ", bold: true }, { text: "verify each count at the source and add the continental spread of members." }]),
      p([{ text: "Code and data: github.com/requenams", color: "666666", size: 20 }]),
    ] }],
});
Packer.toBuffer(doc).then(b => fs.writeFileSync("memo.docx", b));
