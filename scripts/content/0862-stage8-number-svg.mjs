import assert from "node:assert/strict";
import { blue, light, shade, width, label, line, dot, polygon, canvas, arrow } from "./0862-geometry-svg.mjs";
import { rectangle, track, countBlocks, fractionLabel, signed } from "./0862-stage7-number-svg.mjs";
import { tableRows } from "./0862-data-svg.mjs";

const gold = "#f6dfac", green = "#b9dfc9", white = "#fff";
const heading = text => label(width / 2, 28, text, 21);
const maths = text => [...text.matchAll(/\\\((.*?)\\\)/g)].map(([, math]) => math);
const simple = text => signed(text.replaceAll("\\times", " × ").replaceAll("\\div", " ÷ ")
  .replaceAll(/\^(\d)/g, (_, n) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(n)]).replaceAll("-", "−"));
const sayFraction = ([n, d]) => `${n} over ${d}`;
const parseFraction = value => {
  const match = /^(?:(-?\d+)\\,)?(-?)\\frac\{(\d+)\}\{(\d+)\}$/.exec(value);
  if (!match) {
    assert(/^\d+$/.test(value), value);
    return [Number(value), 1];
  }
  const [, whole, negative, top, bottom] = match;
  return [(negative ? -1 : 1) * Number(top) + Number(whole ?? 0) * Number(bottom), Number(bottom)];
};

function flow(nodes, connectors, caption, title) {
  const left = 31, right = 409;
  let drawing = heading(title);
  for (const [index, [name, value]] of nodes.entries()) {
    const y = 44 + index * 98;
    drawing += rectangle(left, y, right - left, 55, index ? white : light)
      + label(128, y + 34, name, 17) + label(323, y + 34, value, 20);
    if (index) drawing += line([220, y - 41], [220, y - 4])
      + polygon([[214, y - 12], [226, y - 12], [220, y - 4]], shade)
      + (connectors[index - 1] ? label(295, y - 18, connectors[index - 1], 17) : "");
  }
  return canvas(drawing, caption, { height: 113 + (nodes.length - 1) * 98 });
}

function readingScale(value, step, unit, title = "Measurement") {
  const low = Math.floor(Number(value) / step + 1e-8) * step, high = low + step;
  const places = Math.max(0, Math.round(-Math.log10(step)));
  const x = 51 + 338 * (Number(value) - low) / step;
  const draw = heading(title) + line([51, 99], [389, 99]);
  const ticks = Array.from({ length: 11 }, (_, i) => {
    const px = 51 + 33.8 * i;
    return line([px, i % 5 ? 94 : 89], [px, i % 5 ? 104 : 109], { weight: 1.6 });
  }).join("");
  return canvas(draw + ticks + dot([x, 99], 5) + line([x, 75], [x, 94], { weight: 1.5 })
    + label(220, 62, `${value} ${unit}`, 21)
    + label(51, 134, low.toFixed(places), 17) + label(389, 134, high.toFixed(places), 17),
  `${title} of ${value} ${unit} on a scale from ${low.toFixed(places)} to ${high.toFixed(places)}.`, { height: 153 });
}

function placeValue(stem, html) {
  const values = maths(stem);
  if (stem.includes("÷") || stem.includes("shows a length")) {
    const source = /÷\s*\\\(([\d.]+)\\\)/.exec(html);
    assert(source, html);
    const operation = `÷ ${source[1]}`;
    return flow([["Given value", values[0]], ["New value", "?"]], [operation],
      `Start with ${values[0]}. ${operation}. The new value is unfilled.`, "Follow the change in value");
  }
  const caliper = /caliper reads ([\d.]+) cm/.exec(stem);
  if (caliper || stem.includes("printed label")) {
    const value = caliper?.[1] ?? values[0];
    const target = /\b([123]) (?:significant figure|decimal place)/.exec(html);
    const step = target?.[0].includes("decimal") ? 10 ** -Number(target[1]) : 10 ** (Math.floor(Math.log10(Number(value))) + 1 - Number(target?.[1] ?? 2));
    return readingScale(value, step, "cm", caliper ? "Digital caliper reading" : "Printed measurement");
  }
  assert.equal(values.length, 2, stem);
  const whole = Math.trunc(Math.max(...values.map(Number)));
  const start = whole - 1;
  const x = value => 45 + 350 * (value - start);
  let drawing = heading("Compare negative readings") + line([45, 86], [395, 86]);
  for (let i = 0; i <= 10; i++) drawing += line([45 + i * 35, 81], [45 + i * 35, 92], { weight: 1.5 });
  drawing += label(45, 114, signed(start), 17) + label(395, 114, signed(whole), 17);
  for (const [i, value] of values.entries()) {
    const px = x(Number(value)), y = i ? 147 : 61;
    drawing += dot([px, 86], 4) + line([px, 90 - (i ? 0 : 8)], [px, y + (i ? -19 : 5)], { weight: 1.3 }) + label(px, y, signed(value), 18);
  }
  return canvas(drawing, `Number line from ${start} to ${whole}, with both readings ${values.join(" and ")} marked.`, { height: 165 });
}

function factorBlocks(base, a, b, operation) {
  const gap = Math.min(41, 277 / Math.max(a,b));
  const row = (power, y, fill) => Array.from({ length: power }, (_, i) => rectangle(130 + gap * i, y, gap - 4, 28, fill)
    + label(130 + gap * i + (gap - 4) / 2, y + 20, base, 16)).join("");
  return canvas(heading("Groups of equal factors") + label(77, 68, simple(`${base}^${a}`), 21) + row(a, 48, light)
    + label(77, 110, simple(`${base}^${b}`), 21) + row(b, 90, gold)
    + label(220, 146, operation === "times" ? "Multiply the two groups" : "Divide the two groups", 17),
  `Two rows show ${a} and ${b} factors of ${base}.`, { height: 164 });
}

function operationPanels(items, caption) {
  return canvas(heading("Read each operation before calculating") + items.map(([name, value], i) =>
    rectangle(38, 49 + 51 * i, 364, 40, i % 2 ? gold : light)
    + label(128, 75 + 51 * i, name, 17) + label(309, 75 + 51 * i, value, 18)).join(""), caption,
  { height: 53 + items.length * 51 });
}

function integers(stem) {
  const moves = /Each move lowers a marker by (\d+) points\. A game counts (\d+) moves/.exec(stem);
  if (moves) return countBlocks(+moves[2], "Move", "−" + moves[1] + " points", `${moves[2]} moves, losing ${moves[1]} points on each move. The overall change is not shown.`);
  const values = maths(stem);
  const order = /^(\d+)\+2\\times\((\d+)\^2-3\)$/.exec(values[0]);
  if (order) return operationPanels([["Inside the brackets", `${order[2]}² − 3`], ["Outside", `× 2, then + ${order[1]}`]],
    `Inside the brackets is ${order[2]} squared minus 3. Multiply the bracket by 2 and add ${order[1]}. No values have been calculated.`);
  const power = /^(\d+)\^(\d+)\\(times|div)\s*\1\^(\d+)$/.exec(values[0]);
  if (power) return factorBlocks(+power[1], +power[2], +power[4], power[3]);
  if (stem.includes("One card")) return operationPanels([["Square target", signed(values[0])], ["Cube target", signed(values[1])]],
    `The given square target is ${values[0]}. The given cube target is ${values[1]}.`);
  if (stem.startsWith("Estimate")) return operationPanels([["Dividend", "−398"], ["Divisor", "−8"]], "Both the dividend, minus 398, and the divisor, minus 8, are negative.");
  assert(stem.includes("\\sqrt"), stem);
  return operationPanels([["Bracket", "(√64 − 10)²"], ["Product", "∛27 × 4"], ["Combine", "First − second"]],
    "The expression subtracts the product of cube root 27 and 4 from the squared bracket. Neither part has been evaluated.");
}

function factors(stem) {
  const pack = /(\d+) wooden counters and (\d+) card squares/.exec(stem);
  if (pack) return canvas(heading("Build identical packs") + `<circle cx="82" cy="66" r="14" fill="${shade}" stroke="${blue}" stroke-width="2"/>`
    + rectangle(69, 104, 26, 26, gold) + label(191, 72, `${pack[1]} wooden counters`, 18)
    + label(191, 123, `${pack[2]} card squares`, 18) + line([291, 88], [328, 88]) + arrow(321, 88)
    + rectangle(330, 56, 79, 69, white) + label(369, 82, "?", 25) + label(369, 109, "packs", 17),
  `Use all ${pack[1]} counters and ${pack[2]} squares. The identical pack count is blank.`, { height: 152 });
  const bells = /ring every (\d+) minutes and every (\d+) minutes/.exec(stem);
  if (bells) {
    const x = t => 69 + 318 * t / Math.max(+bells[1], +bells[2]);
    let drawing = heading("Both bells start together") + line([69, 50], [69, 134], { dash: true });
    for (const [index, n] of bells.slice(1).entries()) {
      const y = 76 + 49 * index;
      drawing += line([69, y], [400, y], { weight: 1.6 }) + arrow(400, y)
        + dot([69, y]) + dot([x(+n), y]) + label(215, y - 12, "Every " + n + " min", 17);
    }
    return canvas(drawing + label(69, 154, "Opening", 17), `Both bells ring at opening. The first repeats every ${bells[1]} minutes and the second every ${bells[2]} minutes. Only the first repeat of each is marked.`, { height: 177 });
  }
  const values = maths(stem);
  if (values.length) return canvas(heading("Number families") + rectangle(35, 42, 370, 127, light)
    + label(220, 67, "Rational numbers", 19) + rectangle(82, 78, 276, 79, shade)
    + label(220, 105, "Integers", 19) + rectangle(144, 116, 152, 31, gold) + label(220, 138, "Natural numbers", 17)
    + label(220, 201, "Place the given values in the smallest set", 17),
    "Natural numbers are inside the integers, which are inside the rational numbers. The given values are not placed.", { height: 218 });
  const inputs = [...stem.matchAll(/\b\d+\b/g)].map(match => match[0]);
  assert(inputs.length, stem);
  return canvas(heading("Start a factor tree") + inputs.map((n, index) => {
    const x = inputs.length === 1 ? 220 : 122 + 196 * index;
    return rectangle(x - 33, 44, 66, 35, light) + label(x, 68, n, 19)
      + line([x, 79], [x - 38, 119]) + line([x, 79], [x + 38, 119])
      + rectangle(x - 64, 119, 52, 36, white) + rectangle(x + 12, 119, 52, 36, white);
  }).join(""), `Blank first branches of factor trees for ${inputs.join(" and ")}.`, { height: 174 });
}

function amountBars(amounts, title) {
  // Every bar uses the same scale within the diagram, including mixed amounts.
  const max = Math.max(...amounts.map(({value: [n,d]}) => n / d));
  let drawing = heading(title);
  for (const [index, {name, value: [n,d], decimal, mixed}] of amounts.entries()) {
    const width = 286, y = 65 + 90 * index, left = 108;
    drawing += label(246, y - 12, name, 17) + track(left, y, width, 22, n / d / max, index ? gold : shade);
    drawing += decimal || d === 1 ? label(55, y + 17, decimal ?? n, 17) : fractionLabel(57, y + 10, [mixed ? n % d : n, d], 15);
    if (mixed) drawing += label(28, y + 15, Math.floor(n / d), 17);
    for (let whole = 1; whole < max; whole++) drawing += line([left + width * whole / max, y], [left + width * whole / max, y + 22], { weight: .8 });
  }
  return canvas(drawing, `Bars with a common scale. ${amounts.map(({name,value,decimal,mixed}) => {
    const [n,d] = value;
    return `${name}: ${decimal ?? (d === 1 ? n : mixed ? `${Math.floor(n/d)} and ${sayFraction([n%d,d])}` : sayFraction(value))}`;
  }).join(". ")}.`,
    { height: 105 + (amounts.length - 1) * 90 });
}

function fractions(stem) {
  const values = maths(stem);
  const recurring = /(\d+)\.\\overline\{(\d)\}/.exec(values[0]);
  if (recurring) {
    const [, whole, repeat] = recurring;
    const digits = [whole, ".", repeat, repeat, repeat, repeat, "…"];
    return canvas(heading("The digit repeats") + digits.map((digit,i) => rectangle(36 + 53*i, 52, 49, 42, i >= 2 && i < 6 ? gold : white)
      + label(60.5 + 53*i, 81, digit, 23)).join("") + line([145, 105], [349, 105]) + label(247, 135, "Same digit keeps repeating", 17),
    `The digits start ${whole}.${repeat.repeat(4)}. The digit ${repeat} continues without end.`, { height: 152 });
  }
  assert(values.length >= 2, stem);
  const names = stem.includes("potting mix") ? ["In the bag (kg)", "Needed (kg)"]
    : stem.includes("oats") ? ["One batch (cups)", "Small measuring cup (cups)"] : ["First value", "Second value"];
  const amounts = values.slice(0, 2).map((source, i) => {
    const decimal = /^\d+\.\d+$/.test(source) ? source : undefined;
    const denominator = decimal ? 10 ** decimal.split(".")[1].length : 1;
    return { name: names[i], decimal, mixed: source.includes("\\,"),
      value: decimal ? [Math.round(Number(decimal) * denominator), denominator] : parseFraction(source) };
  });
  return amountBars(amounts, "Compare on the same scale");
}

function dimensions(panels) {
  return canvas(heading(panels.length === 1 ? "Use the given dimensions" : "Compare the given dimensions") + panels.map(([name,w,h], i) => {
    const y = 55 + 119 * i;
    return rectangle(87, y, 237, 62, i ? gold : light) + label(205, y + 37, name, 18)
      + line([87,y + 71],[324,y + 71],{ weight:1.2 }) + line([87,y+67],[87,y+75],{ weight:1.2 })
      + line([324,y+67],[324,y+75],{ weight:1.2 }) + label(205, y + 94, `${w} m`, 19)
      + line([335,y],[335,y+62],{ weight:1.2 }) + line([331,y],[339,y],{ weight:1.2 })
      + line([331,y+62],[339,y+62],{ weight:1.2 }) + label(378, y + 37, `${h} m`, 19);
  }).join(""), panels.map(([name,w,h]) => `${name}: ${w} metres by ${h} metres.`).join(" "), { height: 184 + 119 * (panels.length - 1), schematic:true });
}

function decimals(stem) {
  const values = maths(stem);
  if (/rectangle|board is|Slab A/.test(stem)) return dimensions(values.length === 4
    ? [["Slab A", ...values.slice(0,2)], ["Slab B", ...values.slice(2)]] : [["Length × width", ...values]]);
  if (/tube contains|litres of juice|a cable/.test(stem)) {
    if (stem.includes("cable")) return canvas(heading("Compare the two lengths")
      + label(220,65,`Required length: at least ${values[0]} m`,18) + line([50,83],[390,83],{ weight:5 })
      + label(220,121,`One piece: ${values[1]} m`,18) + line([50,139],[50 + 340 * Number(values[1])/Number(values[0]),139],{ weight:5 }),
    `The whole length needed is at least ${values[0]} metres. The shorter line is one piece of ${values[1]} metres.`, { height:161 });
    return canvas(heading("How many full containers?")
      + polygon([[74,56],[171,56],[162,163],[83,163]],shade)
      + polygon([[251,87],[351,87],[337,163],[265,163]],light)
      + line([176,112],[241,112]) + arrow(240,112)
      + label(124,117,`${values[0]} L`,20) + label(301,135,`${values[1]} L`,20)
      + label(123,190,"Total liquid",17) + label(304,190,"One full container",17),
    `There are ${values[0]} litres in total and ${values[1]} litres in one full container.`, { height:222, schematic:true });
  }
  const sale = /starts with a price of £(\d+).*raises the price by (\d+)%.*reduces the new price by (\d+)%/.exec(stem);
  if (sale) return flow([["Original price", "£" + sale[1]], ["After rise", "?"], ["After reduction", "?"]], ["+" + sale[2] + "%", "−" + sale[3] + "%"],
    `Start at £${sale[1]}, increase by ${sale[2]} per cent and reduce the new price by ${sale[3]} per cent. Both new prices are blank.`, "Two successive price changes");
  const change = /price of ([\d.]+) credits (increases|decreases) by (\d+)%/.exec(stem);
  if (change || stem.includes("coat costing")) {
    const [value, direction, share] = change?.slice(1) ?? [values[0], "decreases", values[1].replace("\\%", "")];
    const delta = (direction === "increases" ? "+" : "−") + share + "%";
    return flow([["Original price", value + " credits"], ["New price", "?"]], [delta],
      `Original price ${value} credits. Apply a change of ${delta}. The new price is blank.`, "Change from the original price");
  }
  if (stem.includes("model kit")) return operationPanels([["Model kit", values[0] + " → " + values[1]], ["Book", values[2] + " → " + values[3]]],
    `The model kit falls from ${values[0]} to ${values[1]} credits. The book falls from ${values[2]} to ${values[3]} credits.`);
  const expression = /^(\d+\.\d+)\\times\(([-+.\d()]+)\)$/.exec(values[0]);
  if (expression) return operationPanels([["Inside the brackets", simple(expression[2])], ["Scale by", expression[1]]],
    `Work with ${simple(expression[2])} inside the brackets before scaling by ${expression[1]}.`);
  const mental = /^(\d*\.?\d+)(?:\\times)?\(([-+.\d]+)\)$/.exec(values[0]);
  if (mental) return operationPanels([["Inside the brackets", simple(mental[2])], ["Scale by", mental[1]]],
    `Simplify ${simple(mental[2])} before scaling by ${mental[1]}.`);
  assert.equal(values[0], "12\\times0.49", stem);
  return canvas(heading("Compare nearby multipliers") + line([65, 89], [375, 89]) + dot([220, 89]) + dot([375, 89])
    + label(65, 124, "0.48", 17) + label(220, 124, "0.49", 17) + label(375, 124, "0.50", 17),
  "The number line marks 0.49 one hundredth below 0.50.", { height: 147 });
}

function partsBar(parts, title, caption, names = ["First", "Second", "Third"]) {
  const size = 331 / parts.reduce((sum,n) => sum+n, 0);
  const fills = names[0] === "Red" ? ["#efa7a1", shade, white] : [light, gold, green];
  let x = 54, drawing = heading(title);
  for (const [i, n] of parts.entries()) {
    for (let j = 0; j < n; j++) drawing += rectangle(x + j * size, 62, size, 29, fills[i]);
    drawing += label(220, 124 + i * 26, `${names[i]}: ${n} equal ${n===1 ? "part" : "parts"}`, 17);
    x += n * size;
  }
  return canvas(drawing, caption, { height: 117 + parts.length * 26 });
}

function ratio(stem, html) {
  const values = maths(stem);
  if (/red cord|yellow ribbon/.test(stem)) {
    const red = stem.includes("red cord"), [n,d] = red ? parseFraction(values[0]) : [Number(values[0]),1];
    const centimetres = /(?:blue cord|green ribbon) is (?:\\\()?([\d.]+)(?:\\\))? cm/.exec(stem);
    assert(centimetres, stem);
    const a = n / d * 100, b = Number(centimetres[1]);
    const [left,right] = red ? ["Red cord", "Blue cord"] : ["Yellow ribbon", "Green ribbon"];
    const fills = red ? ["#efa7a1", shade] : [gold, green];
    return canvas(heading("Lengths on a common scale") + [a,b].map((v,i) => {
      const y = 63 + 60*i;
      return rectangle(61, y, 314 * v / Math.max(a,b), 12, fills[i])
        + label(220, y - 9, i ? `${right}: ${b} cm` : `${left}: ${d === 1 ? n : `${n}/${d}`} m`, 18);
    }).join(""), `Both lengths start at the same point. ${left}: ${d === 1 ? n : sayFraction([n,d])} m. ${right}: ${b} cm.`, { height: 156 });
  }
  const sharing = /share .* in the ratio \\\((\d+):(\d+)(?::(\d+))?\\\)/.exec(stem);
  if (sharing) {
    const parts = sharing.slice(1).filter(Boolean).map(Number);
    const title = /share (?:\\\()?([\d]+)(?:\\\))? (tokens|badges)/.exec(stem);
    const names = parts.length === 2 ? ["Dan", "Sam"] : undefined;
    return partsBar(parts, title ? `${title[1]} ${title[2]} to share` : "Split the whole into equal parts",
      `${title ? `${title[1]} ${title[2]} in all. ` : ""}The given ratio is ${parts.join(" to ")}.`, names);
  }
  if (stem.includes("identical notebooks")) {
    const [,count,cost] = /(\d+) identical notebooks is (\d+) credits/.exec(stem);
    return partsBar([+count], `${count} notebooks cost ${cost} credits`,
      `There are ${count} equal notebook prices. They total ${cost} credits.`, ["Total"]);
  }
  if (stem.includes("Mix A uses")) return operationPanels([["Mix A", `${values[0]} : ${values[1]} mL`], ["Mix B", `${values[2]} : ${values[3]} mL`]],
    "Both labels give concentrate first and water second. The two recipes are not simplified.");
  if (stem.includes("need") && stem.includes("rice")) return flow([["Four people", values[0]+" g"], ["Six people", "? g"]], ["Same rate"],
    `Four people need ${values[0]} grams. The amount for six people is blank.`, "Scale the recipe");
  if (stem.includes("hire plans")) return operationPanels(tableRows(html).map(([h,a,b]) => [`${h} ${h === "1" ? "hour" : "hours"}`, `A: ${a}    B: ${b}`]),
    "Costs for plan A and plan B at the same three times. Decide which rate stays constant.");
  if (stem.startsWith("Pack A uses")) {
    const a = [...stem.matchAll(/([\d.]+) (kg|g) of (?:blue|white) clay/g)].map(([,n,unit]) => n+" "+unit);
    return operationPanels([["Pack A", a.slice(0,2).join("  +  ")], ["Pack B", a.slice(2).join("  +  ")]], "The blue amount comes first in each pack. Keep track of kilograms and grams.");
  }
  const clay = /Noor weighs ([\d.]+) kg of orange clay and (\d+) g of blue clay/.exec(stem);
  if (clay) return operationPanels([["Orange clay", clay[1] + " kg"], ["Blue clay", clay[2] + " g"]],
    `The measured masses are ${clay[1]} kilograms of orange clay and ${clay[2]} grams of blue clay.`);
  const design = /ratio (\d+):(\d+):(\d+).*more than ([\d.]+) kg and less than ([\d.]+) kg/.exec(stem);
  if (design) {
    const [,red,blue,white,low,high] = design;
    return partsBar([+red,+blue,+white], `Each pack: ${low} kg < mass < ${high} kg`,
      `Each pack has ratio ${red} red to ${blue} blue to ${white} white. Its total mass is between ${low} and ${high} kilograms, excluding both limits.`, ["Red", "Blue", "White"]);
  }
  const tiles = /uses ([\d.]+) kg of clay to make (\d+) identical tiles/.exec(stem);
  const target = /another (\d+) tiles/.exec(html);
  assert(tiles && target, stem);
  return flow([[`${tiles[2]} identical tiles`, tiles[1] + " kg"], [`${target[1]} identical tiles`, "? kg"]], ["Same tile mass"],
    `${tiles[2]} identical tiles use ${tiles[1]} kilograms. The amount needed for ${target[1]} is blank.`, "Use equal amounts per tile");
}

export { placeValue, integers, factors, fractions, decimals, ratio };
