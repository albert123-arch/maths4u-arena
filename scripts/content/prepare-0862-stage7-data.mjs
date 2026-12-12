// Run from the project root with node --import tsx.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { contentPackage } from "../../src/lib/content-package-content.ts";
import { validatePackageSvg } from "../../src/lib/content-package-svg.ts";
import { blue, width, escape, fixed, pair, line, label, canvas } from "./0862-geometry-svg.mjs";

const root = "content/original/0862";
const assetRoot = root + "/data-svg";
const oldFigures = JSON.parse(readFileSync(root + "/practice-diagrams.json", "utf8"));
const key = "0862-s7-statistics", previousVersion = "1.1.0", version = "1.1.1";
const grid = { color: "#c7d8e5", weight: 1 };
const circle = (x, y, r, fill) =>
  `<circle cx="${fixed(x)}" cy="${fixed(y)}" r="${r}" fill="${fill}" stroke="${blue}" stroke-width="2"/>`;

function tableRows(html) {
  const table = html.match(/<tbody>(.*?)<\/tbody>/)?.[1];
  assert(table);
  return [...table.matchAll(/<tr>(.*?)<\/tr>/g)].map(row =>
    [...row[1].matchAll(/<td>(.*?)<\/td>/g)].map(cell => cell[1]));
}

function sets(stem) {
  const data = /holds (\d+) shapes\. Of these, (\d+) are blue and (\d+) are triangles\. Exactly (\d+) of the shapes are blue triangles/.exec(stem);
  if (!data) return undefined;
  const [, total, blueCount, triangleCount, both] = data.map(Number);
  assert(both <= Math.min(blueCount, triangleCount) && blueCount + triangleCount - both <= total, stem);
  const drawing = '<rect x="31" y="50" width="378" height="214" rx="6" fill="#fff" stroke="#496278" stroke-width="2"/>'
    + '<circle cx="166" cy="151" r="76" fill="#93cbf1" fill-opacity=".43" stroke="#225778" stroke-width="3"/>'
    + '<circle cx="274" cy="151" r="76" fill="#f9d891" fill-opacity=".43" stroke="#895e11" stroke-width="3" stroke-dasharray="7 4"/>'
    + label(220, 35, "Box: " + total + " shapes", 21)
    + label(132, 69, blueCount + " blue in total", 17) + label(302, 69, triangleCount + " triangles in total", 17)
    + label(220, 159, both, 24)
    + label(220, 251, "Overlap = blue triangles", 15);
  return canvas(drawing, `The box contains ${total} shapes. The blue set has ${blueCount}, the triangle set has ${triangleCount}, and the overlap has ${both}.`, { height: 281 });
}

function niceStep(span, ticks = 6) {
  const ideal = span / ticks;
  const power = 10 ** Math.floor(Math.log10(Math.max(1, ideal)));
  return Math.max(1, ([1, 2, 5, 10].find(n => n * power >= ideal) ?? 10) * power);
}

function frequencyPlot(groups, { continuous, xLabel, yLabel }) {
  const max = Math.max(...groups.map(group => group.count));
  const step = niceStep(max, 5);
  const ceiling = Math.ceil(max / step) * step;
  const left = 75, right = 413, top = 49, base = 211;
  const y = value => base - (base - top) * value / ceiling;
  const bin = (right - left) / groups.length;
  let drawing = label(122, 19, yLabel, 16) + label((left + right) / 2, 262, xLabel, 18);
  for (let tick = 0; tick <= ceiling; tick += step) {
    drawing += line([left, y(tick)], [right, y(tick)], grid) + label(left - 18, y(tick) + 5, tick, 15);
  }
  for (const [index, group] of groups.entries()) {
    const x = left + index * bin, gap = continuous ? 0 : bin * .18;
    const height = base - y(group.count);
    drawing += `<rect x="${fixed(x + gap)}" y="${fixed(y(group.count))}" width="${fixed(bin - 2 * gap)}" height="${fixed(height)}" fill="#b6dcef" stroke="${blue}" stroke-width="2"/>`
      + label(x + bin / 2, y(group.count) - 8, group.count, 16)
      + label(continuous ? x : x + bin / 2, 235, group.start, 17);
  }
  if (continuous) drawing += label(right, 235, groups.at(-1).end, 17);
  drawing += line([left, top], [left, base]) + line([left, base], [right, base]);
  return drawing;
}

function groupedTimes(html) {
  const groups = tableRows(html).map(([range, count]) => {
    const [start, end] = [...range.matchAll(/\d+/g)].map(match => Number(match[0]));
    assert(Number.isSafeInteger(start) && end > start, range);
    return { start, end, count: Number(count) };
  });
  assert(groups.every((group, index) => Number.isSafeInteger(group.count) && group.count > 0
    && group.end - group.start === groups[0].end - groups[0].start
    && (index === 0 || group.start === groups[index - 1].end)));
  return canvas(frequencyPlot(groups, { continuous: true, xLabel: "Time (seconds)", yLabel: "Number of trials" }),
    "Grouped times. " + groups.map(({ start, end, count }) => `${start} to below ${end} seconds: ${count} trials`).join(". ") + ".");
}

function pictograph(stem, html) {
  const keyValue = Number(/represents (\d+) badges/.exec(stem)?.[1]);
  assert(Number.isSafeInteger(keyValue) && keyValue > 0, stem);
  const groups = tableRows(html);
  const badge = (x, y, fill) => `<path d="M${x} ${y - 6} l6 6 -6 6 -6 -6 Z" fill="${fill}" stroke="${blue}" stroke-width="1.45"/>`;
  const fills = { Green: "#94d6aa", Silver: "#dce5eb", Violet: "#c6afea", Gold: "#f3ce7e", Blue: "#9ccced" };
  let y = 72;
  let drawing = badge(54, 32, "#fff") + label(211, 37, "One icon represents " + keyValue + " badges", 17);
  for (const [category, rawCount] of groups) {
    const count = Number(rawCount), columns = 17;
    assert(Number.isSafeInteger(count) && count > 0 && count <= 68, rawCount);
    drawing += label(70, y + 6, category, 17);
    for (let i = 0; i < count; i++) drawing += badge(137 + (i % columns) * 16, y + Math.floor(i / columns) * 19, fills[category] ?? "#c9e4f6");
    y += 38 + (Math.ceil(count / columns) - 1) * 19;
  }
  return canvas(drawing, `One badge icon represents ${keyValue} badges. `
    + groups.map(([category, count]) => `${category}: ${count} whole icons`).join(". ") + ".", { height: y - 7 });
}

function waterLine(html) {
  const values = tableRows(html).map(([time, value]) => [time, Number(value)]);
  const levels = values.map(([, value]) => value);
  assert(levels.some(value => value < 0));
  const step = niceStep(Math.max(...levels) - Math.min(...levels), 7);
  const low = Math.floor(Math.min(...levels) / step) * step;
  const high = Math.ceil(Math.max(...levels) / step) * step;
  const left = 69, right = 397, top = 56, base = 220;
  const x = i => left + (right - left) * i / (values.length - 1);
  const y = value => base - (base - top) * (value - low) / (high - low);
  const points = levels.map((level, index) => [x(index), y(level)]);
  let drawing = label(151, 24, "Level relative to a mark (cm)", 17)
    + label((left + right) / 2, 267, "Time", 18);
  for (let tick = low; tick <= high; tick += step) {
    drawing += line([left, y(tick)], [right, y(tick)], tick === 0 ? { weight: 2, dash: true } : grid)
      + label(left - 19, y(tick) + 5, tick, 14);
  }
  drawing += line([left, top], [left, base]) + line([left, base], [right, base])
    + `<polyline points="${points.map(pair).join(" ")}" fill="none" stroke="${blue}" stroke-width="2.7"/>`;
  for (const [index, [time, level]] of values.entries()) {
    const inset = index === 0 ? 14 : index === values.length - 1 ? -12 : 0;
    drawing += circle(x(index), y(level), 4, "#fff")
      + label(x(index) + inset, y(level) - 12, level, 15) + label(x(index), 243, time, 16);
  }
  return {
    ...canvas(drawing, "Water level in centimetres relative to a reference mark. Negative readings are below the mark. "
      + values.map(([time, level]) => `${time}: ${level} cm`).join(". ") + "."),
    note: "The readings are relative to a reference mark. A negative reading means the water was below that mark.",
  };
}

function dotPlot(values, axis) {
  assert(values.length === 5 && values.every(Number.isSafeInteger));
  const max = Math.max(...values), min = Math.min(...values);
  const step = niceStep(max - min, 8);
  const low = Math.floor(min / step) * step, high = Math.ceil(max / step) * step;
  assert(high > low);
  const axisY = 134, x = value => 48 + (value - low) * 345 / (high - low);
  let drawing = line([48, axisY], [393, axisY]) + label(220, 178, axis, 18);
  for (let tick = low; tick <= high; tick += step) {
    drawing += line([x(tick), axisY], [x(tick), axisY + 7]) + label(x(tick), 158, tick, 15);
  }
  const stacks = new Map();
  for (const value of values) {
    const count = (stacks.get(value) ?? 0) + 1;
    stacks.set(value, count);
    drawing += circle(x(value), axisY - 13 - (count - 1) * 16, 5.2, "#8fc5e9");
  }
  const lanes = [-Infinity, -Infinity];
  for (const [value, count] of [...stacks].sort((a, b) => a[0] - b[0])) {
    const px = x(value);
    const lane = px - lanes[0] >= 23 ? 0 : 1;
    assert(px - lanes[lane] >= 23, values.join(", "));
    lanes[lane] = px;
    const labelY = Math.min(axisY - 26 - (count - 1) * 16, lane === 0 ? 101 : 68);
    drawing += label(px, labelY, value, 14);
  }
  return canvas(drawing, "One dot for each value. " + axis + ": " + values.join(", ") + ".", { height: 199 });
}

function averages(stem, html) {
  if (stem.startsWith("A club records")) {
    const groups = tableRows(html).map(([value, count]) => ({ start: Number(value), count: Number(count) }));
    assert(groups.every((group, index) => group.count > 0 && (!index || group.start === groups[index - 1].start + 1)));
    return canvas(frequencyPlot(groups, { continuous: false, xLabel: "Completed rounds per player", yLabel: "Players" }),
      "Players by number of completed rounds. " + groups.map(({ start, count }) => `${start} rounds: ${count} players`).join(". ") + ".");
  }
  const readings = /(?:Five sensor readings are|five reading sessions were) ([\d, ]+)\./.exec(stem);
  assert(readings, stem);
  return dotPlot(readings[1].split(",").map(Number), stem.startsWith("Five sensor") ? "Sensor reading" : "Visitors per session before the correction");
}

function figure(question, stem) {
  switch (question.lesson) {
    case "sorting-tables": return sets(stem);
    case "bars-pies": return groupedTimes(question.prompt_html);
    case "interpreting-graphs": return stem.startsWith("A display counts") ? pictograph(stem, question.prompt_html) : waterLine(question.prompt_html);
    case "averages-range": return averages(stem, question.prompt_html);
  }
}

const selected = new Set(["sorting-tables", "bars-pies", "interpreting-graphs", "averages-range"]);
const pack = contentPackage(key, previousVersion);
assert.equal(pack.version, previousVersion);
mkdirSync(assetRoot, { recursive: true });
const counts = {}, prompts = {}, assets = [];
for (const question of pack.questions) {
  if (!selected.has(question.lesson) || oldFigures[question.id] || /<(?:img|svg)\b/.test(question.prompt_html)) continue;
  const stemEnd = question.prompt_html.indexOf("</p>") + 4;
  assert(stemEnd > 4, question.id);
  const stem = question.prompt_html.slice(3, stemEnd - 4);
  const chart = figure(question, stem);
  if (!chart) continue;
  const { svg, caption, height, note } = chart;
  const data = Buffer.from(svg);
  validatePackageSvg(data, width, height);
  const sha256 = createHash("sha256").update(data).digest("hex");
  const file_id = "pkg_data_" + sha256, path = assetRoot + "/" + sha256 + ".svg";
  writeFileSync(path, data);
  assets.push({ question_uid: question.id, role: "STATEMENT", file_id, path, sha256,
    size: data.length, width, height, mime: "image/svg+xml", caption });
  const diagram = `<figure><img src="/api/files/${file_id}" alt="${escape(caption)}" width="${width}" height="${height}">${note ? `<figcaption>${escape(note)}</figcaption>` : ""}</figure>`;
  prompts[question.id] = question.prompt_html.slice(0, stemEnd) + diagram + question.prompt_html.slice(stemEnd);
  counts[question.lesson] = (counts[question.lesson] ?? 0) + 1;
}
assert.deepEqual(counts, { "sorting-tables": 12, "bars-pies": 12, "interpreting-graphs": 13, "averages-range": 48 });
writeFileSync(root + "/stage7-data-editions.json", JSON.stringify([{ key, previousVersion, version, prompts, assets }], null, 2) + "\n");
console.log(JSON.stringify(counts));
