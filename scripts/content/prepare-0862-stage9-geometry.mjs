// Run from the project root with node --import tsx.
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { contentPackage } from "../../src/lib/content-package-content.ts";
import { validatePackageSvg } from "../../src/lib/content-package-svg.ts";
import { blue, light, shade, width, escape, fixed, plus, line, polygon, label, dot, ray, squareMark, arc, canvas, regular, arrow, prismDrawing } from "./0862-geometry-svg.mjs";

const root = "content/original/0862";
const assetRoot = root + "/geometry-svg";
const dashed = { dash: true };
const circle = ([x, y], r, fill = light) =>
  `<circle cx="${x}" cy="${y}" r="${fixed(r)}" fill="${fill}" stroke="${blue}" stroke-width="2.5"/>`;

function circles(stem) {
  const track = /track has diameter (\d+ m)/.exec(stem);
  if (track) {
    const centre = [220, 134];
    return canvas(circle(centre, 95, "none") + line([125, 134], [315, 134]) + dot(centre)
      + label(220, 119, track[1]), `Circular track with an edge-to-edge diameter of ${track[1]}.`);
  }
  const rounded = /a (\d+ m) by (\d+ m) rectangle.*along a (\d+ m) edge/.exec(stem);
  if (rounded) {
    const [, a, b, diameter] = rounded;
    assert([a, b].includes(diameter), stem);
    const length = diameter === b ? a : b;
    return canvas('<path d="M70 52 H275 A82 82 0 0 1 275 216 H70 Z" fill="' + light + '" stroke="' + blue + '" stroke-width="2.5"/>'
      + line([275, 52], [275, 216], dashed) + label(173, 38, length) + label(235, 142, diameter)
      + label(164, 152, "Rectangle", 15) + label(312, 149, "Semicircle", 14),
    `Rectangle ${length} by ${diameter} with a semicircle attached along the ${diameter} edge. The shared edge is dashed.`, { schematic: true });
  }
  const clipped = /A (\d+ cm) by (\d+ cm) card.*are (\d+ cm) and (\d+ cm)/.exec(stem);
  if (clipped) {
    const [, width, height, first, second] = clipped;
    // Both placements are equivalent, so place the longer cut along the top.
    const [horizontal, vertical] = [first, second].sort((a, b) => parseInt(b) - parseInt(a));
    return canvas(polygon([[67, 58], [258, 58], [369, 117], [369, 217], [67, 217]])
      + line([258, 58], [369, 58], dashed) + line([369, 58], [369, 117], dashed)
      + squareMark([369, 58], -1, 1) + label(305, 43, horizontal, 16) + label(403, 93, vertical, 16)
      + label(219, 245, width) + label(35, 145, height, 17),
    `Original card ${width} by ${height}. The dashed sides of the missing right triangle are ${horizontal} and ${vertical}.`, { schematic: true });
  }
  const pond = /pond of radius (\d+) m.*circle of radius (\d+) m/.exec(stem);
  assert(pond, stem);
  const [, inner, outer] = pond.map(Number);
  assert(outer > inner && inner > 0, stem);
  const centre = [220, 134], radius = 107, innerRadius = radius * inner / outer;
  const innerTip = ray(centre, innerRadius, 160), outerTip = ray(centre, radius, 0);
  return canvas(circle(centre, radius, "#f7dfaa") + circle(centre, innerRadius)
    + line(centre, innerTip) + line(centre, outerTip) + dot(centre)
    + label(220 - innerRadius / 2, 113, inner + " m", 17) + label(271, 122, outer + " m", 17)
    + label(222, 173, "Pond", 18) + label(71, 151, "Path", 18)
    + line([97, 145], [118, 139], { weight: 1.3 }),
  `Concentric circles. The inner radius ${inner} m reaches the pond edge. The outer radius ${outer} m reaches the outer path edge.`);
}

function trianglePrism(name, a, b, length, hypotenuse) {
  return canvas(prismDrawing([[77, 72], [191, 204], [77, 204]], [157, -45])
    + squareMark([77, 204]) + label(38, 147, a, 17) + label(133, 232, b, 18)
    + label(285, 205, length, 18) + (hypotenuse ? label(157, 120, hypotenuse, 17) : ""),
  `${name} with perpendicular cross-section sides ${a} and ${b}${hypotenuse ? ", and hypotenuse " + hypotenuse : ""}. The prism is ${length} long.`,
  { schematic: true });
}

function solids(stem) {
  if (stem.startsWith("A log records")) return undefined;
  const triangular = /sides meeting at the right angle are (\d+ cm) and (\d+ cm)\. Its length is (\d+ cm)/.exec(stem);
  if (triangular) return trianglePrism("Right-angled triangular prism", ...triangular.slice(1));
  const withHypotenuse = /cross-section has sides (\d+), (\d+) and (\d+) cm\. The prism is (\d+ cm) long/.exec(stem);
  if (withHypotenuse) {
    const [a, b, c] = withHypotenuse.slice(1, 4).map(Number).sort((x, y) => x - y);
    assert.equal(a * a + b * b, c * c, stem);
    return trianglePrism("Right-angled triangular prism", a + " cm", b + " cm", withHypotenuse[4], c + " cm");
  }
  const cylinder = /cylinder has radius (\d+ cm) and height (\d+ cm)/.exec(stem);
  if (cylinder) {
    const [, radius, height] = cylinder;
    return canvas(`<path d="M111 66 V201 A88 28 0 0 0 287 201 V66" fill="${light}" stroke="${blue}" stroke-width="2.5"/>
      <ellipse cx="199" cy="66" rx="88" ry="28" fill="#f4faff" stroke="${blue}" stroke-width="2.5"/>`
      + line([199, 66], [287, 66]) + dot([199, 66], 3) + label(244, 58, radius, 17)
      + line([304, 66], [304, 201], { weight: 1.5 }) + line([298, 66], [310, 66], { weight: 1.5 })
      + line([298, 201], [310, 201], { weight: 1.5 }) + label(350, 141, height),
    `Cylinder with radius ${radius} marked on its circular end and vertical height ${height}.`, { schematic: true });
  }
  const pyramid = /a (\d+ cm) square base.*face is (\d+ cm)/.exec(stem);
  if (pyramid) {
    const a = [72, 206], b = [285, 206], c = [371, 154], top = [226, 42], foot = [178.5, 206];
    return canvas(polygon([top, b, c], shade) + polygon([top, a, b])
      + line(top, foot, dashed) + '<path d="M182 194 h12 l-3 12" fill="none" stroke="' + blue + '" stroke-width="2"/>'
      + label(178, 238, pyramid[1]) + label(229, 142, pyramid[2], 18),
    `Square pyramid with base side ${pyramid[1]}. The dashed segment on the triangular face is its perpendicular face height of ${pyramid[2]}.`,
    { schematic: true });
  }
  const box = /cuboid measures (\d+ cm) by (\d+ cm) by (\d+ cm)/.exec(stem);
  assert(box, stem);
  return canvas(prismDrawing([[90, 85], [294, 85], [294, 206], [90, 206]], [72, -45])
    + label(192, 239, box[1]) + label(354, 207, box[2]) + label(53, 154, box[3]),
  `Cuboid with edges of ${box[1]}, ${box[2]} and ${box[3]} in three perpendicular directions.`, { schematic: true });
}

function pythagoras(stem) {
  const walk = /walks (\d+) m east and (\d+) m north/.exec(stem);
  if (walk) {
    const [, east, north] = walk.map(Number);
    const scale = Math.min(240 / east, 138 / north);
    const start = [77, 202], corner = plus(start, [east * scale, 0]), end = plus(corner, [0, -north * scale]);
    return canvas(line(start, corner) + line(corner, end) + line(start, end, dashed)
      + squareMark(corner, -1) + dot(start) + dot(end) + label(77, 224, "Start", 17)
      + label(end[0], end[1] - 13, "Finish", 17) + label((start[0] + corner[0]) / 2, 250, east + " m east", 17)
      + label(corner[0] + 55, (end[1] + start[1]) / 2 + 5, north + " m north", 17),
    `Lia walks ${east} m east, then ${north} m north. The dashed line connects the start and finish directly.`);
  }
  const missing = /hypotenuse of (\d+ cm) and one shorter side of (\d+ cm)/.exec(stem);
  if (missing) {
    return canvas(polygon([[87, 207], [354, 207], [87, 68]]) + squareMark([87, 207])
      + label(238, 122, missing[1]) + label(230, 238, missing[2]) + label(56, 145, "?", 25),
    `Right-angled triangle. The hypotenuse is ${missing[1]} and one shorter side is ${missing[2]}. The other side is unknown.`,
    { schematic: true });
  }
  const frame = /lengths (\d+), (\d+) and (\d+) cm/.exec(stem);
  assert(frame, stem);
  const [a, b, c] = frame.slice(1).map(Number).sort((x, y) => x - y);
  assert(a + b > c, stem);
  return canvas(polygon([[82, 199], [365, 199], [189, 65]])
    + label(117, 119, a + " cm", 18) + label(294, 116, b + " cm", 18) + label(225, 230, c + " cm"),
  `Triangular frame has side lengths ${a} cm, ${b} cm and ${c} cm. No angle measure is given.`, { schematic: true });
}

function polygonAngles(stem) {
  const convex = /convex polygon with (\d+) sides/.exec(stem);
  if (convex) return canvas(polygon(regular(Number(convex[1]), [220, 134], 105)), `Convex polygon with ${convex[1]} sides.`);
  const turns = /regular (\d+)-sided polygon/.exec(stem);
  if (turns) {
    const a = [238, 143], b = [344, 143];
    return canvas(polygon(regular(Number(turns[1]), [119, 138], 82))
      + label(119, 246, turns[1] + " sides", 18)
      + line(a, b) + line(b, [404, 109]) + line(b, [417, 143], dashed)
      + arrow(302, 143) + arc(b, 29, 0, 29.54, "?", 54) + dot(b)
      + label(327, 186, "One exterior turn", 18) + label(325, 219, "Corner enlarged", 14),
    `Regular ${turns[1]}-sided polygon and an enlarged schematic of one exterior turn between the straight continuation and the next side.`,
    { height: 290, schematic: true });
  }
  const parallel = /acute angle is (\d+)°.*A second interior angle of that triangle is (\d+)°/.exec(stem);
  assert(parallel, stem);
  const a = [112, 204], b = [334, 204], c = [261, 65];
  const top = [a[0] + (a[1] - 127) * (c[0] - a[0]) / (a[1] - c[1]), 127];
  const transSlope = Math.atan2(139, 149) * 180 / Math.PI;
  const atB = 180 - Math.atan2(139, 73) * 180 / Math.PI;
  return canvas(polygon([a, b, c]) + line([44, 127], [398, 127]) + line([44, 204], [398, 204])
    + arrow(70, 127) + arrow(70, 204) + line(ray(a, 52, 180 + transSlope), ray(c, 31, transSlope))
    + arc(top, 25, 0, transSlope, parallel[1] + "°", 57)
    + arc(b, 26, atB, 180, parallel[2] + "°", 53) + arc(a, 26, 0, transSlope, "")
    + label(257, 91, "?", 19),
  `A transversal meets two parallel lines. The marked angle at the upper crossing is ${parallel[1]}°. At the lower crossing its corresponding angle is inside the triangle. Another triangle angle is ${parallel[2]}°.`,
  { height: 294, schematic: true });
}

function bearings(stem) {
  const bearing = /bearing(?: of Q from P is| of) (\d{3})°/.exec(stem);
  if (bearing) {
    const degrees = Number(bearing[1]);
    const distance = /Q is (\d+ m) from P/.exec(stem)?.[1];
    const scale = /1 cm for every (\d+ m)/.exec(stem)?.[1];
    const origin = [220, 134], q = ray(origin, 92, 90 - degrees);
    const [labelX, labelY] = ray(origin, 60, 90 - degrees / 2);
    const direction = line(origin, [220, 30]) + line([220, 30], [214, 41]) + line([220, 30], [226, 41]);
    const description = `Q lies on a bearing of ${bearing[1]}° from P.` + (distance ? ` PQ is ${distance}. Scale 1 cm represents ${scale}.` : "");
    return canvas(direction + label(220, 23, "N", 17) + line(origin, q) + arc(origin, 37, 90, 90 - degrees, "")
      + label(labelX, labelY + (degrees < 30 ? 9 : 5), bearing[1] + "°", 17) + dot(origin) + dot(q)
      + label(q[0] < 220 ? 238 : 202, 153, "P", 19)
      + label(q[0] + (q[0] >= 220 ? 17 : -17), q[1] + 4, "Q", 19)
      + (distance ? label(220, 260, "PQ = " + distance + "   ·   1 cm represents " + scale, 17) : ""),
    description, { height: distance ? 294 : 262, schematic: Boolean(distance) });
  }
  const plan = /1 cm represents (\d+ m).*measures (\d+ cm)/.exec(stem);
  if (plan) {
    return canvas(line([69, 109], [371, 109]) + dot([69, 109]) + dot([371, 109])
      + label(220, 86, plan[2] + " on the plan") + label(220, 162, "1 cm represents " + plan[1], 18),
    `Straight walking route, ${plan[2]} on the plan. Scale 1 cm represents ${plan[1]}.`, { height: 212, schematic: true });
  }
  const circleStart = /around a circle with radius (\d+ cm)/.exec(stem);
  if (circleStart) return canvas(circle([220, 135], 97, "none") + line([220, 135], [317, 135])
    + dot([220, 135]) + label(266, 122, circleStart[1], 18),
  `The starting circle with its centre and ${circleStart[1]} radius marked.`, { schematic: true });
  const base = /(?:base of |segment |on a )(\d+ cm)(?: long| base|[,\.])/.exec(stem);
  assert(base, stem);
  const endpoint = [88, 173], right = [347, 173], rightAngle = stem.startsWith("Draw a right angle");
  return canvas(line(endpoint, right) + dot(endpoint) + dot(right) + label(215, 200, base[1])
    + (rightAngle ? line(endpoint, [88, 42]) + squareMark(endpoint) : ""),
  (rightAngle ? "The starting right angle has a " : "The starting segment is ") + base[1]
    + (rightAngle ? " base." : " long."), { height: 242, schematic: true });
}

export const builders = {
  "circles-compound": circles, "units-volume": solids, "surface-symmetry": solids, pythagoras,
  "polygons-angles": polygonAngles, "bearings-construction": bearings,
};
if(process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) prepare();
function prepare(){
const keys = ["0862-s9-shape-and-measure", "0862-s9-angles-and-constructions"];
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
assert.deepEqual(counts, {
  "circles-compound": 48, "units-volume": 28, "surface-symmetry": 44, pythagoras: 44,
  "polygons-angles": 44, "bearings-construction": 52,
});
writeFileSync(root + "/stage9-geometry-editions.json", JSON.stringify(editions, null, 2) + "\n");
console.log(JSON.stringify(counts));
}
