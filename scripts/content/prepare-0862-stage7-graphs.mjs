// Run from the project root with node --import tsx.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { contentPackage } from "../../src/lib/content-package-content.ts";
import { validatePackageSvg } from "../../src/lib/content-package-svg.ts";
import { blue, light, width, escape, fixed, pair, line, label, dot, arrow, canvas } from "./0862-geometry-svg.mjs";

const root = "content/original/0862";
const assetRoot = root + "/data-svg";
const oldFigures = JSON.parse(readFileSync(root + "/practice-diagrams.json", "utf8"));
const key = "0862-s7-sequences-graphs", previousVersion = "1.1.0", version = "1.1.1";
const guide = { color: "#cee0ec", weight: 1 };
const dashed = { dash: true };
const box = (x, y, width, height, fill = light, dash = false) =>
  `<rect x="${fixed(x)}" y="${y}" width="${fixed(width)}" height="${height}" rx="5" fill="${fill}" stroke="${blue}" stroke-width="2"${dash ? ' stroke-dasharray="6 4"' : ""}/>`;
const signed = n => String(n).replace("-", "−");

function countedRows(counts, kind) {
  const title = kind === "Row" ? "Seats in each row" : "Parts in each panel";
  const unit = kind === "Row" ? "seats" : "parts";
  const bars = counts.map((value, index) => {
    const y = 49 + index * 46, length = 232 * value / Math.max(...counts);
    return label(51, y + 19, kind + " " + (index + 1), 17)
      + box(104, y, length, 26) + label(129 + length, y + 19, value, 17);
  }).join("");
  const next = kind === "Row" ? label(51, 254, "Row 5", 17) + label(126, 254, "?", 24) : "";
  return canvas(label(220, 27, title) + bars + next,
    counts.map((n, i) => `${kind} ${i + 1}: ${n} ${unit}`).join(". ") + ".", { height: kind === "Row" ? 273 : 199 });
}

function sequences(stem) {
  const hall = /rows in a hall have ([\d, ]+) seats/.exec(stem);
  if (hall) return countedRows(hall[1].split(",").map(Number), "Row");
  const fence = /uses (\d+) parts for panel 1, (\d+) parts for panel 2 and (\d+) parts for panel 3/.exec(stem);
  if (fence) return countedRows(fence.slice(1).map(Number), "Panel");
  const sequence = /first four terms (?:of a sequence )?are ([-\d, ]+)\./.exec(stem);
  assert(sequence, stem);
  const values = sequence[1].split(",").map(Number);
  assert(values.length === 4 && values.every(Number.isSafeInteger), stem);
  const next = !stem.includes("position 1");
  const entries = next ? [...values, null] : values;
  const gap = 82, start = (width - (entries.length - 1) * gap) / 2;
  let drawing = label(220, 28, "Position in the sequence", 18);
  for (const [index, value] of entries.entries()) {
    const x = start + index * gap;
    drawing += label(x, 62, index + 1, 16) + box(x - 31, 74, 62, 54, value === null ? "#fff" : light, value === null)
      + label(x, 108, value === null ? "?" : signed(value), 24);
  }
  return canvas(drawing, "The first four positions contain " + values.map(signed).join(", ") + "."
    + (next ? " The next position is blank." : ""), { height: 153 });
}

function machine(input, rule, output, description, xLabel = "Input", yLabel = "Output") {
  return canvas(label(75, 39, xLabel, 17) + label(220, 39, "Rule", 17) + label(365, 39, yLabel, 17)
    + box(25, 53, 100, 54, input === "?" ? "#fff" : light, input === "?")
    + box(157, 53, 126, 54) + box(315, 53, 100, 54, output === "?" ? "#fff" : light, output === "?")
    + label(75, 87, input) + label(220, 87, rule) + label(365, 87, output)
    + line([127, 80], [155, 80]) + arrow(154, 80) + line([285, 80], [313, 80]) + arrow(312, 80),
  description, { height: 131 });
}

function functions(stem) {
  const add = /adds (-?\d+)\. One input is (-?\d+)/.exec(stem);
  if (add) return machine(add[2], "Add " + add[1], "?", `Input ${add[2]} goes through the add-${add[1]} machine. The output is blank.`);
  const multiply = /multiplies its input by (-?\d+)\. One output is (-?\d+)/.exec(stem);
  if (multiply) return machine("?", "× " + multiply[1], multiply[2], `The input is blank. The machine multiplies it by ${multiply[1]} to give ${multiply[2]}.`);
  const seeds = /bundle holds (\d+) seeds/.exec(stem);
  if (seeds) {
    const count = Number(seeds[1]);
    assert(count > 0 && count <= 35, stem);
    const bundle = (x, y) => '<path d="M' + (x - 27) + ' ' + (y + 15) + ' l10 -10 h34 l10 10 l7 48 h-68 Z" fill="#e3f2fa" stroke="' + blue + '" stroke-width="2"/>';
    const drawing = box(41, 45, 153, 96)
      + Array.from({ length: count }, (_, i) => dot([68 + (i % 7) * 16, 64 + Math.floor(i / 7) * 14], 3.7)).join("")
      + label(118, 29, count + " seeds", 18) + label(118, 169, "One bundle", 17)
      + bundle(270, 49) + label(318, 94, "···", 22) + bundle(367, 49)
      + label(318, 169, "x bundles in all", 17);
    return canvas(drawing, `One bundle contains ${count} seeds. There are x bundles in all. The total number of seeds is y.`, { height: 188 });
  }
  const bag = /bag weighs (\d+) g when empty/.exec(stem);
  assert(bag, stem);
  const shape = x => `<path d="M${x-26} 58 l10 -13 h32 l10 13 l6 45 h-64 Z" fill="#e4f2fb" stroke="${blue}" stroke-width="2.4"/>`;
  return canvas(shape(86) + label(86, 83, bag[1] + " g") + label(86, 132, "Empty bag", 17)
    + box(179, 54, 82, 49, "#fbecd1") + label(220, 86, "x g") + label(220, 132, "Contents", 17)
    + shape(354) + label(354, 83, "y g") + label(354, 132, "Full bag", 17),
  `Empty bag: ${bag[1]} g. Contents: x g. Full bag: y g.`, { height: 154 });
}

function unnumberedGrid() {
  let drawing = "";
  const x = index => 64 + 32 * index, y = index => 202 - 22 * index;
  for (let index = 0; index <= 10; index++) drawing += line([x(index), y(0)], [x(index), y(7)], guide);
  for (let index = 0; index <= 7; index++) drawing += line([x(0), y(index)], [x(10), y(index)], guide);
  return canvas(drawing + line([x(0), y(0)], [x(0), y(7)]) + line([x(0), y(0)], [x(10), y(0)])
    + label(64, 34, "y", 19) + label(401, 208, "x", 19) + label(220, 237, "Choose a scale for each axis", 17),
  "Blank x and y axes. There are no scales or plotted points.", { height: 256 });
}

function parallelLine(a, b, across) {
  const magnitude = Math.max(Math.abs(a), Math.abs(b));
  const step = magnitude <= 5 ? 1 : magnitude <= 15 ? 2 : 5;
  const limit = Math.max(4, Math.ceil((magnitude + 2) / step) * step);
  const y0 = 171, x0 = 220, size = 138, units = size / limit;
  const x = n => x0 + n * units, y = n => y0 - n * units;
  const horizontal = [x(-limit), x(limit)], vertical = [y(limit), y(-limit)];
  let drawing = "";
  for (let tick = -limit; tick <= limit; tick += step) {
    drawing += line([x(tick), vertical[0]], [x(tick), vertical[1]], guide)
      + line([horizontal[0], y(tick)], [horizontal[1], y(tick)], guide)
      + label(x(tick), 334, signed(tick), 14)
      + label(58, y(tick) + 4, signed(tick), 14);
  }
  drawing += line([horizontal[0], y0], [horizontal[1], y0]) + line([x0, vertical[0]], [x0, vertical[1]])
    + label(375, y0 + 5, "x", 18) + label(x0, 24, "y", 18);
  const focus = { color: "#14688c", weight: 4, dash: true };
  drawing += across ? line([horizontal[0], y(b)], [horizontal[1], y(b)], focus) : line([x(a), vertical[0]], [x(a), vertical[1]], focus);
  drawing += dot([x(a), y(b)], 5) + label(x(a) + (a > 0 ? -13 : 13), y(b) + (b >= 0 ? -11 : 22), "P", 17)
    + line([91, 361], [121, 361], focus) + label(171, 366, "Given line", 17);
  const direction = across ? "horizontal" : "vertical";
  return canvas(drawing, `Coordinate grid. The dashed line is ${direction} and passes through P (${a}, ${b}).`, { height: 385 });
}

function straightLines(stem) {
  const parallel = /(?:parallel to the ([xy])-axis|(horizontal)).*?\((-?\d+),\s*(-?\d+)\)/.exec(stem);
  if (parallel) return parallelLine(Number(parallel[3]), Number(parallel[4]), parallel[1] === "x" || Boolean(parallel[2]));
  if (/Use the three values of x/.test(stem)) return unnumberedGrid();
  const equation = /equation of a line is \\\(y=(.*?)\\\)/.exec(stem);
  const input = /when x = (-?\d+)/.exec(stem);
  assert(equation && input, stem);
  return machine(input[1], equation[1], "?", `Substitute the given x value ${input[1]} into y = ${equation[1]}. The output y is blank.`, "x", "y");
}

function axisStep(max) {
  const magnitude = 10 ** Math.floor(Math.log10(max / 5));
  return Math.max(1, [1, 2, 5, 10].find(n => n * magnitude >= max / 5) * magnitude);
}

function filling(stem, html) {
  assert.match(stem, /^A tank fills/);
  const table = html.match(/<tbody>(.*?)<\/tbody>/)?.[1];
  assert(table);
  const points = [...table.matchAll(/<tr><td>(\d+)<\/td><td>(\d+)<\/td><\/tr>/g)].map(([,x,y]) => [Number(x), Number(y)]);
  assert(points.length === 3 && points.every(([x,y],i) => i === 0 ? x === 0 : x > points[i - 1][0] && y > points[i - 1][1]));
  const yStep = axisStep(points.at(-1)[1]);
  const maxX = points.at(-1)[0], maxY = Math.ceil(points.at(-1)[1] / yStep) * yStep;
  const left = 68, right = 399, top = 47, bottom = 214;
  const x = n => left + n * (right - left) / maxX, y = n => bottom - n * (bottom - top) / maxY;
  let drawing = label(126, 23, "Water depth (cm)", 18) + label(223, 270, "Time (minutes)", 18);
  for (const [t] of points) {
    drawing += line([x(t), top], [x(t), bottom], guide) + label(x(t), 243, t, 15);
  }
  for (let v = 0; v <= maxY; v += yStep) {
    drawing += line([left, y(v)], [right, y(v)], guide) + label(left - 20, y(v) + 4, v, 15);
  }
  drawing += line([left, top], [left, bottom]) + line([left, bottom], [right, bottom])
    + `<polyline points="${points.map(([t,v]) => pair([x(t), y(v)])).join(" ")}" fill="none" stroke="${blue}" stroke-width="3"/>`
    + points.map(([t,v],i) => dot([x(t), y(v)], 4.3) + label(x(t) + (i === 0 ? 19 : -10), y(v) - 10, v, 15)).join("");
  return canvas(drawing, "Water depth over time. " + points.map(([t,v]) => `${t} min: ${v} cm`).join(". ") + ".", { height: 289 });
}

const builders = { sequences, functions, "straight-line-graphs": straightLines, "rate-graphs": filling };
const pack = contentPackage(key, previousVersion);
assert.equal(pack.version, previousVersion);
mkdirSync(assetRoot, { recursive: true });
const counts = {}, prompts = {}, assets = [];
for (const question of pack.questions) {
  if (oldFigures[question.id]) continue;
  assert(!/<(?:img|svg)\b/.test(question.prompt_html), question.id);
  // The line through this given point coincides with the x-axis.
  const statement = question.id === "lower-0862-s7-straight-line-graphs-P02-0"
    ? question.prompt_html.replace("parallel to the x-axis", "horizontal") : question.prompt_html;
  const stemEnd = statement.indexOf("</p>") + 4;
  assert(stemEnd > 4, question.id);
  const stem = statement.slice(3, stemEnd - 4);
  const context = question.lesson === "straight-line-graphs"
    ? statement.replace(/<[^>]*>/g, " ") : stem;
  const { svg, caption, height } = builders[question.lesson](context, statement);
  const data = Buffer.from(svg);
  validatePackageSvg(data, width, height);
  const sha256 = createHash("sha256").update(data).digest("hex");
  const file_id = "pkg_graph_" + sha256, path = assetRoot + "/" + sha256 + ".svg";
  writeFileSync(path, data);
  assets.push({ question_uid: question.id, role: "STATEMENT", file_id, path, sha256,
    size: data.length, width, height, mime: "image/svg+xml", caption });
  const diagram = `<figure><img src="/api/files/${file_id}" alt="${escape(caption)}" width="${width}" height="${height}"></figure>`;
  prompts[question.id] = statement.slice(0, stemEnd) + diagram + statement.slice(stemEnd);
  counts[question.lesson] = (counts[question.lesson] ?? 0) + 1;
}
assert.deepEqual(counts, { sequences: 48, functions: 44, "straight-line-graphs": 44, "rate-graphs": 12 });
writeFileSync(root + "/stage7-graph-editions.json", JSON.stringify([{ key, previousVersion, version, prompts, assets }], null, 2) + "\n");
console.log(JSON.stringify(counts));
