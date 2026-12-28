const pptxgen = require("pptxgenjs");
const { applyTheme } = require(process.env.APPLY_THEME || "./apply_theme.js");
const THEME = { name: "Plain", headFontFace: "Calibri", bodyFontFace: "Calibri",
  colors: { dk1: "1A1A1A", lt1: "FFFFFF", dk2: "0B4F6C", lt2: "EEF4F7", accent1: "0B4F6C", accent2: "E0701C",
            accent3: "8C8C8C", accent4: "BFBFBF", accent5: "2E7D5B", accent6: "7A4E9C", hlink: "1F5FA8", folHlink: "7A4E9C" } };
const BLUE = "0B4F6C", ORANGE = "E0701C", GREY = "9DB7C4";
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.title = "Global reach of IOC-recognised International Federations";
pres.author = "Miguel Requena Micó";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;
const SRC = "Source: membership tables of ASOIF, Winter Olympic Federations and ARISF (Wikipedia, December 2026). Own analysis.";

pres.defineSlideMaster({ title: "TITLE", background: { color: C.text2 }, objects: [
  { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.3, w: 11.7, h: 1.6, fontSize: 40, bold: true, color: C.background1, valign: "bottom", align: "left", margin: 0 }, text: "" } },
  { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 4.1, w: 11.7, h: 1.4, fontSize: 20, color: C.background2, valign: "top", align: "left", margin: 0 }, text: "" } } ] });
pres.defineSlideMaster({ title: "CONTENT", background: { color: C.background2 }, objects: [
  { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 0.5, w: 11.7, h: 1.0, fontSize: 30, bold: true, color: C.text2, valign: "top", align: "left", margin: 0 }, text: "" } },
  { text: { text: SRC, options: { x: 0.8, y: 6.9, w: 10.8, h: 0.3, fontSize: 10, color: "5F7480", margin: 0 } } } ],
  slideNumber: { x: 12.0, y: 6.9, w: 0.5, h: 0.3, fontSize: 10, color: "5F7480", align: "right" } });

const chartBase = () => ({ catAxisLabelColor: "1A1A1A", valAxisLabelColor: "8C8C8C", catAxisLabelFontSize: 12, valAxisLabelFontSize: 11,
  catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", dataLabelFontFace: "+mn-lt", dataLabelColor: "1A1A1A", dataLabelFontSize: 12,
  valGridLine: { style: "none" }, catGridLine: { style: "none" }, showLegend: false, showValue: true, dataLabelPosition: "outEnd",
  dataLabelFormatCode: "General", valAxisMinVal: 0, valAxisHidden: true, valAxisLineShow: false, barDir: "bar", catAxisOrientation: "maxMin" });
const points = (s, items, x, y, w) => s.addText(items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < items.length - 1, paraSpaceAfter: 10 } })),
  { x, y, w, h: 4.6, fontSize: 16, color: C.text1, valign: "top", margin: 0, isTextBox: true });

pres.addSection({ title: "Analysis" });
let s = pres.addSlide({ masterName: "TITLE", sectionTitle: "Analysis" });
s.addText("Global reach of IOC-recognised International Federations", { placeholder: "title" });
s.addText("Does the number of national federations explain who is on the Olympic programme?\nMiguel Requena Micó, December 2026", { placeholder: "body" });
s.addNotes("A short look at the 77 International Federations recognised by the IOC, using how many national federations each one has and when it was founded.");

s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Analysis" });
s.addText("Summer programme federations have far more national members", { placeholder: "title" });
s.addText("Median number of member national federations", { x: 0.8, y: 1.6, w: 7.4, h: 0.35, fontSize: 14, color: C.text2, margin: 0, isTextBox: true });
s.addChart(pres.charts.BAR, [{ name: "Median members", labels: ["Summer programme (31)", "LA28 additional sports (5)", "Recognised, not on programme (33)", "Winter programme (8)"], values: [172, 105, 98, 72.5] }],
  { x: 0.6, y: 2.0, w: 7.6, h: 4.5, ...chartBase(), chartColors: [BLUE, GREY, GREY, GREY], valAxisMaxVal: 200, barGapWidthPct: 60 });
points(s, ["The median summer federation has 172 members. The median recognised federation has 98.",
           "Only chess, karate and lifesaving reach the summer median.",
           "Winter federations are small by nature: fewer countries have snow and ice."], 8.7, 2.1, 3.8);
s.addNotes("Summer federations are in a different league. Sport climbing, the smallest of them with 95 members, is level with the typical recognised federation.");

s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Analysis" });
s.addText("Reach does not explain the five sports added for LA28", { placeholder: "title" });
const labels = ["Chess", "Karate", "Lifesaving", "University sport", "Boules", "Wushu", "Underwater sports", "Muaythai", "Automobile sport", "Kickboxing", "Baseball and softball", "Squash", "Cricket", "Lacrosse", "Flag football"];
const values = [201, 200, 180, 164, 162, 160, 156, 148, 145, 143, 143, 115, 105, 92, 75];
s.addText([{ text: "Member national federations: " }, { text: "LA28 additional sports", options: { bold: true, color: C.accent2 } }, { text: " and the ten largest recognised federations" }],
  { x: 0.8, y: 1.6, w: 7.6, h: 0.35, fontSize: 14, color: C.text2, margin: 0, isTextBox: true });
s.addChart(pres.charts.BAR, [{ name: "Members", labels, values }],
  { x: 0.6, y: 2.0, w: 7.6, h: 4.7, ...chartBase(), chartColors: values.map((_, i) => (i >= 10 ? ORANGE : GREY)), valAxisMaxVal: 240, catAxisLabelFontSize: 11, dataLabelFontSize: 11, barGapWidthPct: 40 });
points(s, ["The five additions have a median of 105 members, and none has more than 143.",
           "Ten recognised federations have 143 or more.",
           "The additions were proposed by the Organising Committee. What they offer the host matters more than how widespread they are."], 8.7, 2.1, 3.8);
s.addNotes("Baseball and softball is the most widespread addition with 143 members. Ten recognised federations match or exceed it.");

s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Analysis" });
s.addText("The programme is old; newer federations sit in recognition", { placeholder: "title" });
const hd = (t) => ({ text: t, options: { bold: true, color: "FFFFFF", fill: { color: "0B4F6C" } } });
const rows = [[hd("Group"), hd("Federations"), hd("Median year founded"), hd("Founded before 1950")],
  ["Summer programme", "31", "1924", "77%"], ["Winter programme", "8", "1940.5", "50%"],
  ["Recognised, not on programme", "33", "1959", "36%"], ["LA28 additional sports", "5", "1998", "20%"]];
s.addTable(rows, { x: 0.8, y: 1.9, w: 11.7, colW: [4.8, 2.0, 2.6, 2.3], fontSize: 16, color: "1A1A1A", fontFace: "Calibri", rowH: 0.55, valign: "middle",
  border: { type: "solid", color: "C9D8E0", pt: 0.75 }, fill: { color: "FFFFFF" }, margin: [0.05, 0.15, 0.05, 0.15] });
points(s, ["Three in four summer federations were founded before 1950.",
           "The youngest on the programme is World Boxing (2023), which took over the sport after the IOC withdrew recognition from the previous federation."], 0.8, 5.0, 11.7);
s.addNotes("Age follows the same order as reach, except for the LA28 additions, which are the youngest group.");

s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Analysis" });
s.addText("Conclusions and next steps", { placeholder: "title" });
s.addText("Conclusions", { x: 0.8, y: 1.7, w: 5.6, h: 0.4, fontSize: 18, bold: true, color: C.accent2, margin: 0, isTextBox: true });
points(s, ["Reach works as a threshold: 30 of 31 summer federations have more than 100 members.",
           "Above that level, reach stops deciding. The LA28 additions show it.",
           "Ten recognised federations are already past the threshold."], 0.8, 2.25, 5.5);
s.addText("Next steps", { x: 7.0, y: 1.7, w: 5.5, h: 0.4, fontSize: 18, bold: true, color: C.accent2, margin: 0, isTextBox: true });
points(s, ["Check every count against the federation's own member list.",
           "Add how members are spread across the five continents.",
           "Compare with participation and audience data where it is public."], 7.0, 2.25, 5.5);
s.addNotes("The counts come from public tables and still need checking at the source. Continental spread is the natural next variable.");

(async () => { await pres.writeFile({ fileName: "slides.pptx" }); await applyTheme("slides.pptx", THEME); })();
