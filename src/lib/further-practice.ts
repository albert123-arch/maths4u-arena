/** Stable, public identifiers only. Solutions remain in the server-side bank. */
export const furtherPractice = new Map<string, { version:string; core:string[]; written:string }>([
  ["fp1_series_mixed", { version:"1.2.3", core:["M4U-9231-SER-V2-L07-P01","arena-series-endpoint","arena-series-cancellation"], written:"arena-series-error-bound" }],
  ["fp1_matrices_plane_maps", { version:"1.2.3", core:["arena-map-reflection","arena-map-order","arena-map-preimage"], written:"further-matrices-transfer-0" }],
  ["fp2_complex_roots", { version:"1.2.1", core:["M4U-9231-CPX-V2-L02-P01","M4U-9231-CPX-V2-L02-P02","M4U-9231-CPX-V2-L02-P03"], written:"further-complex-transfer-0" }],
]);

const contrastingCore = new Map<string,string[]>([
  ["fp1_series_power_sums",["M4U-9231-SER-V2-L01-P01","arena-fp1-weight","arena-fp1-offset"]],
  ["fp1_series_patterns",["M4U-9231-SER-V2-L02-P01","arena-fp1-blocks","arena-fp1-skips"]],
  ["fp1_series_finite_sums",["M4U-9231-SER-V2-L03-P01","arena-fp1-interval","arena-fp1-count"]],
  ["fp1_series_differences",["M4U-9231-SER-V2-L04-P01","arena-fp1-survive","arena-fp1-missing"]],
  ["fp1_series_advanced_differences",["M4U-9231-SER-V2-L05-P01","arena-fp1-radical","arena-fp1-recover"]],
  ["fp1_series_convergence",["M4U-9231-SER-V2-L06-P01","arena-fp1-strict","arena-fp1-drift"]],
  ["fp1_matrices_operations",["M4U-9231-MAT-V1-L01-P01","M4U-9231-MAT-V1-L01-P03","arena-fp1-dimensions"]],
  ["fp1_matrices_determinants",["M4U-9231-MAT-V1-L02-P01","arena-fp1-flat","arena-fp1-area"]],
  ["fp1_matrices_inverses",["M4U-9231-MAT-V1-L03-P01","M4U-9231-MAT-V1-L03-P03","arena-fp1-test"]],
  ["fp1_matrices_composition",["M4U-9231-MAT-V1-L07-P01","M4U-9231-MAT-V1-L07-P03","arena-fp1-undo"]],
  ["fp1_matrices_fixed_points",["M4U-9231-MAT-V1-L08-P01","M4U-9231-MAT-V1-L08-P03","arena-fp1-compare"]],
  ["fp1_matrices_invariants",["M4U-9231-MAT-V1-L09-P01","arena-fp1-vertical","arena-fp1-intercept"]],
  ["fp1_matrices_mixed",["M4U-9231-MAT-V1-L10-P01","arena-fp1-basis","arena-fp1-axis"]],
]);

export function purePractice(lesson:string, version:string) {
  const core=contrastingCore.get(lesson);
  if(version==="1.2.3" && core) return {version,core,written:""};
  if(version==="1.2.2" && lesson.startsWith("fp1_")) return furtherPractice.get(lesson);
  const plan = furtherPractice.get(lesson);
  return plan?.version === version ? plan : undefined;
}
