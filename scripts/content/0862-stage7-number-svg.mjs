import assert from "node:assert/strict";
import { blue, light, fixed, label, line, dot, canvas } from "./0862-geometry-svg.mjs";

const gold = "#f6dfac", muted = "#7691a7";
const signed = value => String(value).replace("-", "−");
const nice = (span, ticks = 6) => {
  const ideal = Math.max(1, span / ticks), power = 10 ** Math.floor(Math.log10(ideal));
  return ([1, 2, 5, 10].find(n => n * power >= ideal) ?? 10) * power;
};
const rectangle = (x, y, w, h, fill = light) =>
  `<rect x="${fixed(x)}" y="${fixed(y)}" width="${fixed(w)}" height="${fixed(h)}" fill="${fill}" stroke="${blue}" stroke-width="1.7"/>`;
const fractions = stem => [...stem.matchAll(/\\frac\{(\d+)\}\{(\d+)\}/g)].map(([, n, d]) => [Number(n), Number(d)]);
const fractionText = ([n, d]) => `${n} over ${d}`;

function fractionLabel(x, y, [n, d], size = 17) {
  const half = Math.max(12, (String(n).length + 1) * size / 4);
  return label(x, y - 7, n, size) + line([x - half, y], [x + half, y], { weight: 1.4 }) + label(x, y + size + 1, d, size);
}

function track(x, y, width, height, share, fill = "#a7d4eb") {
  const ink = "#153450";
  assert(share >= 0 && share <= 1);
  const shown = share ? `<rect x="${x}" y="${y}" width="${fixed(width * share)}" height="${height}" fill="${fill}"/>` : "";
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="#fff"/>${shown}<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="none" stroke="${ink}" stroke-width="2"/>`;
}

function startLine(start, change, unitScale, title, alt) {
  // Scale labels use integer arithmetic, including decimal readings in hundredths.
  const pad = Math.max(unitScale === 100 ? 20 : 4, Math.ceil(Math.abs(change) * 1.25));
  const step = nice(2 * pad);
  const low = Math.floor((start - pad) / step) * step, high = Math.ceil((start + pad) / step) * step;
  const x = n => 46 + 348 * (n - low) / (high - low);
  const format = n => signed(n / unitScale);
  let drawing = label(220, 29, title, 21) + line([46, 95], [394, 95]);
  for (let tick = low; tick <= high; tick += step) {
    drawing += line([x(tick), 89], [x(tick), 102], { weight: tick === 0 ? 2.4 : 1.3 })
      + label(x(tick), 123, format(tick), 15);
  }
  drawing += dot([x(start), 95], 5) + label(x(start), 75, "Start " + format(start), 17);
  return canvas(drawing, alt, { height: 145 });
}

function signedIntegers(stem) {
  const calculation = /starting value is \\\((-?\d+)\\\).*?calculation \\\((-?\d+)([+-])\((-?\d+)\)\\\)/.exec(stem);
  if (calculation) {
    const [, start, left, operation, argument] = calculation;
    assert.equal(start, left, stem);
    const rule = `${signed(start)} ${signed(operation)} (${signed(argument)})`;
    return startLine(Number(start), Number(argument), 1, rule, `Number line marking the start at ${start}. The calculation is ${rule}. The endpoint is unmarked.`);
  }
  const freezer = /freezer drops by (\d+) degrees per hour for (\d+) hours/.exec(stem);
  assert(freezer, stem);
  return countBlocks(Number(freezer[2]), "Hour", freezer[1] + "° drop", `Each of the ${freezer[2]} hours has a drop of ${freezer[1]} degrees.`);
}

function countBlocks(count, title, text, alt) {
  assert(Number.isSafeInteger(count) && count > 0 && count <= 24);
  const columns = Math.min(5, count), rows = Math.ceil(count / columns);
  const gap = 78, centre = (440 - gap * (columns - 1)) / 2;
  const drawing = Array.from({ length: count }, (_, index) => {
    const x = centre + index % columns * gap, y = 12 + Math.floor(index / columns) * 58;
    return rectangle(x - 35, y, 70, 48) + label(x, y + 17, title + " " + (index + 1), 13) + label(x, y + 37, text, 15);
  }).join("");
  return canvas(drawing, alt, { height: rows * 58 + 14 });
}

function fractionLinks(stem) {
  const route = /(?:completed |shows that )\\\(\\frac\{(\d+)\}\{(\d+)\}\\\) of a route/.exec(stem);
  if (route) {
    const ratio = route.slice(1).map(Number);
    if (stem.includes("4 rows of 100")) {
      let drawing = label(220, 25, "Whole route", 21);
      for (let row = 0; row < 4; row++) {
        const x = 30 + row * 106, y = 46;
        drawing += rectangle(x, y, 62, 62, "#fff") + label(x + 31, 133, "Row " + (row + 1), 16);
        for (let i = 1; i < 10; i++) {
          const at = i * 6.2;
          drawing += line([x + at, y], [x + at, y + 62], { weight: .8, color: muted })
            + line([x, y + at], [x + 62, y + at], { weight: .8, color: muted });
        }
      }
      return canvas(drawing + label(220, 162, "Each grid represents a row of 100 squares", 17),
        `Four blank grids, each representing one row of 100 squares. The stated part of the route is ${fractionText(ratio)}.`, { height: 182 });
    }
    return canvas(label(220, 29, "Whole route", 19) + track(48, 50, 344, 29, ratio[0] / ratio[1])
      + label(162, 119, "Completed", 17) + fractionLabel(246, 113, ratio),
    `The shaded part of one whole route is ${fractionText(ratio)}.`, { height: 154 });
  }
  const decimal = /different calculation gives (\d+\.\d+)/.exec(stem);
  if (decimal) {
    const [ratio] = fractions(stem);
    assert(ratio, stem);
    return canvas(fractionLabel(52, 51, ratio) + track(99, 32, 293, 29, ratio[0] / ratio[1])
      + label(52, 123, decimal[1], 18) + track(99, 104, 293, 29, Number(decimal[1]), gold)
      + label(246, 162, "Both bars represent one whole", 17),
    `Two equal-length whole bars. One shows ${fractionText(ratio)} and the other shows ${decimal[1]}.`, { height: 181 });
  }
  const target = /target of (\d+) points.*scores (.*?)%/.exec(stem);
  if (target) {
    const [ratio] = fractions(target[2]);
    const display = target[2].replace(/\\[()]/g, "");
    const score = ratio ? fractionLabel(288, 113, ratio) + label(329, 120, "%", 19) : label(290, 121, display + "%", 23);
    return canvas(track(52, 47, 336, 24, 1) + label(220, 32, target[1] + " points = 100% of the target", 18)
      + label(153, 121, "Score as a percentage", 17) + score,
    `The target of ${target[1]} points represents 100%. The stated score is ${ratio ? fractionText(ratio) : display} per cent of the target.`,
    { height: 156 });
  }
  const mural = /mural has (\d+) equal squares, and (\d+) are blue/.exec(stem);
  assert(mural, stem);
  const [, total, blueCount] = mural.map(Number);
  const columns = total % 7 === 0 ? 7 : total % 6 === 0 ? 6 : 5;
  assert(total <= 40 && blueCount <= total, stem);
  const squares = Array.from({ length: total }, (_, i) =>
    rectangle(220 - 14 * columns + 28 * (i % columns), 47 + 28 * Math.floor(i / columns), 28, 28, i < blueCount ? "#a0d1ec" : "#fff"));
  return canvas(label(220, 27, "Mural before the change", 20) + squares.join(""),
    `Before the change, ${blueCount} of the mural's ${total} squares are blue.`, { height: 65 + 28 * Math.ceil(total / columns) });
}

function decimals(stem) {
  const reading = /(?:sensor reads|A reading is) (-?\d+\.\d+) units\. (?:The reading |It )(rises|falls|changes) by (-?\d+\.\d+) units/.exec(stem);
  if (reading) {
    const [, value, operation, amount] = reading, initial = Math.round(Number(value) * 100), change = Math.round(Number(amount) * 100);
    const title = `${operation === "falls" ? "Decrease" : operation === "rises" ? "Increase" : "Signed change"}: ${signed(amount)} units`;
    return startLine(initial, change, 100, title,
      `The number line marks the initial reading ${value} units. ${title}. The new reading is unmarked.`);
  }
  const multiple = /has (\d+) identical lengths of ribbon\. Each is (\d+(?:\.\d+)?) m long/.exec(stem);
  if (multiple) return countBlocks(Number(multiple[1]), "Piece", multiple[2] + " m",
    `${multiple[1]} equal pieces of ribbon, each ${multiple[2]} m long.`);
  const cut = /is (\d+(?:\.\d+)?) m\. It is cut into (\d+) pieces/.exec(stem);
  assert(cut, stem);
  const count = Number(cut[2]), length = 334 / count;
  assert(count > 1, stem);
  let drawing = rectangle(53, 63, 334, 38) + label(220, 36, cut[1] + " m before cutting", 21);
  for (let i = 1; i < count; i++) drawing += line([53 + i * length, 63], [53 + i * length, 101], { dash: true });
  return canvas(drawing + label(220, 135, count + " equal pieces", 17),
    `A ribbon ${cut[1]} m long is divided into ${count} equal pieces. The length of one piece is unknown.`, { height: 154 });
}

function calculatingFractions(stem) {
  // Distributive-law examples depend on grouping and symbolic manipulation.
  if (stem.startsWith("The expression is")) return undefined;
  const values = fractions(stem);
  assert.equal(values.length, 2, stem);
  if (stem.includes("pieces of rope")) {
    const lengths = [...stem.matchAll(/\\\((\d*)\\frac\{(\d+)\}\{(\d+)\}\\\) m/g)].map(([,w,n,d]) => [Number(w), Number(n), Number(d)]);
    assert.equal(lengths.length, 2, stem);
    const units = Math.ceil(Math.max(...lengths.map(([w,n,d]) => w+n/d)));
    const u = 290 / units;
    const bars = lengths.map(([w,n,d], i) => {
      const y = 43 + 72 * i;
      return label(51, y + 20, "Piece " + (i + 1), 15) + rectangle(101, y, (w + n/d) * u, 28)
        + Array.from({length:w}, (_, index) => line([101 + (index+1)*u,y], [101 + (index+1)*u,y+28], {weight:1.1})).join("")
        + label(157, y + 49, w || "", 16) + fractionLabel(188, y+44, [n,d], 14) + label(216, y + 49, "m", 15);
    }).join("");
    return canvas(bars, "Two rope pieces on the same scale: " + lengths.map(([w,n,d]) => `${w} and ${n} over ${d} metres`).join("; ") + ".", { height: 195 });
  }
  const rows = values.map(([n,d], index) => {
    const y = 34 + index * 64;
    let drawing = fractionLabel(58, y + 14, [n,d]) + track(102, y, 290, 28, n/d, index ? gold : "#a7d4eb");
    for (let part = 1; part < d; part++) drawing += line([102 + 290 * part/d,y], [102 + 290 * part/d,y+28], { weight: .8 });
    return drawing;
  }).join("");
  return canvas(rows + label(247, 151, "Use the same whole for both fractions", 16),
    `Two fractions on equal whole bars: ${values.map(fractionText).join(" and ")}.`, { height: 169 });
}

export { rectangle, track, countBlocks, fractionLabel, signed, signedIntegers, fractionLinks, decimals, calculatingFractions };
