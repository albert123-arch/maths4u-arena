export type NormalLab = "areas" | "inverse" | "counts" | "correction" | "mixed";

export function normalCdf(z: number) {
  if (z === 0) return .5;
  // The A&S 7.1.26 approximation to erf keeps errors below 8e-8 in the CDF.
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + .3275911 * x);
  const tail = (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - .284496736) * t + .254829592) * t)
    * Math.exp(-x * x) / 2;
  return z < 0 ? tail : 1 - tail;
}

export function normalQuantile(p: number) {
  if (!(p > 0 && p < 1)) return NaN;
  if (p === .5) return 0;
  let lo = -8, hi = 8;
  for (let i = 0; i < 42; i++) {
    const mid = (lo + hi) / 2;
    if (normalCdf(mid) < p) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

type Model = { title: string; context: string; parameter: string; min: number; max: number; initial: number;
  run: (value: number) => { mu: number; sd: number; cutoff: number; readings: [string, number][] } };

export const normalLabs: Record<NormalLab, Model> = {
  areas: {
    title: "Follow the lower tail", context: "The mean is 46 and the standard deviation is 8. Move the boundary of the lower tail.",
    parameter: "Measurement cutoff", min: 25, max: 67, initial: 39,
    run(cutoff) {
      const z = (cutoff - 46) / 8;
      return { mu: 46, sd: 8, cutoff, readings: [["Standardised boundary", z], ["Lower-tail area", normalCdf(z)]] };
    },
  },
  inverse: {
    title: "Find the measurement at a percentile", context: "The mean is 160 and the standard deviation is 7. Select a left-tail area.",
    parameter: "Left-tail percentage", min: 5, max: 95, initial: 20,
    run(value) {
      const z = normalQuantile(value / 100);
      const cutoff = 160 + 7 * z;
      return { mu: 160, sd: 7, cutoff, readings: [["Standard normal quantile", z], ["Measurement cutoff", cutoff]] };
    },
  },
  counts: {
    title: "Estimate how many deliveries qualify", context: "Delivery times have mean 110 minutes and standard deviation 7 minutes. Estimate the count below the cutoff in 420 observations.",
    parameter: "Delivery cutoff (minutes)", min: 91, max: 129, initial: 99,
    run(cutoff) {
      const p = normalCdf((cutoff - 110) / 7);
      return { mu: 110, sd: 7, cutoff, readings: [["Single delivery probability", p], ["Estimated count", Math.round(420 * p)]] };
    },
  },
  correction: {
    title: "Move the continuity-corrected boundary", context: "X has binomial parameters n = 90 and p = 0.4. Choose a whole-number threshold for the event X less than that threshold.",
    parameter: "Strict count threshold", min: 22, max: 50, initial: 33,
    run(threshold) {
      const cutoff = threshold - .5;
      const sd = Math.sqrt(21.6);
      return { mu: 36, sd, cutoff, readings: [["Last included count", threshold - 1], ["Corrected cutoff", cutoff],
        ["Normal approximation", normalCdf((cutoff - 36) / sd)]] };
    },
  },
  mixed: {
    title: "Move from a normal measurement to a binomial count",
    context: "Packet masses have mean 250 g and standard deviation 8 g. Compare the chance one of them is below the cutoff with the chance exactly two of twelve qualify.",
    parameter: "Packet mass cutoff (g)", min: 226, max: 274, initial: 240,
    run(cutoff) {
      const p = normalCdf((cutoff - 250) / 8);
      return { mu: 250, sd: 8, cutoff, readings: [["One packet qualifies", p], ["Exactly two qualify", 66 * p * p * (1 - p) ** 10]] };
    },
  },
};
