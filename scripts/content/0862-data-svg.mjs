import assert from "node:assert/strict";
import { blue, escape, fixed, label, line, width } from "./0862-geometry-svg.mjs";

const grid = { color: "#c7d8e5", weight: 1 };
function tableRows(html) {
  const table = html.match(/<tbody>(.*?)<\/tbody>/)?.[1];
  assert(table);
  return [...table.matchAll(/<tr>(.*?)<\/tr>/g)].map(row =>
    [...row[1].matchAll(/<t[dh]\b[^>]*>(.*?)<\/t[dh]>/g)].map(cell => cell[1]));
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

function stemFrom(html) {
  const head = html.match(/^<p>(.*?)(?:<table|<div|<\/p>)/)?.[1];
  assert(head, html.slice(0, 100));
  return head;
}

function insertStatementFigure(html, src, caption, height) {
  const table = html.indexOf("<table"), endParagraph = html.indexOf("</p>");
  let at = endParagraph + 4;
  if (table >= 0 && table < endParagraph) {
    at = html.indexOf("</table>") + 8;
    if (html.startsWith("</p>", at)) at += 4;
  }
  return html.slice(0, at) + `<figure><img src="${src}" alt="${escape(caption)}" width="${width}" height="${height}"></figure>` + html.slice(at);
}

export { tableRows, niceStep, frequencyPlot, stemFrom, insertStatementFigure };
