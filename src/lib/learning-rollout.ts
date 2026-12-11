export const mechanicsReaderSlug = "maths4u-9231-mechanics";

const readerCourses = new Set([mechanicsReaderSlug, "maths4u-9231-fp2", "maths4u-0862-stage-7"]);
const igcseReaderPackages = new Set([
  "0580-number-types", "0580-number-sets", "0580-number-powers", "0580-number-equivalent-forms", "0580-number-ordering",
  "0580-number-four-operations", "0580-number-indices",
  "0580-number-standard-form", "0580-number-estimation",
  "0580-number-limits-of-accuracy", "0580-number-ratio-proportion", "0580-number-rates",
  "0580-number-percentages", "0580-number-calculator", "0580-number-time",
  "0580-number-exponential-growth-decay", "0580-number-surds",
  "0580-algebra-introduction", "0580-algebraic-manipulation", "0580-algebraic-fractions", "0580-algebra-indices-ii", "0580-algebra-equations",
  "0580-algebra-inequalities", "0580-sequences", "0580-algebra-proportion", "0580-algebra-practical-graphs", "0580-algebra-graphs-functions",
  "0580-algebra-sketching-curves",
  "0580-differentiation",
  "0580-functions",
  "0580-coordinate-geometry",
  "0580-geometry",
  "0580-mensuration",
  "0580-trigonometry",
  "0580-transformations-vectors",
  "0580-probability",
  "0580-statistics",
]);
const energyReaderLessons = new Set(["orig_9709_m1_energy_work_done", "orig_9709_m1_energy_kinetic_potential_energy",
  "orig_9709_m1_energy_energy_principle", "orig_9709_m1_energy_power"]);

export function usesSharedCourseReader(slug: string, packageKey?: string, lessonId?: string) {
  return readerCourses.has(slug)
    || (slug === "maths4u-0580" && packageKey !== undefined && igcseReaderPackages.has(packageKey))
    || (slug === "maths4u-0580" && packageKey === "0580-number-money"
      && (lessonId === undefined || lessonId === "igcse-0580-money-totals-and-change" || lessonId === "igcse-0580-money-exchange-rates"))
    || (slug === "maths4u-9709-p3" && (
      packageKey === "9709-p3-algebra" || packageKey === "9709-p3-logarithms" || packageKey === "9709-p3-trigonometry" ||
      packageKey === "9709-p3-differentiation" || packageKey === "9709-p3-integration" || packageKey === "9709-p3-numerical-methods" ||
      packageKey === "9709-p3-algebra-extensions" || packageKey === "9709-p3-vectors" || packageKey === "9709-p3-differential-equations" ||
      packageKey === "9709-p3-complex-numbers"))
    || (slug === "maths4u-9709-s1" && (packageKey === "9709-s1-representation" || packageKey === "9709-s1-central-tendency" ||
      packageKey === "9709-s1-variation" || packageKey === "9709-s1-probability" || packageKey === "9709-s1-counting" ||
      packageKey === "9709-s1-distributions" || packageKey === "9709-s1-binomial-geometric" || packageKey === "9709-s1-normal"))
    || (slug === "maths4u-9231-fp1" && packageKey === "9231-fp1-polar")
    || (slug === "maths4u-9709-m1" && (packageKey === "9709-m1-kinematics" ||
      packageKey === "9709-m1-forces-and-equilibrium" || packageKey === "9709-m1-newtons-laws" ||
      packageKey === "9709-m1-momentum" ||
      packageKey === "9709-m1-energy-work-power" && lessonId !== undefined && energyReaderLessons.has(lessonId)))
    || (slug === "maths4u-9709-p1" && (
      packageKey === "9709-p1-quadratics" || packageKey === "9709-p1-functions" ||
      packageKey === "9709-p1-coordinate-geometry" || packageKey === "9709-p1-circular-measure" ||
      packageKey === "9709-p1-trigonometry" || packageKey === "9709-p1-series" ||
      packageKey === "9709-p1-binomial-expansion" || packageKey === "9709-p1-differentiation" ||
      packageKey === "9709-p1-integration"
    ));
}
