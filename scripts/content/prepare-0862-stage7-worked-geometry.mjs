// Run from the project root with node --import tsx.
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { validatePackageSvg } from "../../src/lib/content-package-svg.ts";
import { builders, box, cuboidDimensions } from "./0862-stage7-geometry-svg.mjs";
import { blue, canvas, escape, label, line, polygon, ray, regular, width } from "./0862-geometry-svg.mjs";

const root = "content/original/0862";
const publicPath = "/assets/study/0862/stage-7";
const folder = "public" + publicPath;
const study = JSON.parse(readFileSync(root + "/stage-7-study.json", "utf8"));
const chapter = ["polygons-symmetry", "shapes-lines", "area", "solids-volume", "views-surface", "angle-reasoning"];

function symmetry(stem) {
  const logo = /logo has 1 concentric rings.*in (\d+) identical equal sectors/.exec(stem);
  if (logo) {
    const count = Number(logo[1]), centre = [220, 135], outside = 106;
    let svg = '<circle cx="220" cy="135" r="106" fill="#e4f2fb" stroke="' + blue + '" stroke-width="3"/>'
      + '<circle cx="220" cy="135" r="32" fill="#fff" stroke="' + blue + '" stroke-width="2"/>';
    for (let i = 0; i < count; i++) {
      const angle = 360 / count * i;
      svg += line(ray(centre, 32, 90 - angle), ray(centre, outside, 90 - angle), { dash: true })
        + `<g transform="rotate(${angle} 220 135)"><path d="M235 49 h34 v13 h-20 v20 h-14 Z" fill="#225778"/><circle cx="268" cy="75" r="5" fill="#a56817"/></g>`;
    }
    return {
      ...canvas(svg, `A circular logo with ${count} equal sectors. Each sector shows the same motif.`),
      stem: `A circular logo is divided into ${count} equal sectors. The same pattern appears in each sector.`,
    };
  }
  const regularSides = /regular polygon has (\d+) sides.*is (\d+ m) long/.exec(stem);
  if (regularSides) {
    return canvas(polygon(regular(Number(regularSides[1]), [220, 124], 94)) + label(220, 247, "Each side: " + regularSides[2]),
      `Regular ${regularSides[1]}-sided polygon. Each side is ${regularSides[2]} long.`);
  }
  const sign = /sign measures (\d+ cm) by (\d+ cm)/.exec(stem);
  assert(sign, stem);
  return measurementRectangle(sign[1], sign[2], "Rectangular sign");
}

function measurementRectangle(a, b, name) {
  return canvas(polygon([[81, 68], [346, 68], [346, 185], [81, 185]])
    + label(213, 54, a) + label(385, 133, b, 17),
  `${name}, ${a} along one edge and ${b} along the adjacent edge.`, { height: 227, schematic: true });
}

function workedFigure(key, stem) {
  if (key === "polygons-symmetry") return symmetry(stem);
  const paving = /paving plan is a rectangle (\d+ m) long and (\d+ m) wide/.exec(stem);
  if (paving) return measurementRectangle(paving[1], paving[2], "Rectangular paving plan");
  const parcel = /region with area (\d+ (?:mm|cm|m)²).* (\d+) regions of that size/.exec(stem);
  if (parcel) {
    const [, area, count] = parcel;
    assert.equal(Number(count), 2, stem);
    return canvas(polygon([[42, 50], [193, 50], [193, 148], [42, 148]])
      + polygon([[246, 50], [397, 50], [397, 148], [246, 148]])
      + label(117, 107, area, 19) + label(321, 107, area, 19) + label(220, 185, "Two equal-area regions", 17),
    `Two regions, each with area ${area}.`, { height: 219, schematic: true });
  }
  if (key === "solids-volume" && stem.includes("A second block")) {
    const [first, second] = stem.matchAll(cuboidDimensions);
    assert(first && second, stem);
    return { ...box(first, second, true), height: 292 };
  }
  return { ...builders[key](stem), height: 292 };
}

mkdirSync(folder, { recursive: true });
const published = {};
let added = 0, preserved = 0;
for (const key of chapter) {
  const id = "lower-0862-s7-" + key;
  published[id] = study[id].examples.map(({ question }, index) => {
    if (/<(?:svg|img)\b/.test(question)) {
      preserved++;
      return null;
    }
    const first = /^<p>(.*?)<\/p>/.exec(question);
    assert(first, key + " " + index);
    const figure = workedFigure(key, first[1]);
    assert(figure?.svg, key + " " + index);
    const { svg, caption: alt, height } = figure;
    const file = "worked-geometry-" + key + "-" + (index + 1) + ".svg";
    validatePackageSvg(Buffer.from(svg), width, height);
    writeFileSync(folder + "/" + file, svg);
    const stem = figure.stem ? `<p>${escape(figure.stem)}</p>` : first[0];
    const image = `<figure><img src="${publicPath}/${file}" alt="${escape(alt)}" width="${width}" height="${height}"></figure>`;
    added++;
    return stem + image + question.slice(first[0].length);
  });
}
assert.equal(added, 34);
assert.equal(preserved, 6);
writeFileSync(root + "/stage7-worked-geometry.json", JSON.stringify(published, null, 2) + "\n");
console.log(`${added} worked examples illustrated, ${preserved} existing illustrations retained`);
