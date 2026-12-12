import {assessmentChapters} from "./night-assessment-index";
import type { StaffStudyAssessment } from "./study-lesson-model";

type AddmathsAssessmentChapter = {
  anchor: string;
  packageKey: string;
  version: string;
  panelId: string;
  protectedForm?: boolean;
  courseTitle?: string;
  questionsPerPage?: number;
  pageSizes?: number[];
  calculatorInstruction?: string;
  load: () => Promise<{ default: StaffStudyAssessment[] }>;
};

export const addmathsStaffAssessments = new Map<string, AddmathsAssessmentChapter>([
  ["learning/addmaths-quadratics-assessments", {
    anchor: "addmaths-0606-quadratics-simultaneous-quadratic-roots",
    packageKey: "0606-quadratics-simultaneous",
    version: "1.6.0",
    panelId: "quadratics-assessments",
    load: () => import("../../content/original/0606/quadratics-codex-assessments.json"),
  }],
  ["learning/addmaths-polynomials-assessments", {
    anchor: "addmaths-0606-factors-polynomials-operations",
    packageKey: "0606-factors-polynomials",
    version: "1.3.0",
    panelId: "polynomials-assessments",
    load: () => import("../../content/original/0606/polynomials-codex-assessments.json"),
  }],
  ["learning/addmaths-equations-assessments", {
    anchor: "addmaths-0606-equations-inequalities-graphs-linear-modulus-equations",
    packageKey: "0606-equations-inequalities-graphs",
    version: "1.4.0",
    panelId: "equations-assessments",
    questionsPerPage: 2,
    load: () => import("../../content/original/0606/equations-codex-assessments.json"),
  }],
  ["learning/addmaths-logarithms-assessments", {
    anchor: "addmaths-0606-logs-bases-and-powers",
    packageKey: "0606-logarithms-exponentials",
    version: "1.3.0",
    panelId: "logarithms-assessments",
    questionsPerPage: 2,
    calculatorInstruction: "Work without a calculator for questions 1–4. You may use a calculator for questions 5–8.",
    load: () => import("../../content/original/0606/logarithms-codex-assessments.json"),
  }],
  ["learning/addmaths-lines-assessments", {
    anchor: "addmaths-0606-lines-distance-midpoint-gradient",
    packageKey: "0606-straight-line-graphs",
    version: "1.2.0",
    panelId: "lines-assessments",
    pageSizes: [2, 2, 1, 2],
    calculatorInstruction: "Work without a calculator for questions 1–4. You may use a calculator for questions 5–7.",
    load: () => import("../../content/original/0606/lines-codex-assessments.json"),
  }],
  ["learning/addmaths-circles-assessments", {
    anchor: "addmaths-0606-circles-equations-of-circles",
    packageKey: "0606-coordinate-circle",
    version: "1.1.0",
    panelId: "circles-assessments",
    pageSizes: [2, 2, 2, 1],
    calculatorInstruction: "Work without a calculator for questions 1–4. You may use a calculator for questions 5–7. Use labelled axes for sketches.",
    load: () => import("../../content/original/0606/circles-codex-assessments.json"),
  }],
  ["learning/addmaths-circular-measure-assessments", {
    anchor: "addmaths-0606-circular-angles-in-radians",
    packageKey: "0606-circular-measure",
    version: "1.1.0",
    panelId: "circular-measure-assessments",
    pageSizes: [2, 1, 1, 1, 1, 1],
    calculatorInstruction: "Work without a calculator for questions 1–4. You may use a calculator for questions 5–7. Give exact values unless rounding is requested.",
    load: () => import("../../content/original/0606/circular-measure-codex-assessments.json"),
  }],
  ["learning/addmaths-trigonometry-assessments", {
    anchor: "addmaths-0606-trig-exact-values",
    packageKey: "0606-trigonometry",
    version: "1.1.0",
    panelId: "addmaths-trigonometry-assessments",
    pageSizes: [1, 1, 1, 3, 1, 1, 1, 1, 2],
    calculatorInstruction: "Work without a calculator for questions 1–6. You may use a calculator for questions 7–12.",
    load: () => import("../../content/original/0606/trig-codex-assessments.json"),
  }],
  ["learning/addmaths-counting-assessments", {
    anchor: "addmaths-0606-count-factorial-notation",
    packageKey: "0606-permutations-combinations",
    version: "1.1.0",
    panelId: "addmaths-counting-assessments",
    pageSizes: [2, 2, 1, 2, 2],
    calculatorInstruction: "Work without a calculator for questions 1–5. You may use a calculator for questions 6–9.",
    load: () => import("../../content/original/0606/counting-codex-assessments.json"),
  }],
]);

for(const chapter of assessmentChapters){
  const {anchor,packageKey,version}=chapter;
  addmathsStaffAssessments.set("learning/"+packageKey+"-assessments",{
    anchor,packageKey,version,panelId:"staff-assessments",protectedForm:true,questionsPerPage:2,
    ...(packageKey.startsWith("9231-") && {courseTitle:"Maths4U · Further Pure Mathematics "+(packageKey.includes("fp1")?"1":"2")+" · 9231",
      calculatorInstruction:"Show all working. You may use a permitted scientific calculator and MF19."}),
    ...(packageKey==="0606-series" && {calculatorInstruction:"Work without a calculator for questions 1–4. A calculator is allowed for questions 5–8."}),
    load:async()=>{
      if (packageKey.startsWith("9231-")) {
        const {furtherAssessments}=await import("./further-staff-papers");
        return {default:furtherAssessments(packageKey)};
      }
      const papers:Record<string,StaffStudyAssessment[]>=(await import("../../content/original/0606/night-staff.json")).default;
      return {default:papers[packageKey]};
    }
  });
}
