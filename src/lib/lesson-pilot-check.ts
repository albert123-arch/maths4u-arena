import { checkExact, type ExactField } from "./exact-answer";
import { normalId, rootsId } from "./lesson-pilots";

type Entry = [type: "set" | "number", value: string, hint: string, explanation: string];
const questions: Record<string, Record<string, Entry>> = {
  [normalId]: {
    sd: ["number", "5", "The second parameter is the variance. Take its positive square root.", "The variance is 25, so the standard deviation is 5."],
    z: ["number", "3/2", "How far is 84 above the mean? Divide by the standard deviation, not the variance.", "The difference is 12 g, or 1.5 standard deviations."],
    mass: ["number", "0.0668", "The table gives the area to the left. The required tail is smaller than one half.", "Subtract 0.9332 from 1 to obtain 0.0668."],
    interval: ["number", "0.5328", "Convert both limits to z-scores. Subtract the smaller cumulative area from the larger one.", "The limits give −0.5 and 1. The area is 0.8413 − 0.3085 = 0.5328."],
    cutoff: ["number", "43.8", "Use the 90th percentile. Multiply its z-score by 3 and add the mean before rounding.", "The cutoff is 40 + 3 × 1.2816, which rounds to 43.8 minutes."],
  },
  [rootsId]: {
    zero: ["set", "{-9,0}", "Factor out 2x. Set each factor equal to zero.", "The factors are 2x and x + 9. Both −9 and 0 work."],
    monic: ["set", "{-4,3}", "Find two integers with product −12 and sum 1. Reverse their signs to get the roots.", "The factors x + 4 and x − 3 give −4 and 3."],
    split: ["set", "{-3,4}", "Multiply the leading coefficient by the constant. The pair must add to 1.", "Split the middle term into 4x and −3x."],
    factors: ["set", "{-2/3,1/2}", "Group the four terms in pairs, then look for the common bracket.", "The factors are 3x + 2 and 2x − 1."],
    exact: ["set", "{1-sqrt(6)/2,1+sqrt(6)/2}", "Use both signs. The discriminant is 24. Keep the square root exact.", "Subtract and add half the square root of 6 to 1."],
    touch: ["number", "9", "One repeated root means the discriminant is zero. Use b = −6.", "The discriminant is 36 − 4m, so m = 9. The curve touches the axis at x = 3."],
    width: ["number", "6", "Both algebraic roots need checking against the requirement that the width is positive.", "The algebra gives 0 or 6. A width of 0 cannot make a rectangle."],
  },
};

export type PilotResponse = { correct: boolean; feedback: string };
export function checkPilotStep(lessonId: string, key: string, value: string): PilotResponse | undefined {
  const entries = questions[lessonId];
  if (!Object.hasOwn(questions,lessonId) || !Object.hasOwn(entries,key)) return;
  const [type,expected,hint,explanation] = entries[key];
  const field: ExactField = { type, expected, key, label: type === "set" ? "All values" : "Answer" };
  try {
    if (checkExact(field,value)) return { correct:true, feedback:"Correct. "+explanation };
    if (key==="zero" && checkExact({...field,expected:"{-9}"},value))
      return {correct:false, feedback:"Which value would be lost by dividing by x? Try it in the original equation."};
    if (key==="mass" && checkExact({...field,expected:"0.9332"},value))
      return {correct:false,feedback:"That is the left tail. Which part of the unit area is still missing?"};
  } catch {
    return {correct:false, feedback:type==="set" ? "Use a comma between values. Type square roots as sqrt(6)." : "Enter a number or fraction without units."};
  }
  return { correct:false, feedback:hint };
}
