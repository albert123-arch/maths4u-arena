// Run from the project root with node --import tsx.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { contentPackage } from "../../src/lib/content-package-content.ts";
import { validatePackageSvg } from "../../src/lib/content-package-svg.ts";

const root = "content/original/0862";
const assetRoot = root + "/geometry-svg";
const blue = "#225778", ink = "#173650", light = "#e4f2fb", shade = "#b6d7ed";
const width = 440;
const escape = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const fixed = n => Number(n.toFixed(2));
const pair = p => p.map(fixed).join(",");
const plus = ([x, y], [dx, dy]) => [x + dx, y + dy];
const line = ([x1, y1], [x2, y2], { color = blue, weight = 2.5, dash = false } = {}) =>
  `<line x1="${fixed(x1)}" y1="${fixed(y1)}" x2="${fixed(x2)}" y2="${fixed(y2)}" stroke="${color}" stroke-width="${weight}"${dash ? ' stroke-dasharray="6 4"' : ""}/>`;
const polygon = (points, fill = light) =>
  `<polygon points="${points.map(pair).join(" ")}" fill="${fill}" stroke="${blue}" stroke-width="2.5" stroke-linejoin="round"/>`;
const label = (x, y, value, size = 21) =>
  `<text x="${fixed(x)}" y="${fixed(y)}" text-anchor="middle" fill="${ink}" font-size="${size}" font-weight="600">${escape(value)}</text>`;
const dot = ([x, y], r = 4) => `<circle cx="${fixed(x)}" cy="${fixed(y)}" r="${r}" fill="${ink}"/>`;
const rad = angle => angle * Math.PI / 180;
const ray = (origin, radius, angle) => plus(origin, [radius * Math.cos(rad(angle)), -radius * Math.sin(rad(angle))]);

function squareMark([x, y], dx = 1, dy = -1) {
  return line([x + 10 * dx, y], [x + 10 * dx, y + 10 * dy], { weight: 1.8 })
    + line([x + 10 * dx, y + 10 * dy], [x, y + 10 * dy], { weight: 1.8 });
}

function arc(origin, radius, from, to, text, textRadius = radius + 25) {
  const [x, y] = ray(origin, textRadius, (from + to) / 2);
  return `<path d="M ${pair(ray(origin, radius, from))} A ${radius},${radius} 0 ${Number(Math.abs(to - from) > 180)} ${Number(to < from)} ${pair(ray(origin, radius, to))}" fill="none" stroke="${blue}" stroke-width="2"/>`
    + (text ? label(x, y + 6, text, 19) : "");
}

function canvas(drawing, description, { height = 276, schematic = false } = {}) {
  const caption = description + (schematic ? " Sketch, not to scale." : "");
  const note = schematic ? label(width / 2, height - 12, "Sketch, not to scale", 14) : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="description"><title id="description">${escape(caption)}</title><rect width="${width}" height="${height}" fill="#f8fbfe"/><g font-family="system-ui,sans-serif">${drawing}${note}</g></svg>\n`;
  return { svg, caption, height };
}

const regular = (n, centre, radius) => Array.from({ length: n }, (_, index) => ray(centre, radius, 90 - 360 * index / n));
const arrow = (x, y) => line([x - 7, y - 5], [x + 1, y]) + line([x + 1, y], [x - 7, y + 5]);
const tick = ([x, y], [u, v]) => {
  const length = Math.hypot(u - x, v - y);
  const middle = [(x + u) / 2, (y + v) / 2];
  const offset = [(v - y) * 5 / length, (x - u) * 5 / length];
  return line(plus(middle, offset), plus(middle, offset.map(n => -n)));
};

function quadrilaterals(stem) {
  const sign = /regular (\d+)-sided sign/.exec(stem);
  if (sign) {
    const centre = [220, 135];
    return canvas(polygon(regular(Number(sign[1]), centre, 105)) + dot(centre),
      `A regular ${sign[1]}-sided sign with its centre marked.`);
  }
  const pond = /radius \\\((.*?)\\\) m/.exec(stem);
  if (pond) {
    const fractional = /^\\frac\{(\d+)\}\{2\}$/.exec(pond[1]);
    const radius = fractional ? fractional[1] + " over 2" : pond[1];
    assert(fractional || /^\d+$/.test(radius), stem);
    const measure = fractional
      ? label(265, 88, fractional[1], 17) + line([252, 93], [278, 93], { weight: 1.5 })
        + label(265, 110, "2", 17) + label(292, 100, "m", 18)
      : label(270, 119, radius + " m", 19);
    return canvas(`<circle cx="220" cy="132" r="101" fill="${light}" stroke="${blue}" stroke-width="2.5"/>`
      + line([220, 132], [321, 132]) + dot([220, 132]) + measure,
    `Circular pond cover. The marked radius is ${radius} metres.`);
  }
  const equal = /Each side measures (\d+ cm)\. One interior angle is (\d+)°/.exec(stem);
  if (equal) {
    const a = [100, 208], b = [248, 208], d = ray(a, 148, Number(equal[2])), c = plus(d, [148, 0]);
    const points = [a, b, c, d];
    return canvas(polygon(points) + points.map((p, i) => tick(p, points[(i + 1) % 4])).join("")
      + arc(a, 31, 0, Number(equal[2]), equal[2] + "°", 64) + label(174, 238, equal[1]),
    `A quadrilateral with four equal sides of ${equal[1]} and one interior angle of ${equal[2]}°.`);
  }
  const parallel = /exactly one pair of parallel sides, measuring (\d+ cm) and (\d+ cm)/.exec(stem);
  if (parallel) {
    const lengths = parallel.slice(1).sort((a, b) => parseInt(a) - parseInt(b));
    return canvas(polygon([[148, 59], [308, 59], [353, 206], [84, 206]])
      + arrow(223, 59) + arrow(223, 206) + label(223, 44, lengths[0]) + label(223, 235, lengths[1]),
    `A quadrilateral with exactly one pair of parallel sides measuring ${lengths[0]} and ${lengths[1]}.`, { schematic: true });
  }
  assert.match(stem, /All four angles are right angles/);
  const dims = [...stem.matchAll(/\d+ cm/g)].map(match => match[0]);
  assert(dims.length === 1 || dims.length === 2, stem);
  const a = [92, 211], b = [dims.length === 1 ? 251 : 344, 211], c = [b[0], 52], d = [92, 52];
  return canvas(polygon([a, b, c, d]) + squareMark(a) + squareMark(b, -1)
    + squareMark(c, -1, 1) + squareMark(d, 1, 1) + label((a[0] + b[0]) / 2, 236, dims[0])
    + label(b[0] + 40, 138, dims[1] ?? dims[0]),
  `A quadrilateral with four right angles. ${dims.length === 1 ? "All four sides measure " + dims[0] : "Two sides measure " + dims[0] + " and two measure " + dims[1]}.`,
  { schematic: dims.length === 2 });
}

function areas(stem) {
  if (stem.startsWith("An outdoor route")) return undefined;
  const panel = /base is (\d+ cm) long and its sloping side is (\d+ cm) long\. Its perpendicular height is (\d+ cm)/.exec(stem);
  if (panel) {
    const [, base, sloping, height] = panel;
    return canvas(polygon([[73, 205], [316, 205], [371, 55], [128, 55]])
      + line([128, 55], [128, 205], { dash: true }) + squareMark([128, 205])
      + label(200, 235, base) + label(59, 126, sloping, 18) + label(166, 131, height, 18),
    `Parallelogram with base ${base}, sloping side ${sloping} and perpendicular height ${height}.`, { schematic: true });
  }
  const trapezium = /parallel sides (\d+ (?:cm|m)) and (\d+ (?:cm|m)).*?(?:and height |They are )(\d+ (?:cm|m))/.exec(stem);
  assert(trapezium, stem);
  const [, a, b, height] = trapezium;
  const [shorter, longer] = [a, b].sort((x, y) => parseInt(x) - parseInt(y));
  return canvas(polygon([[65, 205], [368, 205], [320, 56], [141, 56]])
    + line([141, 56], [141, 205], { dash: true }) + squareMark([141, 205])
    + label(232, 41, shorter) + label(220, 234, longer) + label(182, 131, height, 18),
  `Trapezium with parallel sides ${shorter} and ${longer} and perpendicular height ${height}.`, { schematic: true });
}

function prismDrawing(front, offset) {
  const rear = front.map(p => plus(p, offset));
  const faces = front.map(([x, y], i) => {
    const next = (i + 1) % front.length;
    const [u, v] = front[next];
    const facing = (u - x) * offset[1] - (v - y) * offset[0];
    return facing < 0 ? polygon([front[i], front[next], rear[next], rear[i]], i % 2 ? shade : "#edf7fd") : "";
  });
  return faces.join("") + polygon(front);
}

function solids(stem) {
  const prism = /two identical (\d+)-sided ends/.exec(stem);
  if (prism) {
    return canvas(prismDrawing(regular(Number(prism[1]), [161, 146], 88), [114, -38]),
      `Prism with identical ${prism[1]}-sided ends, seen from one end and the side.`);
  }
  const wedge = /length (\d+ cm).*perpendicular sides (\d+ cm) and (\d+ cm)/.exec(stem);
  if (wedge) {
    return canvas(prismDrawing([[77, 76], [194, 206], [77, 206]], [158, -46])
      + squareMark([77, 206]) + label(42, 152, wedge[2], 18) + label(137, 231, wedge[3], 18) + label(293, 206, wedge[1], 18),
    `Right-angled triangular prism. The perpendicular sides of the triangular end are ${wedge[2]} and ${wedge[3]}. Prism length ${wedge[1]}.`, { schematic: true });
  }
  const pyramid = /base side (\d+ cm).*perpendicular height (\d+ cm)/.exec(stem);
  if (pyramid) {
    const a = [70, 210], b = [286, 210], c = [368, 155], apex = [227, 41];
    return canvas(polygon([apex, b, c], shade) + polygon([apex, a, b])
      + line(apex, [178, 210], { dash: true })
      + '<path d="M181 198 L193 198 L190 210" fill="none" stroke="' + blue + '" stroke-width="1.8"/>'
      + label(178, 238, pyramid[1]) + label(227, 151, pyramid[2], 18),
    `Square pyramid with base side ${pyramid[1]}. The dashed line on the triangular face shows its perpendicular height of ${pyramid[2]}.`, { schematic: true });
  }
  const cube = /cube with all sides (\d+ cm)/.exec(stem);
  const views = /(\d+ cm) wide, (\d+ cm) high and (\d+ cm) deep/.exec(stem);
  const wrapping = /dimensions (\d+ cm), (\d+ cm) and (\d+ cm)/.exec(stem);
  const dims = cube ? [cube[1], cube[1], cube[1]] : (views ?? wrapping)?.slice(1);
  assert(dims, stem);
  const [w, h, d] = dims;
  return canvas(prismDrawing([[91, 79], [296, 79], [296, 214], [91, 214]], [68, -45])
    + label(193, 241, w) + label(51, 154, h) + label(367, 209, d),
  `Box with front width ${w}, height ${h} and depth ${d}.`, { schematic: true });
}

function angles(stem) {
  const parallel = /first intersection is (\d+)°/.exec(stem);
  if (parallel) {
    const upper = [278, 81], lower = [170, 188];
    const slope = Math.atan2(107, 108) * 180 / Math.PI;
    // The marked angle is acute and between the parallels at the upper crossing.
    return canvas(line([45, 81], [399, 81]) + line([45, 188], [399, 188])
      + arrow(90, 81) + arrow(90, 188) + line([134, 224], [322, 37])
      + arc(upper, 31, 180, 180 + slope, parallel[1] + "°", 59),
    `Two parallel lines cut by a transversal. The marked acute angle at the upper crossing is ${parallel[1]}°.`, { schematic: true });
  }
  const exterior = /angles at A and B are (\d+)° and (\d+)°/.exec(stem);
  if (exterior) {
    const aAngle = Number(exterior[1]), bAngle = Number(exterior[2]);
    const b = [63, 211];
    const cAngle = 180 - aAngle - bAngle;
    assert(cAngle > 0, stem);
    // Fit the exact triangle so the labels remain legible when one angle is small.
    const ratio = Math.sin(rad(cAngle)) / Math.sin(rad(aAngle));
    const base = Math.min(248, 148 / (ratio * Math.sin(rad(bAngle))));
    const c = plus(b, [base, 0]), a = ray(b, base * ratio, bAngle);
    return canvas(polygon([a, b, c]) + line(c, plus(c, [66, 0]))
      + arc(b, 24, 0, bAngle, exterior[2] + "°", 47)
      + arc(a, 27, 180 + bAngle, 360 - cAngle, exterior[1] + "°", 51)
      + arc(c, 25, 0, 180 - cAngle, "", 46)
      + label(a[0], a[1] - 11, "A")
      + label(b[0], 240, "B") + label(c[0], 240, "C"),
    `Triangle ABC. Angle A is ${aAngle}° and angle B is ${bAngle}°. The side from B through C is extended past C, where the exterior angle is marked.`);
  }
  const bearing = /(\d+)° (east|west) of north/.exec(stem);
  assert(bearing, stem);
  const origin = [220, 210];
  const heading = 90 + (bearing[2] === "east" ? -1 : 1) * Number(bearing[1]);
  const gate = ray(origin, 148, heading);
  return canvas(line(origin, [220, 51]) + line([220, 51], [214, 61]) + line([220, 51], [226, 61])
    + line(origin, gate) + arc(origin, 52, 90, heading, bearing[1] + "°", 87)
    + dot(origin) + dot(gate) + label(220, 38, "N") + label(220, 248, "Meeting point")
    + label(gate[0] + (bearing[2] === "east" ? 16 : -16), gate[1] - 15, "Gate", 18),
  `From the meeting point, the ray pointing to the gate lies ${bearing[1]}° ${bearing[2]} of north.`);
}

function grid(coordinates, labels) {
  const extent = Math.max(...coordinates.flatMap(p => p.map(Math.abs)));
  const step = extent < 9 ? 2 : extent < 20 ? 4 : 5;
  const limit = Math.max(4, Math.ceil((extent + 2) / step) * step);
  const at = ([x, y]) => [220 + 148 * x / limit, 178 - 148 * y / limit];
  const guide = { color: "#ccdeec", weight: 1 };
  let drawing = "";
  for (let n = -limit; n <= limit; n += step) {
    drawing += line(at([n, -limit]), at([n, limit]), n ? guide : undefined)
      + line(at([-limit, n]), at([limit, n]), n ? guide : undefined);
    drawing += label(at([n, 0])[0], 350, n, 14) + label(49, at([0, n])[1] + 5, n, 14);
  }
  drawing += label(390, 184, "x") + label(220, 24, "y");
  const [first, second] = coordinates.map(at);
  const firstIsAbove = first[1] <= second[1];
  drawing += line(first, second, { dash: labels[1] === "M" });
  drawing += coordinates.map((p, index) => {
    const [x, y] = at(p);
    const above = index === 0 ? firstIsAbove : !firstIsAbove;
    const offset = above ? -10 : 23;
    return dot([x, y], 4.7) + label(x + (x > 328 ? -16 : 16), y + offset, labels[index], 19);
  }).join("");
  const description = coordinates.map(([x, y], index) => `${labels[index]} (${x}, ${y})`).join(" and ");
  return canvas(drawing, "Coordinate grid showing " + description + ".", { height: 361 });
}

function constructions(stem) {
  const coordinates = [...stem.matchAll(/\((-?\d+),\s*(-?\d+)\)/g)].map(match => [Number(match[1]), Number(match[2])]);
  if (coordinates.length) {
    assert.equal(coordinates.length, 2, stem);
    return grid(coordinates, stem.startsWith("Points P and Q") ? ["P", "Q"] : ["A", "M"]);
  }
  const start = /AB = (\d+ cm), AC = (\d+ cm) and BC = (\d+ cm)/.exec(stem);
  if (start) {
    return canvas(line([84, 182], [354, 182]) + dot([84, 182]) + dot([354, 182])
      + label(84, 211, "A") + label(354, 211, "B") + label(220, 170, start[1]),
    `Starting segment AB is labelled ${start[1]}. The third vertex has yet to be constructed.`, { schematic: true });
  }
  const given = /An angle is (\d+)°/.exec(stem);
  assert(given, stem);
  const origin = [189, 157];
  const sweep = Number(given[1]);
  const separate = /line segment XY is (\d+ cm)/.exec(stem);
  const drawing = line(origin, ray(origin, 128, 0)) + line(origin, ray(origin, 128, sweep))
    + arc(origin, 42, 0, sweep, given[1] + "°", 73);
  const segment = separate ? line([92, 230], [353, 230]) + dot([92, 230]) + dot([353, 230])
    + label(92, 256, "X") + label(353, 256, "Y") + label(221, 218, separate[1]) : "";
  return canvas(drawing + segment, `The original ${given[1]}° angle is shown.`
    + (separate ? ` The separate segment XY is ${separate[1]} long.` : ""), { height: separate ? 292 : 214, schematic: Boolean(separate) });
}

const builders = {
  "polygons-circles": quadrilaterals, "area-distance": areas, solids,
  "angles-bearings": angles, "constructions-midpoints": constructions,
};
const keys = ["0862-s8-shape-measure", "0862-s8-angles-construction"];
const previousVersion = "1.1.0", version = "1.1.1";
const counts = {};
mkdirSync(assetRoot, { recursive: true });
const editions = keys.map(key => {
  const pack = contentPackage(key, previousVersion);
  assert.equal(pack.version, previousVersion);
  const prompts = {}, assets = [];
  for (const question of pack.questions) {
    assert(!/<(?:img|svg)\b/.test(question.prompt_html), question.id);
    const stem = /^<p>(.*?)<\/p>/.exec(question.prompt_html)?.[1];
    assert(stem, question.id);
    const figure = builders[question.lesson](stem);
    if (!figure) continue;
    const { svg, caption, height } = figure;
    const data = Buffer.from(svg);
    validatePackageSvg(data, width, height);
    const sha256 = createHash("sha256").update(data).digest("hex");
    const file_id = "pkg_geom_" + sha256, path = assetRoot + "/" + sha256 + ".svg";
    writeFileSync(path, data);
    assets.push({ question_uid: question.id, role: "STATEMENT", file_id, path, sha256,
      size: data.length, width, height, mime: "image/svg+xml", caption });
    const diagram = `<figure><img src="/api/files/${file_id}" alt="${escape(caption)}" width="${width}" height="${height}"><figcaption>${escape(caption)}</figcaption></figure>`;
    const index = question.prompt_html.indexOf("<ol");
    prompts[question.id] = index < 0 ? question.prompt_html + diagram
      : question.prompt_html.slice(0, index) + diagram + question.prompt_html.slice(index);
    counts[question.lesson] = (counts[question.lesson] ?? 0) + 1;
  }
  return { key, previousVersion, version, prompts, assets };
});
assert.deepEqual(counts, { "polygons-circles": 48, "area-distance": 36, solids: 48, "angles-bearings": 48, "constructions-midpoints": 52 });
writeFileSync(root + "/stage8-geometry-editions.json", JSON.stringify(editions, null, 2) + "\n");
console.log(JSON.stringify(counts));
