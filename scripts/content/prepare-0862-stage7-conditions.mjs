// Generate the Stage 7 condition corrections, artwork and import manifests.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { arc, canvas, escape, label, line, polygon, ray, squareMark, width } from "./0862-geometry-svg.mjs";
import { validatePackageSvg } from "../../src/lib/content-package-svg.ts";

const content = "content/original/0862";
const assetFolder = content + "/condition-svg";
const publicFolder = "/assets/study/0862/stage-7";
mkdirSync(assetFolder, { recursive: true });

const pack = (key, previousVersion, version, lessons) => ({
  key: "0862-s7-" + key, previousVersion, version,
  lessons: lessons.map(lesson => "lower-0862-s7-" + lesson), questions: [], assets: [],
});
const algebra = pack("algebra", "1.1.0", "1.1.1", ["algebra-basics", "formulas", "equations-inequalities"]);
const shape = pack("shape-measure", "1.1.3", "1.1.4", ["polygons-symmetry", "shapes-lines", "area", "solids-volume", "views-surface", "angle-reasoning"]);
const thinking = pack("mathematical-thinking", "1.1.0", "1.1.1", ["explain-with-models"]);
const id = (lesson, family, index) => `lower-0862-s7-${lesson}-${family}-${index}`;
const p = text => "<p>" + text + "</p>";
const math = expression => "\\(" + expression + "\\)";
const degrees = value => math(value + String.raw`^{\circ}`);
const parts = (...items) => '<ol type="a" class="parts">'
  + items.map(item => '<li>' + p(item) + '<span class="marks">[2]</span></li>').join("") + "</ol>";
const step = (letter, text) => p("<strong>(" + letter + ")</strong> " + text);
const criteria = (letter, method, accuracy) => ({
  label: letter,
  marking_criteria: [
    { code: "M1", marks: 1, description_html: p(method) },
    { code: "A1", marks: 1, description_html: p(accuracy) },
  ],
});
const figure = (src, caption, height) =>
  `<figure><img src="${src}" alt="${escape(caption)}" width="${width}" height="${height}"></figure>`;

function statementFigure(edition, uid, drawing) {
  const { svg, caption, height } = drawing;
  const data = Buffer.from(svg);
  validatePackageSvg(data, width, height);
  const sha256 = createHash("sha256").update(data).digest("hex");
  const file_id = "pkg_condition_" + sha256;
  const path = assetFolder + "/" + sha256 + ".svg";
  writeFileSync(path, data);
  edition.assets.push({
    question_uid: uid, file_id, path, sha256, size: data.length, width, height, mime: "image/svg+xml", role: "STATEMENT", caption,
  });
  return figure("/api/files/" + file_id, caption, height);
}

function ribbonDiagram(count, remainder, total, proportional = false) {
  const left = 40, right = 400;
  const split = proportional ? left + (right - left) * (total - remainder) / total : 290;
  const top = 88, bottom = 142;
  const pieceWidth = (split - left) / count;
  let drawing = polygon([[left, top], [split, top], [split, bottom], [left, bottom]])
    + polygon([[split, top], [right, top], [right, bottom], [split, bottom]], "#fff");
  for (let i = 0; i < count; i++) {
    const x = left + i * pieceWidth;
    if (i) drawing += line([x, top], [x, bottom]);
    drawing += label(x + pieceWidth / 2, 122, "x cm", 17);
  }
  drawing += line([left, 61], [right, 61]) + line([left, 55], [left, 69]) + line([right, 55], [right, 69]);
  drawing += label(220, 43, "Original length: " + total + " cm", 20)
    + label((split + right) / 2, 121, remainder + " cm", 19)
    + label((left + split) / 2, 169, count + " equal pieces", 17)
    + label(proportional ? 395 : 345, 169, "Ribbon left", 17);
  return canvas(drawing, `A ${total} cm ribbon with ${count} equal pieces of x cm and ${remainder} cm left.`, { height: 193 });
}

const extraPiece = [[3, 10, 28], [4, 8, 29], [3, 12, 8], [4, 9, 34]];
const checkEquation = [[3, 15, 43], [4, 12, 44], [5, 10, 45], [3, 16, 46]];
for (const [family, cases] of [["E01", extraPiece], ["E04", checkEquation]]) {
  for (const [index, [count, x, remainder]] of cases.entries()) {
    const uid = id("equations-inequalities", family, index);
    const total = count * x + remainder;
    const equation = `${count}x+${remainder}=${total}`;
    const wrongModel = `${count}(x+${remainder})=${total}`;
    const wrongTotal = count * (x + remainder);
    const enough = remainder >= x;
    const difference = Math.abs(remainder - x);
    const comparison = enough ? "Yes. She will have " + difference + " cm left." : "No. She needs " + difference + " cm more ribbon.";
    const modelExplanation = `The model adds the ${remainder} cm remainder ${count} times. With x = ${x}, the left side gives ${wrongTotal} cm.`;
    const questionB = family === "E01"
      ? "Mina needs one more piece of the same length. Can she cut it from the ribbon left? Give the length left after the cut or the extra length she needs."
      : `Leo writes ${math(wrongModel)}. Explain what he has counted more than once. Use your value of x to find the length his model gives.`;
    const solutionB = family === "E01"
      ? (enough ? `There is enough ribbon left because ${remainder} ≥ ${x}. Subtract ${x} from ${remainder} to get ${difference} cm left.`
        : `There is too little ribbon left because ${remainder} &lt; ${x}. Subtract ${remainder} from ${x} to find the shortage of ${difference} cm.`)
      : modelExplanation;
    const markingB = family === "E01"
      ? criteria("b", "Compare the length left with x, or calculate the signed difference to decide whether the piece will fit.", comparison)
      : criteria("b", `Explain that the model counts the ${remainder} cm remainder inside every group. The ribbon has only one remainder.`, `Substitution into Leo’s model gives ${wrongTotal} cm.`);
    const prompt = p(`Mina has ${total} cm of ribbon. She cuts ${count} equal pieces and has ${remainder} cm left. Each piece is x cm long.`)
      + statementFigure(algebra, uid, ribbonDiagram(count, remainder, total))
      + parts("Write an equation for x and find the length of one piece.", questionB);
    algebra.questions.push({
      id: uid, prompt_html: prompt, hint_html: p("Identify the length of all the pieces together. The remainder is counted once in the original length."),
      answer_html: step("a", `${math(equation)}, so ${math("x=" + x)} cm.`) + step("b", family === "E01" ? comparison : modelExplanation),
      solution_html: step("a", `The ${count} equal pieces have total length ${math(count + "x")} cm. Add the remainder to get ${math(equation)}.`)
        + p(`Subtract ${remainder} from both sides. Then divide by ${count} to get x = ${x}, so one piece is ${x} cm long.`)
        + step("b", solutionB),
      parts: [criteria("a", `Form ${math(equation)} or an equivalent equation.`, `One piece is ${x} cm long.`), markingB],
    });
  }
}

function angleDiagram(given) {
  const centre = [220, 139];
  const e = ray(centre, 122, given), f = ray(centre, 122, given + 180);
  const drawing = line([68, 139], [372, 139]) + line([220, 38], [220, 240]) + line(f, e)
    + squareMark(centre, 1, 1)
    + arc(centre, 49, 0, given, given + "°", 75)
    + arc(centre, 49, given, 90, "x°", 79)
    + arc(centre, 49, 180, given + 180, "y°", 75)
    + label(53, 146, "A") + label(388, 146, "B") + label(220, 27, "C") + label(220, 262, "D")
    + label(e[0] + 13, e[1] + 2, "E") + label(f[0] - 14, f[1] + 11, "F") + label(203, 122, "O", 17);
  return canvas(drawing, `Straight lines AB, CD and EF meet at O. AB is horizontal and CD is vertical. E is above and to the right of O. Angle BOE is ${given}°. Angle EOC is x°. Angle AOF is y°.`, { height: 280 });
}

function angleContent(given, image) {
  const missing = 90 - given;
  return {
    question: p("Three straight lines AB, CD and EF meet at O. AB and CD are perpendicular.")
      + p(`Angle BOE is ${degrees(given)}. Angle EOC is ${degrees("x")} and angle AOF is ${degrees("y")}.`)
      + image + parts("Find x. Show how you used the right angle.", "Find y. Name the angle fact you used."),
    steps: [
      step("a", "Angle BOC is a right angle, so BOE and EOC add up to 90°."),
      p(`${math("x=90-" + given + "=" + missing)}. Angle EOC is ${degrees(missing)}.`),
      step("b", `At the crossing of AB and EF, angles BOE and AOF are vertically opposite. They are equal, so y = ${given}.`),
    ],
    answer: step("a", degrees(missing) + ".") + step("b", degrees(given) + ". Vertically opposite angles are equal."),
    hint: p("Use the right angle from OB to OC for x. For y, focus on the crossing of AB and EF."),
    marks: [
      criteria("a", "Use BOE + EOC = 90° and subtract the given angle from 90°.", `Angle EOC is ${degrees(missing)}.`),
      criteria("b", "State or use the fact that vertically opposite angles at one crossing are equal.", `Angle AOF is ${degrees(given)}.`),
    ],
  };
}
for (const [index, given] of [36, 37, 38, 39].entries()) {
  const uid = id("angle-reasoning", "E04", index);
  const result = angleContent(given, statementFigure(shape, uid, angleDiagram(given)));
  shape.questions.push({ id: uid, prompt_html: result.question, hint_html: result.hint, answer_html: result.answer, solution_html: result.steps.join(""), parts: result.marks });
}
let revisionFigure = "";
const examples = [55, 56].map((given, index) => {
  const { svg, caption, height } = angleDiagram(given);
  const path = publicFolder + "/conditions-right-angle-" + given + ".svg";
  validatePackageSvg(Buffer.from(svg), width, height);
  writeFileSync("public" + path, svg);
  const image = figure(path, caption, height);
  if (given === 55) revisionFigure = image;
  const result = angleContent(given, image);
  return { index: 6 + index, question: result.question, solution: result.steps };
});

for (const [index, pairs] of [17, 18, 19, 20].entries()) {
  const count = 2 * pairs + 1, other = 47 + 2 * index, otherPairs = (other - 1) / 2;
  const odd = "Each pair has two mugs, so all the pairs together give an even number. One extra mug makes the total odd.";
  thinking.questions.push({
    id: id("explain-with-models", "E03", index),
    prompt_html: p(`A shelf holds ${pairs} pairs of mugs and one mug on its own.`) + parts(
      "How many mugs are on the shelf?",
      "The number of pairs can change. There is always one mug on its own. Explain why the total is always odd.",
      `Another shelf has ${other} mugs arranged in the same way, with exactly one mug on its own. How many pairs are on that shelf?`,
    ),
    answer_html: step("a", count + " mugs.") + step("b", odd) + step("c", otherPairs + " pairs."),
    hint_html: p("Count two mugs in every pair. Then count the mug on its own."),
    solution_html: step("a", `${math("2\\times" + pairs + "+1=" + count)} mugs.`)
      + step("b", odd) + step("c", `Set aside the one mug on its own. Divide the remaining ${other - 1} mugs by 2 to get ${otherPairs} pairs.`),
    parts: [
      criteria("a", "Double the number of pairs and add one.", count + " mugs."),
      criteria("b", "Explain why groups of two give an even total.", "Explain why adding exactly one mug gives an odd total."),
      criteria("c", "Subtract one from the total and divide by two.", otherPairs + " pairs."),
    ],
  });
}

const ribbonCorrection = pack("algebra", "1.1.1", "1.1.2", ["algebra-basics", "formulas", "equations-inequalities"]);
const shortRibbon = algebra.questions.find(question => question.id === id("equations-inequalities", "E01", 2));
const [count, piece, remainder] = extraPiece[2];
const drawing = statementFigure(ribbonCorrection, shortRibbon.id, ribbonDiagram(count, remainder, count * piece + remainder, true));
ribbonCorrection.questions.push({ ...shortRibbon, prompt_html: shortRibbon.prompt_html.replace(/<figure>.*?<\/figure>/, drawing) });

assert.deepEqual([algebra, shape, thinking, ribbonCorrection].map(edition => edition.questions.length), [8, 4, 4, 1]);
writeFileSync(content + "/stage7-condition-editions.json", JSON.stringify({ editions: [algebra, shape, thinking, ribbonCorrection], examples, revisionFigure }, null, 2) + "\n");
