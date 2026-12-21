import { checkExact } from "./exact-answer";
import type { ConeField, ConeResponse } from "./cone-lesson";

const tasks = {
  open: [65, "cm²", "The open end has no circular panel. Use the slant height of the cone."],
  closed: [90, "cm²", "Which extra piece would seal the circular end?"],
  capacity: [96, "cm³", "Use the perpendicular height and compare with the volume of a matching cylinder."],
  coating: [135, "cm²", "Which length becomes the radius of the sector?"],
  height: [9, "cm", "Multiply the volume by three, then divide by the area of the base."],
} as const;

// These are ungraded teaching checks. Keep the keys out of the lesson DTO and
// never submit an attempt, a study checkpoint or a mark to a learner account.
export function checkConeStep(id: string, raw: string): ConeResponse | undefined {
  const key = id.slice("cone-pilot-".length) as ConeField;
  if (!id.startsWith("cone-pilot-") || !Object.hasOwn(tasks, key)) return;
  const [n, unit, hint] = tasks[key];
  const value = raw.trim();
  const dimension = /cm\s*(?:\^?([23])|([²³]))?$/i.exec(value);
  const power = dimension?.[1] || (dimension?.[2] === "²" ? "2" : dimension?.[2] === "³" ? "3" : "1");
  if (dimension && power !== (unit === "cm" ? "1" : unit === "cm²" ? "2" : "3"))
    return { correct: false, feedback: "Are you measuring a length, covering a surface or filling a space? Check the units." };

  function matches(expected: number, pi: boolean) {
    try {
      return checkExact({ type: "number", label: "Answer", key: "result", expected: String(expected) + (pi ? "pi" : ""),
        igcse_format: { kind: "mensuration-value", notation: pi ? "pi" : "number", unit } }, value);
    } catch { return false; }
  }
  const exact = matches(n, unit !== "cm");
  const rounded = (key === "capacity" || key === "coating") && matches(Math.round(n * Math.PI), false);
  if (exact || rounded) return { correct: true, feedback: "Correct. " + ({
    open: "Only the curved sheet is needed.",
    closed: "The circular base adds 25π cm².",
    capacity: "The perpendicular height is 8 cm. The capacity is 96π cm³, about 302 cm³.",
    coating: "The sector has radius 15 cm. Its area is 135π cm², about 424 cm².",
    height: "Three times the volume divided by the base area gives 9 cm.",
  })[key] };
  if (key === "capacity") {
    if (matches(120, true) || matches(377, false))
      return { correct: false, feedback: "Which segment meets the base at a right angle? The slant height is 10 cm." };
    if (matches(288, true) || matches(905, false))
      return { correct: false, feedback: "What fraction of the matching cylinder does one full cone fill?" };
  }
  return { correct: false, feedback: hint };
}
