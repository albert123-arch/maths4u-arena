/** Stable, public identifiers only. Solutions remain in the server-side bank. */
export const furtherPractice = new Map<string, { version:string; core:string[]; written:string }>([
  ["fp1_series_mixed", { version:"1.2.2", core:["M4U-9231-SER-V2-L07-P01","arena-series-endpoint","arena-series-cancellation"], written:"arena-series-error-bound" }],
  ["fp1_matrices_plane_maps", { version:"1.2.2", core:["arena-map-reflection","arena-map-order","arena-map-preimage"], written:"further-matrices-transfer-0" }],
  ["fp2_complex_roots", { version:"1.2.1", core:["M4U-9231-CPX-V2-L02-P01","M4U-9231-CPX-V2-L02-P02","M4U-9231-CPX-V2-L02-P03"], written:"further-complex-transfer-0" }],
]);

export function purePractice(lesson:string, version:string) {
  const plan = furtherPractice.get(lesson);
  return plan?.version === version ? plan : undefined;
}
