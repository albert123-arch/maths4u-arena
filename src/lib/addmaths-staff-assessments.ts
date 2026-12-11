export const addmathsStaffAssessments = new Map([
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
]);
