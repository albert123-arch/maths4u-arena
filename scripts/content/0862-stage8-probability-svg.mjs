import assert from "node:assert/strict";
import { canvas, ray, pair, dot, label, line, width } from "./0862-geometry-svg.mjs";
import { rectangle, track } from "./0862-stage7-number-svg.mjs";
import { tableRows } from "./0862-data-svg.mjs";

const colours = { green: "#b9dfc9", purple: "#d6c5ec", red: "#efa7a1", yellow: "#f6dfac", blue: "#a6d1ee" };

function spinner(groups) {
  const count = groups.reduce((total, [, amount]) => total + amount, 0);
  assert(count >= 2 && groups.every(([, amount]) => amount > 0));
  const fills = groups.flatMap(([name, amount]) => Array(amount).fill(colours[name]));
  const centre = [width / 2, 120], radius = 92, step = 360 / count;
  const drawing = fills.map((fill, i) => {
    const from = 90 - i * step;
    return `<path d="M 220,120 L ${pair(ray(centre, radius, from))} A 92,92 0 0 1 ${pair(ray(centre, radius, from - step))} Z" fill="${fill}" stroke="#225778" stroke-width="1"/>`;
  }).join("") + dot(centre, 5);
  const names = groups.map(([name]) => name);
  const keys = groups.map(([name], i) => {
    const x = width / 2 - (names.length - 1) * 63 + 126 * i;
    return rectangle(x - 43, 225, 23, 19, colours[name]) + label(x + 17, 240, name, 18);
  }).join("");
  return canvas(label(220, 22, `${count} equal sectors`, 19) + drawing + keys,
    `A fair spinner with ${count} equal sectors and a key for ${names.join(", ")}.`, { height: 258 });
}

function blankGrid(a, b, dice = false) {
  assert(a >= 2 && a <= 12 && b >= 2 && b <= 12);
  const size = Math.min(41, 329 / b), x = 245 - b * size / 2, y = 65;
  let drawing = label(220, 24, "One cell for each ordered outcome", 20)
    + label(245, 48, dice ? "Second die →" : "Second spinner →", 17);
  drawing += rectangle(x, y, b * size, a * size, "#fff");
  for (let col = 0; col < b; col++) {
    const px = x + col * size;
    drawing += label(px + size / 2, y - 4, col + 1, 16);
    if (col) drawing += line([px,y], [px,y+a*size], { weight:1 });
  }
  for (let row = 0; row < a; row++) {
    const py = y + row * size;
    drawing += label(x - 15, py + size / 2 + 5, row + 1, 16);
    if (row) drawing += line([x, py], [x + b*size, py], { weight:1 });
  }
  const height = Math.ceil(y + a * size + 47);
  return canvas(drawing + label(245, height - 14, dice ? "Rows: first die" : "Rows: first spinner", 17),
    `Blank outcome grid. Rows are the first ${dice ? "die" : "spinner"}, 1 to ${a}. Columns are the second, 1 to ${b}. No outcomes are marked.`, { height });
}

function trials(rows) {
  // All strips represent their own whole trial set and share a 0–100% scale.
  const x = 135, w = 260;
  let drawing = label(220, 28, "Blue results in each set of spins", 20);
  for (const [i, [key, spins, hits]] of rows.entries()) {
    const y = 62 + 60*i;
    assert(hits >= 0 && hits <= spins && spins > 0);
    drawing += label(71, y + 17, "Set " + key, 18) + track(x,y,w,23,hits/spins,colours.blue)
      + label(x+w/2, y+45, `${hits} blue in ${spins} spins`, 17);
  }
  return canvas(drawing, `Each bar is one entire trial set. ${rows.map(([k, total, n]) => `Set ${k}: ${n} blue in ${total} spins.`).join(" ")}`, { height: 69 + rows.length * 60 });
}

function probability(stem, html) {
  const fair = /spinner has (\d+) equal sectors\. Of these, (\d+) are green/.exec(stem);
  if (fair) return spinner([["green", +fair[2]], ["purple", +fair[1] - +fair[2]]]);
  if (stem.includes("five red, three yellow and four blue")) return spinner([["red",5],["yellow",3],["blue",4]]);
  const two = /spinner (?:is numbered 1 to|has equal sectors numbered from 1 to) (\d+)\. A second fair spinner (?:is numbered 1 to|has equal sectors numbered from 1 to) (\d+)/.exec(stem);
  if (two) return blankGrid(+two[1], +two[2]);
  if (stem.includes("half blue")) return trials(tableRows(html).map(([k,total,hit]) => [k,+total,+hit]));
  if (/Trial A gives|In one run/.test(stem)) {
    const values = [...stem.matchAll(/\\\((\d+)\\\)/g)].map(match=>+match[1]);
    assert.equal(values.length, 4, stem);
    return trials([["A",values[1],values[0]],["B",values[3],values[2]]]);
  }
  if (stem.includes("train is not on time")) {
    return canvas(label(220, 28, "All journeys: one whole", 20) + track(47,58,346,32,3/20,colours.yellow)
      + line([73, 92],[73,111]) + label(105,141,"Not on time: 3/20",17)
      + label(295,141,"On time: ?",18), "One whole divided into on time and not on time. Only the not-on-time share, 3 over 20, is labelled with its value.", { height:161 });
  }
  if (/spinner A has the numbers|those same spinners/.test(stem)) return blankGrid(3,2);
  if (stem.includes("spinners shows")) return blankGrid(3,3);
  if (stem.includes("spinners each show")) return blankGrid(4,4);
  assert(stem.includes("two fair dice"), stem);
  return blankGrid(6,6,true);
}

export { probability };
