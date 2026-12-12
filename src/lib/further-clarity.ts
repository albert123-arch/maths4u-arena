import type { ContentPackage } from "./content-package-schema";

type Question = ContentPackage["questions"][number];

export const furtherClarityCounts: Record<string, number> = {
  "9231-fp1-roots": 2, "9231-fp1-summation": 1, "9231-fp1-matrices1": 8,
  "9231-fp1-polar": 2, "9231-fp1-induction": 6, "9231-fp2-complex": 5,
  "9231-fp2-ode": 8, "9231-fp2-differentiation": 4,
};

const titles: Record<string,string> = {
  "m4u-9231-fp2-06-018-v1": "A second-order equation in time",
  "m4u-9231-fp2-06-054-v1": "An exponential forcing term",
  "m4u_9231_fp1_ss_4107_v1": "A finite sum",
};

// Only the new version is edited. Field identities and expected results stay intact.
export function clarifyFurtherQuestion(q: Question): Question[] {
  const id = q.id.replace(/^M4U-9231-/, "");
  const prompt = q.prompt_html;
  if (/^RPE-V3-L08-[PV]02$/.test(id)) return [{ ...q,
    prompt_html: prompt.replace("the equation with roots", "a cubic equation in \\(y\\) whose roots are")
      .replace("rac1{r+1}", "\\frac{1}{r+1}"),
    hint_html: "<p>Can the denominator vanish? Make \\(r\\) the subject of \\(y=\\frac{1}{r+1}\\).</p>",
    solution_html: q.solution_html.replace("Check the old polynomial at \\(-1\\), then substitute",
      "At \\(-1\\) the original polynomial has value " + (id.endsWith("P02") ? 5 : 6) +
      ", so the denominator cannot vanish at a root. Substitute") }];
  if (/^MAT-V1-L03-[PV]0[13]$/.test(id)) return [{ ...q,
    prompt_html: prompt.replace(", showing the determinant and cofactor transpose for order 3.", ". Show your determinant and give the entries of the inverse exactly.") }];
  if (/^POL-V1-L02-[PV]03$/.test(id)) return [{ ...q,
    prompt_html: prompt.replace("\\)\\(=0", "=0").replace("Give K and an interval tracing the circle once.",
      "Take \\(r\\ge 0\\) and \\(-\\pi\\le\\theta\\le\\pi\\). Give \\(K\\) and the closed interval that traces the circle once.") }];
  if (/^IND-V2-L04-[PV]0[123]$/.test(id)) return [{ ...q,
    prompt_html: prompt.replace(/(u_\{n\+1\}=)(.*?)(?=\\\))/, (_, prefix, rhs: string) => prefix + rhs.replace(/\bu\b/g, "u_n"))
      .replace("Conjecture and prove the formula.", "Find \\(u_1\\) and \\(u_2\\). Suggest a formula for \\(u_n\\) and prove it by induction.") }];
  if (/^ODE-V2-L01-[PV]02$/.test(id)) return [{ ...q,
    prompt_html: prompt.replace("\\frac{C}{x}^k", "\\frac{C}{x^k}") }];
  if (/^CPX-V2-L04-[PV]03$/.test(id)) return [{ ...q,
    prompt_html: prompt.replace("State all root angles, their sum and product.",
      "Write each root as \\(x=\\tan\\theta\\). Give the three angles you use, then find the sum and product of the three values of \\(x\\).") }];
  if (id === "CPX-V2-L02-P02") return [{ ...q,
    prompt_html: prompt.replace("State the common modulus and number of values.",
      "Write the arguments as \\(a+\\frac{2k\\pi}{3}\\) for \\(k=0,1,2\\). Choose \\(-\\frac{\\pi}{3}\\le a<\\frac{\\pi}{3}\\). Give the common modulus, \\(a\\) and the number of distinct roots.") }];
  if (/^CPX-V2-L04-[PV]01$/.test(id)) return [{ ...q,
    prompt_html: prompt + "<p>Write your proof on paper. The three boxes check numerical results only.</p>",
    parts: q.parts.map(part => ({ ...part, marking_criteria: part.marking_criteria.map((mark, i) => i ? mark : {
      ...mark, guidance_html: "<p>For the written proof, check that the three cosine values are distinct, satisfy the equation and exhaust the roots of a cubic. A numerical count alone does not demonstrate this.</p>",
    }) })) }];
  if (/^further-ode-transfer-[0-3]$/.test(id)) return [{ ...q,
    title: "An oscillation with two initial conditions", solution_html: q.solution_html +
      "<p>The value at zero fixes the cosine coefficient. Without the initial derivative, the sine coefficient remains free.</p>" }];
  if (/^further-matrices-transfer-[0-3]$/.test(id)) return [{ ...q, title: "A triangle under a linear map" }];
  if (/^further-maclaurin-transfer-[0-3]$/.test(id)) return [{ ...q,
    title: "A cubic approximation and derivatives at zero",
    prompt_html: prompt.replace(/e\^\((\d)x\)\\cos\((\d)x\)/, (_, a, b) =>
      "e^{" + (a === "1" ? "" : a) + "x}\\cos(" + (b === "1" ? "" : b) + "x)") }];
  return Object.hasOwn(titles,id) ? [{ ...q, title:titles[id] }] : [];
}
