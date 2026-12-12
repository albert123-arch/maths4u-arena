// Only routing information is shared with the browser. The forms stay on the server.
export const assessmentChapters=[
  {"packageKey":"9231-fp1-roots","anchor":"fp1_roots_coefficients","version":"1.2.1","title":"Roots of polynomial equations"},
  {"packageKey":"9231-fp1-rational","anchor":"fp1_rational_introduction","version":"1.2.0","title":"Rational functions"},
  {"packageKey":"9231-fp1-summation","anchor":"fp1_series_power_sums","version":"1.2.3","title":"Summation of series"},
  {"packageKey":"9231-fp1-matrices1","anchor":"fp1_matrices_operations","version":"1.2.3","title":"Matrices 1"},
  {"packageKey":"9231-fp1-polar","anchor":"fp1_polar_coordinates","version":"1.2.1","title":"Polar coordinates"},
  {"packageKey":"9231-fp1-vectors","anchor":"fp1_vectors_fundamentals","version":"1.2.0","title":"Vectors"},
  {"packageKey":"9231-fp1-induction","anchor":"fp1_induction_principle","version":"1.2.1","title":"Proof by induction"},
  {"packageKey":"9231-fp2-hyperbolic","anchor":"fp2_hyperbolic_exponential","version":"1.2.0","title":"Hyperbolic functions"},
  {"packageKey":"9231-fp2-matrices2","anchor":"fp2_matrices2_systems","version":"1.2.0","title":"Matrices 2"},
  {"packageKey":"9231-fp2-differentiation","anchor":"fp2_differentiation_implicit","version":"1.2.1","title":"Differentiation"},
  {"packageKey":"9231-fp2-integration","anchor":"fp2_integration_hyperbolic","version":"1.2.0","title":"Integration"},
  {"packageKey":"9231-fp2-complex","anchor":"fp2_complex_powers","version":"1.2.1","title":"Complex numbers"},
  {"packageKey":"9231-fp2-ode","anchor":"fp2_ode_first","version":"1.2.1","title":"Differential equations"},
  {"packageKey":"0606-series","anchor":"addmaths-0606-series-pascal-binomial","version":"1.1.0","title":"Series"},
  {"packageKey":"0606-differentiation-1","anchor":"addmaths-0606-d1-gradient","version":"1.1.0","title":"Calculus: Differentiation 1"},
  {"packageKey":"0606-differentiation-2","anchor":"addmaths-0606-d2-exponential","version":"1.1.0","title":"Calculus: Differentiation 2"},
  {"packageKey":"0606-integration","anchor":"addmaths-0606-int-reverse","version":"1.1.0","title":"Calculus: Integration"},
  {"packageKey":"0606-kinematics","anchor":"addmaths-0606-kinematic-derivatives","version":"1.1.0","title":"Kinematics"},
] as const;

export function assessmentChapter(id:string,version:string) {
  return assessmentChapters.find(chapter=>chapter.anchor===id && chapter.version===version);
}
