// Run from the project root with node --import tsx.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { contentPackage } from "../../src/lib/content-package-content.ts";

const root = "content/original/0862";
const assetRoot = root + "/geometry-svg";
const key = "0862-s7-shape-measure";
const previousVersion = "1.1.1";
const version = "1.1.2";
const width = 440;
const height = 292;
const ink = "#18354f";
const edge = "#265b83";
const front = "#dbeefa";
const top = "#edf6fc";
const side = "#accfe6";
const escape = text => String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const point = pair => pair.map(n => Number(n.toFixed(2))).join(",");
const line = ([x1, y1], [x2, y2], options = "") =>
  `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="${edge}" stroke-width="2.5" ${options}/>`;
const polygon = (vertices, fill = front) =>
  `<polygon points="${vertices.map(point).join(" ")}" fill="${fill}" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>`;
const label = (x, y, value, size = 21) =>
  `<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" text-anchor="middle" fill="${ink}" font-size="${size}" font-weight="600">${escape(value)}</text>`;
const rightAngle = (x, y) => `<path d="M ${x} ${y - 12} h 12 v 12" fill="none" stroke="${edge}" stroke-width="2"/>`;
const dashed = 'stroke-dasharray="6 5"';

function canvas(drawing, alt, schematic = false) {
  const caption = schematic ? alt + " Sketch, not to scale." : alt;
  const note = schematic ? label(220, 274, "Sketch, not to scale", 14) : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="description"><title id="description">${escape(caption)}</title><rect width="${width}" height="${height}" fill="#f8fbfe"/><g font-family="system-ui,sans-serif">${drawing}${note}</g></svg>\n`;
  return { svg, caption };
}

function shapes(stem) {
  const congruence = /AB is (\d+ cm) and BC is (\d+ cm)/.exec(stem);
  if (congruence) {
    const triangle = [[39, 169], [184, 169], [157, 81]];
    const rotated = triangle.map(([x, y]) => [427 - y, x + 30]);
    return canvas(polygon(triangle) + polygon(rotated)
      + label(29, 176, "A") + label(194, 182, "B") + label(153, 66, "C")
      + label(247, 65, "P") + label(249, 234, "Q") + label(365, 194, "R")
      + label(111, 195, congruence[1]) + label(198, 120, congruence[2], 18),
    `Congruent triangles ABC and PQR. AB is ${congruence[1]} and BC is ${congruence[2]}.`, true);
  }
  const seal = /edge to edge is (\d+ mm)/.exec(stem);
  if (seal) {
    return canvas('<circle cx="220" cy="138" r="94" fill="' + front + '" stroke="' + edge + '" stroke-width="3"/>'
      + line([126, 138], [314, 138]) + '<circle cx="220" cy="138" r="4" fill="' + ink + '"/>'
      + label(220, 119, seal[1]), `Circle with a line through the marked centre, ${seal[1]} from edge to edge.`);
  }
  assert.match(stem, /rectangular patio/);
  const patio = /(\d+ m) along edge AB and (\d+ m) along edge BC/.exec(stem);
  return canvas(polygon([[91, 68], [349, 68], [349, 208], [91, 208]])
    + label(75, 61, "A") + label(365, 61, "B") + label(365, 229, "C") + label(75, 229, "D")
    + (patio ? label(220, 55, patio[1]) + label(389, 144, patio[2]) : ""),
  "Rectangular patio with the corners A, B, C and D in order."
    + (patio ? ` AB is ${patio[1]} and BC is ${patio[2]}.` : ""), Boolean(patio));
}

function area(stem) {
  // The conversion exercises give areas directly and need no geometric dimensions.
  if (/^(A plot of land|A map shows \d+ plots)/.test(stem)) return undefined;
  const garden = /garden is (\d+ m) long and (\d+ m) wide.*takes up (\d+ m²).*pond is (\d+ m) long/.exec(stem);
  if (garden) {
    return canvas(polygon([[80, 45], [360, 45], [360, 232], [80, 232]], "#e1efdf")
      + polygon([[121, 199], [311, 199], [222, 74]]) + label(220, 34, garden[1])
      + label(395, 144, garden[2]) + label(216, 220, garden[4], 18) + label(220, 169, garden[3], 18),
    `Rectangular garden ${garden[1]} by ${garden[2]}. Inside, the triangular pond has area ${garden[3]} and base ${garden[4]}.`, true);
  }
  const dimensions = /base (\d+ cm) and perpendicular height (\d+ cm)/.exec(stem);
  assert(dimensions, stem);
  const [, base, altitude] = dimensions;
  const rectangle = /rectangle that is (\d+ cm) wide and (\d+ cm) high/.exec(stem);
  const baseY = rectangle ? 148 : 202;
  const drawing = polygon([[70, baseY], [365, baseY], [190, 49]])
    + line([190, 49], [190, baseY], dashed) + rightAngle(190, baseY)
    + label(230, (49 + baseY) / 2 + 6, altitude, 18);
  if (!rectangle) {
    return canvas(drawing + label(220, 229, base),
      `Triangle with base ${base} and perpendicular height ${altitude}.`, true);
  }
  assert.equal(base, rectangle[1], stem);
  return canvas(polygon([[70, baseY], [365, baseY], [365, 218], [70, 218]], top)
    + drawing + label(220, 242, base) + label(399, 190, rectangle[2], 18),
  `A triangle with perpendicular height ${altitude} shares its ${base} base with the top edge of a rectangle. The rectangle is ${rectangle[2]} high.`, true);
}

const from = ([x, y], radius, degrees) => {
  const radians = degrees * Math.PI / 180;
  return [x + radius * Math.cos(radians), y - radius * Math.sin(radians)];
};

function arc(origin, radius, start, sweep, value, labelRadius = radius + 29) {
  const [x, y] = from(origin, labelRadius, start + sweep / 2);
  return `<path d="M ${point(from(origin, radius, start))} A ${radius},${radius} 0 ${Number(sweep > 180)} 0 ${point(from(origin, radius, start + sweep))}" fill="none" stroke="${edge}" stroke-width="2"/>`
    + label(x, y + 7, value);
}

function angles(stem) {
  const given = [...stem.matchAll(/(\d+)°/g)].map(match => Number(match[1]));
  if (/four sectors/.test(stem)) {
    assert.equal(given.length, 3, stem);
    const origin = [220, 145];
    const sizes = [...given, 360 - given.reduce((sum, angle) => sum + angle, 0)];
    let direction = 0;
    let drawing = "";
    for (const [index, sweep] of sizes.entries()) {
      drawing += line(origin, from(origin, 114, direction))
        + arc(origin, 39, direction, sweep, index === 3 ? "x" : sweep + "°");
      direction += sweep;
    }
    return canvas(drawing, `Four sectors around a point: ${given.join("°, ")}° and x.`);
  }
  if (/quadrilateral/.test(stem)) {
    assert.equal(given.length, 3, stem);
    const a = [80, 226], b = [357, 226], c = [334, 55], d = [104, 55];
    return canvas(polygon([a, b, c, d], top)
      + arc(a, 29, 0, 82, given[0] + "°", 60)
      + arc(b, 29, 98, 82, given[1] + "°", 60)
      + arc(c, 29, 180, 98, given[2] + "°", 60)
      + arc(d, 29, 278, 82, "x", 60),
    `Quadrilateral with interior angles ${given.join("°, ")}° and x.`, true);
  }
  assert.equal(given.length, 1, stem);
  const [angle] = given;
  if (/parallel horizontal lines/.test(stem)) {
    // Keep both crossings in the frame even for a shallow transversal.
    const upper = [278, 94], lower = [162, 204];
    const sweep = Math.atan2(110, 116) * 180 / Math.PI;
    const parallel = y => line([37, y], [404, y]) + line([81, y - 6], [90, y]) + line([90, y], [81, y + 6]);
    return canvas(parallel(94) + parallel(204) + line(from(lower, 57, 180 + sweep), from(upper, 72, sweep))
      + arc(upper, 32, 0, sweep, angle + "°", 68) + arc(lower, 32, 0, sweep, "x", 68),
    `Two parallel lines cut by a transversal. The angle above the horizontal line to the right of the transversal is ${angle}° at the upper crossing and x at the lower crossing.`, true);
  }
  assert.match(stem, /right angle/);
  const origin = [118, 221];
  return canvas(line(origin, [358, 221]) + line(origin, [118, 35]) + line(origin, from(origin, 177, angle))
    + rightAngle(...origin) + arc(origin, 73, 0, angle, angle + "°", 108)
    + arc(origin, 73, angle, 90 - angle, "x", 121),
  `A right angle is divided into ${angle}° and x.`);
}

function block({ x, y, w, h, dx, dy }) {
  const a = [x, y], b = [x + w, y], c = [x + w, y - h], d = [x, y - h];
  const back = ([px, py]) => [px + dx, py - dy];
  return polygon([b, back(b), back(c), c], side)
    + polygon([d, c, back(c), back(d)], top)
    + polygon([a, b, c, d]);
}

function box(dimensions, adjacent, trimSharedFace = false) {
  const [, w, d, h] = dimensions;
  if (adjacent) {
    const [, otherW, otherD, otherH] = adjacent;
    assert.equal(otherD, d);
    const lower = block({ x: 218, y: 217, w: 94, h: 66, dx: 58, dy: 45 });
    const higher = trimSharedFace
      ? polygon([[218, 151], [276, 106], [276, 58], [218, 103]], side)
        + polygon([[66, 103], [218, 103], [276, 58], [124, 58]], top)
        + polygon([[66, 217], [218, 217], [218, 103], [66, 103]])
      : block({ x: 66, y: 217, w: 152, h: 114, dx: 58, dy: 45 });
    return canvas(lower + higher
      + label(142, 243, w) + label(265, 243, otherW) + label(36, 164, h, 17)
      + label(353, 146, otherH, 17) + label(377, 210, d, 17),
    `Two adjoining blocks on the same base level. From left to right the widths are ${w} and ${otherW} and the heights are ${h} and ${otherH}. Both have depth ${d}.`, true);
  }
  return canvas(block({ x: 89, y: 216, w: 184, h: 110, dx: 69, dy: 57 })
    + label(181, 245, w) + label(343, 205, d) + label(51, 169, h),
  `Box with front width ${w}, depth ${d} and height ${h}.`, true);
}

function prism(sides) {
  assert(sides >= 3 && sides <= 8);
  const face = Array.from({ length: sides }, (_, i) => from([180, 151], 87, 90 - 360 * i / sides));
  const back = face.map(([x, y]) => [x + 86, y - 34]);
  const allFaces = face.map((a, i) => {
    const next = (i + 1) % sides;
    const b = face[next];
    const facing = (b[0] - a[0]) * -34 - (b[1] - a[1]) * 86;
    return facing < 0 ? polygon([a, b, back[next], back[i]], i % 2 ? side : top) : "";
  });
  return canvas(allFaces.join("") + polygon(face), `One prism with a ${sides}-sided polygon at each end.`);
}

const cuboidDimensions = /(\d+ (?:mm|cm|m)) by (\d+ (?:mm|cm|m)) by (\d+ (?:mm|cm|m))/g;

function solids(stem) {
  const solid = /a (\d+)-sided polygon at each end/.exec(stem);
  if (solid) return prism(Number(solid[1]));
  const dimensions = [...stem.matchAll(cuboidDimensions)];
  if (dimensions.length) return box(...dimensions);
  if (/two parallel circular ends/.test(stem)) {
    return canvas(`<path d="M 121 78 L 121 203 A 99 32 0 0 0 319 203 L 319 78" fill="${front}" stroke="${edge}" stroke-width="3"/><ellipse cx="220" cy="78" rx="99" ry="32" fill="${top}" stroke="${edge}" stroke-width="3"/>`,
      "Solid with two parallel circular ends and a curved surface.");
  }
  if (/one circular base/.test(stem)) {
    return canvas(`<path d="M 220 42 L 117 196 A 103 28 0 0 0 323 196 Z" fill="${front}" stroke="${edge}" stroke-width="3"/><path d="M 117 196 A 103 28 0 0 1 323 196" fill="none" stroke="${edge}" stroke-width="2" ${dashed}/>`,
      "Solid with one circular base, a curved surface and one vertex.");
  }
  if (/six rectangular faces/.test(stem)) {
    return canvas(block({ x: 100, y: 219, w: 167, h: 110, dx: 72, dy: 58 }),
      "Solid with six rectangular faces and eight vertices.");
  }
  assert.match(stem, /four triangular faces/);
  const apex = [215, 42], left = [102, 209], right = [324, 206], frontVertex = [216, 247];
  return canvas(polygon([apex, left, frontVertex]) + polygon([apex, right, frontVertex], side)
    + line(left, right, dashed), "Solid with four triangular faces and four vertices.");
}

function views(stem) {
  const dimensions = /(\d+ cm) wide across the front, (\d+ cm) deep and (\d+ cm) high/.exec(stem)
    ?? [...stem.matchAll(cuboidDimensions)][0];
  assert(dimensions, stem);
  return box(dimensions);
}

const builders = {
  "shapes-lines": shapes,
  area,
  "solids-volume": solids,
  "views-surface": views,
  "angle-reasoning": angles,
};

const pack = contentPackage(key, previousVersion);
assert.equal(pack.version, previousVersion);
mkdirSync(assetRoot, { recursive: true });
const prompts = {};
const assets = [];
const corrected = { key, previousVersion: version, version: "1.1.3", prompts: {}, assets: [] };
const counts = {};
function addFigure(question, figure, prompts, assets) {
  const { svg, caption } = figure;
  const sha256 = createHash("sha256").update(svg).digest("hex");
  const path = assetRoot + "/" + sha256 + ".svg";
  const file_id = "pkg_geom_" + sha256;
  writeFileSync(path, svg);
  assets.push({ question_uid: question.id, role: "STATEMENT", file_id, path, sha256,
    size: Buffer.byteLength(svg), width, height, mime: "image/svg+xml", caption });
  const diagram = `<figure><img src="/api/files/${file_id}" alt="${escape(caption)}" width="${width}" height="${height}"><figcaption>${escape(caption)}</figcaption></figure>`;
  const index = question.prompt_html.indexOf("<ol");
  prompts[question.id] = index < 0 ? question.prompt_html + diagram
    : question.prompt_html.slice(0, index) + diagram + question.prompt_html.slice(index);
}
for (const question of pack.questions) {
  const build = builders[question.lesson];
  if (!build) continue;
  assert(!/<(?:img|svg)\b/.test(question.prompt_html), question.id);
  const stem = /^<p>(.*?)<\/p>/.exec(question.prompt_html)?.[1];
  assert(stem, question.id);
  const figure = build(stem);
  if (!figure) continue;
  addFigure(question, figure, prompts, assets);
  if (question.lesson === "solids-volume" && stem.includes("A second block")) {
    const [first, second] = stem.matchAll(cuboidDimensions);
    assert(first && second, question.id);
    addFigure(question, box(first, second, true), corrected.prompts, corrected.assets);
  }
  counts[question.lesson] = (counts[question.lesson] ?? 0) + 1;
}
assert.deepEqual(counts, { "shapes-lines": 44, area: 32, "solids-volume": 44, "views-surface": 44, "angle-reasoning": 44 });
assert.equal(corrected.assets.length, 10);
writeFileSync(root + "/stage7-geometry-editions.json", JSON.stringify([{ key, previousVersion, version, prompts, assets }, corrected], null, 2) + "\n");
console.log(JSON.stringify(counts));
