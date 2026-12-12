// Run from the project root with node --import tsx.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { contentPackage } from "../../src/lib/content-package-content.ts";
import { validatePackageSvg } from "../../src/lib/content-package-svg.ts";
import { blue, width, escape, fixed, pair, label, line, ray, canvas } from "./0862-geometry-svg.mjs";
import { rectangle, track, signedIntegers, fractionLinks, decimals, calculatingFractions } from "./0862-stage7-number-svg.mjs";

const root = "content/original/0862";
const assetRoot = root + "/data-svg";
const palette = { blue: "#a5d2ef", red: "#ee9d9a", gold: "#f6d487", green: "#96d4b2", white: "#fff",
  black: "#4c5567", purple: "#d1b8eb", orange: "#f7be7e", neutral: "#e7eef3" };
const dots = (count, x, y, fill, columns = 12) => Array.from({ length: count }, (_, i) =>
  `<circle cx="${x + i % columns * 21}" cy="${y + Math.floor(i / columns) * 21}" r="7" fill="${fill}" stroke="${blue}" stroke-width="1.4"/>`).join("");

function groups(entries, heading, description) {
  assert(entries.every(([name,count]) => name in palette && count > 0 && count <= 36), description);
  let z = 61, drawing = label(220, 27, heading, 20);
  for (const [name, count] of entries) {
    drawing += label(73, z + 5, `${count} ${name}`, 17)
      + dots(count, 150, z, palette[name]);
    z += 43 + (Math.ceil(count / 12) - 1) * 21;
  }
  return canvas(drawing, description, { height: z - 9 });
}

function proportionalStrip(values, labels, heading, description) {
  const names = labels.map(([name,n]) => label(name, 140, n, 17)).join("");
  const drawing = label(220, 29, heading, 20)
    + rectangle(50, 58, 340, 39, palette.white)
    + values.map(([start, size, color]) => rectangle(50 + 340 * start, 58, 340 * size, 39, color)).join("")
    + names;
  return canvas(drawing, description, { height: 164 });
}

function ratio(stem) {
  const paint = /mixes (\d+) mL of blue with (\d+) mL of white paint/.exec(stem);
  if (paint) {
    const amounts = paint.slice(1).map(Number), scale = Math.max(...amounts);
    const can = (x, value, colour) => {
      const filled = value * 83 / scale;
      return rectangle(x - 48, 66, 96, 99, palette.neutral) + rectangle(x - 48, 165 - filled, 96, filled, palette[colour])
        + label(x, 50, value + " mL", 23) + label(x, 194, colour === "blue" ? "Blue paint" : "White paint", 18);
    };
    return canvas(can(121, amounts[0], "blue") + can(319, amounts[1], "white"),
      `Two equal-sized containers show the given paint amounts: ${amounts[0]} mL blue and ${amounts[1]} mL white.`, { height: 213 });
  }
  const packs = /pays £(\d+(?:\.\d+)?) for (\d+) identical packs/.exec(stem);
  if (packs) {
    const count = Number(packs[2]);
    assert(count > 0 && count <= 25, stem);
    const row = Array.from({ length: count }, (_, i) => rectangle(52 + i % 10 * 35, 67 + Math.floor(i / 10) * 27, 25, 19)).join("");
    const bottom = 67 + Math.ceil(count / 10) * 27;
    return canvas(label(220, 39, packs[2] + " identical packs", 21) + row + label(220, bottom + 27, "Total cost £" + packs[1], 21),
      `${packs[2]} identical packs cost £${packs[1]} altogether.`, { height: bottom + 48 });
  }
  const gloves = /share (\d+) gardening gloves in the ratio \\\((\d+):(\d+)\\\)/.exec(stem);
  if (gloves) {
    const [a,b] = gloves.slice(2).map(Number), per = 334 / (a+b);
    const parts = Array.from({ length: a+b }, (_, i) =>
      rectangle(53 + per*i, 61, per, 36, i < a ? palette.blue : palette.gold)).join("");
    return canvas(label(220, 30, gloves[1] + " gloves altogether", 21) + parts
      + label(118, 127, "First club: " + a + " parts", 16) + label(322, 127, "Second club: " + b + " parts", 16),
    `The whole of ${gloves[1]} gloves is split into equal parts. The first club has ${a} parts and the second has ${b} parts.`, { height: 151 });
  }
  const display = /wall display has (\d+) stars and (\d+) circles/.exec(stem);
  if (display) {
    const [stars,circles] = display.slice(1).map(Number), x0 = 128;
    const star = (x, y) => `<polygon points="${Array.from({ length: 10 }, (_, i) => pair(ray([x, y], i % 2 ? 4 : 8, 90 - 36*i))).join(" ")}" fill="${palette.gold}" stroke="${blue}" stroke-width="1.2"/>`;
    const afterStars = 44 + Math.ceil(stars/13)*22 + 15;
    return canvas(label(61, 49, "Stars", 18)
      + Array.from({ length: stars }, (_, i) => star(x0+i%13*21, 44+Math.floor(i/13)*22)).join("")
      + label(61, afterStars + 5, "Circles", 18) + dots(circles, x0, afterStars, palette.blue, 13),
    `The display contains ${stars} stars and ${circles} circles.`, { height: afterStars + Math.ceil(circles/13)*21 + 12 });
  }
  const counters = /There are (\d+) black counters for every (\d+) white counters/.exec(stem);
  if (counters) return groups([["black",Number(counters[1])],["white",Number(counters[2])]], "One group in the given ratio",
    `A group contains ${counters[1]} black counters for every ${counters[2]} white counters.`);
  const train = /For every (\d+) red carriages, there are (\d+) white carriages/.exec(stem);
  if (train) {
    const [a,b] = train.slice(1).map(Number), size = Math.min(53, 324/(a+b)), start = (440-size*(a+b))/2;
    const wagons = Array.from({ length: a+b }, (_, i) => {
      const x = start+i*size;
      return rectangle(x, 50, size-5, 28, i < a ? palette.red : "#fff")
        + dots(2, x+9, 86, palette.black, 2);
    }).join("");
    return canvas(label(220, 26, "One group of carriages", 21) + wagons
      + label(220, 122, `${a} red for every ${b} white`, 18),
    `One group is ${a} red carriages and ${b} white carriages. The group can repeat.`, { height: 142 });
  }
  const maps = /same (\d+ m) path.*Map A, (\d+ cm) represents (\d+ m).*Map B, (\d+ cm) represents (\d+ m)/.exec(stem);
  if (maps) return canvas(label(220, 29, "Same path: " + maps[1], 21)
    + rectangle(41, 54, 171, 88) + rectangle(228, 54, 171, 88, palette.gold)
    + label(126, 82, "Map A", 20) + label(314, 82, "Map B", 20)
    + label(126, 117, maps[2] + " → " + maps[3], 17) + label(314, 117, maps[4] + " → " + maps[5], 17),
  `Both maps show the same ${maps[1]} path. On Map A ${maps[2]} represents ${maps[3]}. On Map B ${maps[4]} represents ${maps[5]}.`,
  { height: 163 });
  const notice = /space for (\d+) notes.*must be (\d+:\d+)/.exec(stem);
  if (notice) {
    const count = Number(notice[1]), cols = count % 5 === 0 ? 5 : 6, rows = Math.ceil(count/cols);
    const blank = Array.from({length:count}, (_, i) => rectangle(220-27*cols+(i%cols)*54, 51+Math.floor(i/cols)*31, 47, 25, "#fff")).join("");
    return canvas(label(220, 29, count + " blank spaces", 21) + blank
      + label(220, 72 + rows*31, "Questions : tips = " + notice[2], 17),
    `An empty noticeboard with ${count} available spaces. The required ratio of questions to tips is ${notice[2]}.`, { height: 89+rows*31 });
  }
  const camera = /saved (\d+) clips\. For every (\d+) clips recorded during the day, there are (\d+) recorded at night/.exec(stem);
  if (camera) {
    const count = Number(camera[2])+Number(camera[3]), day = Number(camera[2])/count;
    return proportionalStrip([[0,day,palette.gold],[day,1-day,palette.blue]],
      [[124,camera[2]+" day clips"],[315,camera[3]+" night clips"]],
      "One group in the ratio", `There are ${camera[1]} clips. One ratio group has ${camera[2]} day clips and ${camera[3]} night clips.`);
  }
  const radio = /has (\d+) minutes to record and (\d+) minutes to edit.*takes (\d+) minutes of recording and (\d+) minutes of editing/.exec(stem);
  assert(radio, stem);
  return canvas(label(113, 38, "Time available", 19) + label(326, 38, "Per segment", 19)
    + rectangle(37, 54, 153, 104) + rectangle(250, 54, 153, 104, palette.gold)
    + label(113, 92, radio[1]+" min to record", 16) + label(113, 127, radio[2]+" min to edit", 16)
    + label(326, 92, radio[3]+" min to record", 16) + label(326, 127, radio[4]+" min to edit", 16),
  `The team has ${radio[1]} minutes for recording and ${radio[2]} for editing. Each complete segment needs ${radio[3]} and ${radio[4]} minutes respectively.`, { height: 180 });
}

function spinner(count, highlight = 0) {
  assert(count >= 2 && count <= 20 && highlight >= 0 && highlight <= count);
  const centre = [220, 130], radius = 102, step = 360/count;
  let drawing = "";
  for (let i=0;i<count;i++) {
    const from = 90-i*step, to = from-step;
    const position = ray(centre, radius*.77, (from+to)/2);
    drawing += `<path d="M 220,130 L ${pair(ray(centre,radius,from))} A 102,102 0 0 1 ${pair(ray(centre,radius,to))} Z" fill="${highlight ? (i < highlight ? palette.orange : palette.neutral) : (i % 2 ? palette.blue : palette.neutral)}" stroke="${blue}" stroke-width="1.7"/>`;
    if (!highlight) drawing += label(position[0], position[1]+5, i+1, count > 13 ? 15 : 18);
  }
  return drawing + '<circle cx="220" cy="130" r="6" fill="#173650"/>';
}

function language(stem) {
  const beads = /bag has (\d+) blue, (\d+) red and (\d+) gold beads/.exec(stem);
  if (beads) return groups([["blue",+beads[1]],["red",+beads[2]],["gold",+beads[3]]], "Beads in the bag",
    `The bag holds ${beads[1]} blue, ${beads[2]} red and ${beads[3]} gold beads.`);
  const tokens = /bag has (\d+) tokens.*of which (\d+) are ([a-z]+)/.exec(stem);
  if (tokens) {
    const [,total,count,colour] = tokens;
    assert(colour in palette && Number(count) <= Number(total), stem);
    return proportionalStrip([[0,Number(count)/Number(total),palette[colour]]], [[220,count+" "+colour+" tokens"]],
      total+" tokens altogether", `${count} of ${total} tokens are ${colour}.`);
  }
  const fair = /spinner has (\d+) equal-sized sectors/.exec(stem);
  assert(fair, stem);
  const count = Number(fair[1]);
  return canvas(spinner(count), `Fair spinner with ${count} equal sectors numbered from 1 to ${count}.`, { height: 258 });
}

function records(rows, colour) {
  const scale = Math.max(...rows.map(row => row.trials));
  let drawing = label(220, 27, "Recorded spins", 22);
  for (const [i,{name,hits,trials}] of rows.entries()) {
    const y = 49 + 63*i;
    assert(hits <= trials && trials > 0);
    drawing += label(68, y+18, name, 16) + track(126,y,265*trials/scale,22,hits/trials,palette[colour])
      + label(258,y+44,`${hits} ${colour} in ${trials} spins`,17);
  }
  return drawing;
}

function experiments(stem) {
  const jar = /jar holds (\d+) purple, (\d+) orange and (\d+) white tokens/.exec(stem);
  if (jar) return groups([["purple",+jar[1]],["orange",+jar[2]],["white",+jar[3]]], "Tokens in the jar",
    `The jar contains ${jar[1]} purple, ${jar[2]} orange and ${jar[3]} white tokens.`);
  const pupil = /gets blue (\d+) times in (\d+) trials/.exec(stem);
  if (pupil) {
    return canvas(records([{name:"Pupil",hits:+pupil[1],trials:+pupil[2]}],"blue"),
      `The blue part represents ${pupil[1]} recorded blue results out of ${pupil[2]} spins.`, { height: 115 });
  }
  const classes = /records (\d+) purple results in (\d+) spins.*records (\d+) purple results in (\d+) spins/.exec(stem);
  if (classes) {
    const [a,b,c,d] = classes.slice(1).map(Number);
    return canvas(records([{name:"Class 1",hits:a,trials:b},{name:"Class 2",hits:c,trials:d}],"purple"),
      `Class 1 recorded ${a} purple results in ${b} spins. Class 2 recorded ${c} purple results in ${d} spins. The bars use a common scale.`, { height: 178 });
  }
  const fair = /spinner has (\d+) equal sectors\. Of these, (\d+) are orange\. Leo gets orange (\d+) times in (\d+) spins\. Kim gets orange (\d+) times in (\d+) spins/.exec(stem);
  assert(fair, stem);
  const [count,orange,a,b,c,d] = fair.slice(1).map(Number);
  return canvas('<g transform="translate(73 0) scale(.67)">' + spinner(count,orange) + "</g>"
    + label(220, 177, orange+" orange sectors out of "+count, 16)
    + '<g transform="translate(0 187)">' + records([{name:"Leo",hits:a,trials:b},{name:"Kim",hits:c,trials:d}],"orange") + "</g>",
  `The spinner has ${orange} orange sectors among ${count} equal sectors. Leo recorded ${a} orange in ${b} spins. Kim recorded ${c} orange in ${d} spins.`, { height: 365 });
}

const builders = { "signed-integers": signedIntegers, "fraction-links": fractionLinks, "calculating-decimals": decimals,
  "calculating-fractions": calculatingFractions, "ratio-proportion": ratio, "probability-language": language, "probability-experiments": experiments };
const specs = [
  ["0862-s7-number-calculation","1.1.0","1.1.1"],
  ["0862-s7-fractions-ratio","1.3.0","1.3.1"],
  ["0862-s7-probability","1.1.0","1.1.1"],
];
function clarify(statement) {
  return statement.replace("It changes by 0.43 units.", "It rises by 0.43 units.")
    .replace("It changes by -0.8 units.", "It falls by 0.8 units.")
    .replaceAll("choosing a orange token", "choosing an orange token");
}

mkdirSync(assetRoot, { recursive: true });
const counts = {};
const editions = specs.map(([key, previousVersion, version]) => {
  const pack = contentPackage(key, previousVersion);
  const prompts = {}, assets = [];
  for (const question of pack.questions) {
    const builder = builders[question.lesson];
    if (!builder) continue;
    assert(!/<(?:img|svg)\b/.test(question.prompt_html), question.id);
    const html = clarify(question.prompt_html);
    const first = (html.startsWith("<p>") ? /^<p>(.*?)<\/p>/ : /<p>(.*?)<\/p>/).exec(html);
    assert(first, question.id);
    const figure = builder(first[1]);
    if (!figure) continue;
    const { svg, caption, height } = figure;
    const data = Buffer.from(svg);
    validatePackageSvg(data, width, height);
    const sha256 = createHash("sha256").update(data).digest("hex");
    const file_id = "pkg_number_" + sha256, path = assetRoot + "/" + sha256 + ".svg";
    writeFileSync(path, data);
    assets.push({ question_uid: question.id, role: "STATEMENT", file_id, path, sha256,
      size: data.length, width, height, mime: "image/svg+xml", caption });
    const diagram = `<figure><img src="/api/files/${file_id}" alt="${escape(caption)}" width="${width}" height="${height}"></figure>`;
    const at = html.startsWith("<p>") ? first[0].length : 0;
    prompts[question.id] = html.slice(0,at) + diagram + html.slice(at);
    counts[question.lesson] = (counts[question.lesson] ?? 0) + 1;
  }
  return { key, previousVersion, version, prompts, assets };
});
assert.deepEqual(counts, { "signed-integers": 44, "fraction-links": 48, "calculating-decimals": 44,
  "calculating-fractions": 34, "ratio-proportion": 56, "probability-language": 44, "probability-experiments": 48 });
writeFileSync(root + "/stage7-number-model-editions.json", JSON.stringify(editions, null, 2) + "\n");
console.log(JSON.stringify(counts));
