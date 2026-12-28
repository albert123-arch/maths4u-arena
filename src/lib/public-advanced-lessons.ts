import {normalPilot,rootsPilot} from "./lesson-pilots";

type Paper="p1"|"s1";
export type AdvancedLesson={
  programme:"9709";paper:Paper;section:string;name:string;
  path:string;id:string;anchor:"show";topic:string;
};

export const advancedLessons:AdvancedLesson[]=[
  {programme:"9709",paper:"p1",section:"1.2",name:"Completing the square and sketching",
    path:"/lessons/9709/p1/completing-the-square-and-sketching",id:"p1Square",anchor:"show",topic:"orig_quadratics_completing_square"},
  {programme:"9709",paper:"p1",section:"1.3",name:"Discriminant and repeated roots",
    path:"/lessons/9709/p1/discriminant-and-repeated-roots",id:"p1Discriminant",anchor:"show",topic:"orig_quadratics_roots"},
  {programme:"9709",paper:"p1",section:"1.4",name:"Quadratic equations and inequalities",
    path:"/lessons/9709/p1/quadratic-equations-and-inequalities",id:"p1Inequalities",anchor:"show",topic:"orig_quadratics_inequalities"},
  {programme:"9709",paper:"p1",section:"1.5",name:"Linear and quadratic simultaneous equations",
    path:"/lessons/9709/p1/linear-and-quadratic-simultaneous-equations",id:"p1Simultaneous",anchor:"show",topic:"orig_quadratics_simultaneous"},
  {programme:"9709",paper:"p1",section:"1.6",name:"Quadratics in disguise",
    path:"/lessons/9709/p1/quadratics-in-disguise",id:"p1Disguised",anchor:"show",topic:"orig_quadratics_factorisation"},
  {programme:"9709",paper:"p1",section:"2.1",name:"Functions, domain and range",
    path:"/lessons/9709/p1/functions-domain-and-range",id:"p1Mappings",anchor:"show",topic:"orig_functions_inverse"},
  {programme:"9709",paper:"p1",section:"2.2",name:"Composite functions and their domains",
    path:"/lessons/9709/p1/composite-functions-and-their-domains",id:"p1Composite",anchor:"show",topic:"orig_functions_composite"},
  {programme:"9709",paper:"p1",section:"2.3",name:"Restricted domains and inverse branches",
    path:"/lessons/9709/p1/restricted-domains-and-inverse-branches",id:"p1Branches",anchor:"show",topic:"orig_functions_restricted_inverse"},
  {programme:"9709",paper:"p1",section:"2.4",name:"Graphs of functions and inverses",
    path:"/lessons/9709/p1/graphs-of-functions-and-inverses",id:"p1Mirrors",anchor:"show",topic:"orig_functions_inverse_graphs"},
  {programme:"9709",paper:"p1",section:"2.5",name:"Translations, reflections and stretches",
    path:"/lessons/9709/p1/translations-reflections-and-stretches",id:"p1Transformations",anchor:"show",topic:"orig_functions_transformations"},
  {programme:"9709",paper:"p1",section:"3.1",name:"Straight-line equations, intercepts and intersections",
    path:"/lessons/9709/p1/straight-line-equations-intercepts-and-intersections",id:"p1Straights",anchor:"show",topic:"orig_coordinate_geometry_straight_lines"},
  {programme:"9709",paper:"p1",section:"3.2",name:"Distances, midpoints and diameter geometry",
    path:"/lessons/9709/p1/distances-midpoints-and-diameter-geometry",id:"p1Distances",anchor:"show",topic:"orig_coordinate_geometry_distance_midpoint"},
  {programme:"9709",paper:"p1",section:"3.3",name:"Parallel, perpendicular and exceptional lines",
    path:"/lessons/9709/p1/parallel-perpendicular-and-exceptional-lines",id:"p1Directions",anchor:"show",topic:"orig_coordinate_geometry_parallel_perpendicular"},
  {programme:"9709",paper:"p1",section:"3.4",name:"Circle equations, centres and tangents",
    path:"/lessons/9709/p1/circle-equations-centres-and-tangents",id:"p1Circles",anchor:"show",topic:"orig_coordinate_geometry_circles"},
  {programme:"9709",paper:"p1",section:"3.5",name:"Line–circle intersections, chords and tangency",
    path:"/lessons/9709/p1/line-circle-intersections-chords-and-tangency",id:"p1Chords",anchor:"show",topic:"orig_coordinate_geometry_line_circle"},
  {programme:"9709",paper:"p1",section:"3.6",name:"Graph intersections and parameters",
    path:"/lessons/9709/p1/graph-intersections-and-parameters",id:"p1Crossings",anchor:"show",topic:"orig_coordinate_geometry_straight_lines"},
  {programme:"9709",paper:"p1",section:"4.1",name:"Radians, degrees and complete rotations",
    path:"/lessons/9709/p1/radians-degrees-and-complete-rotations",id:"p1Radians",anchor:"show",topic:"orig_circular_measure_radians"},
  {programme:"9709",paper:"p1",section:"4.2",name:"Arc length, sector perimeter and rolling distance",
    path:"/lessons/9709/p1/arc-length-sector-perimeter-and-rolling-distance",id:"p1Arcs",anchor:"show",topic:"orig_circular_measure_arc_length"},
  {programme:"9709",paper:"p1",section:"4.3",name:"Sector area and reconstruction",
    path:"/lessons/9709/p1/sector-area-and-reconstruction",id:"p1SectorArea",anchor:"show",topic:"orig_circular_measure_sector_area"},
  {programme:"9709",paper:"p1",section:"4.4",name:"Chords, triangles and circular segments",
    path:"/lessons/9709/p1/chords-triangles-and-circular-segments",id:"p1Segments",anchor:"show",topic:"orig_circular_measure_segments"},
  {programme:"9709",paper:"p1",section:"4.5",name:"Composite boundaries, overlaps and modelling",
    path:"/lessons/9709/p1/composite-boundaries-overlaps-and-modelling",id:"p1Composites",anchor:"show",topic:"orig_circular_measure_composite_sectors"},
  {programme:"9709",paper:"p1",section:"5.1",name:"Exact ratios, quadrants and principal inverse values",
    path:"/lessons/9709/p1/exact-ratios-quadrants-and-principal-inverse-values",id:"p1ExactRatios",anchor:"show",topic:"orig_trigonometry_ratios"},
  {programme:"9709",paper:"p1",section:"5.2",name:"Trigonometric graphs, periods and transformations",
    path:"/lessons/9709/p1/trigonometric-graphs-periods-and-transformations",id:"p1TrigGraphs",anchor:"show",topic:"orig_trigonometry_graphs"},
  {programme:"9709",paper:"p1",section:"5.3",name:"Identities, algebra and valid domains",
    path:"/lessons/9709/p1/identities-algebra-and-valid-domains",id:"p1Identities",anchor:"show",topic:"orig_trigonometry_identities"},
  {programme:"9709",paper:"p1",section:"5.4",name:"All solutions on a stated interval",
    path:"/lessons/9709/p1/all-solutions-on-a-stated-interval",id:"p1Intervals",anchor:"show",topic:"orig_trigonometry_equations"},
  {programme:"9709",paper:"p1",section:"5.5",name:"Trigonometric quadratics and complete angle sets",
    path:"/lessons/9709/p1/trigonometric-quadratics-and-complete-angle-sets",id:"p1TrigQuadratics",anchor:"show",topic:"orig_trigonometry_quadratic_equations"},
  {programme:"9709",paper:"p1",section:"6.1",name:"Arithmetic progressions, terms, sums and integer indices",
    path:"/lessons/9709/p1/arithmetic-progressions-terms-sums-and-integer-indices",id:"p1Arithmetic",anchor:"show",topic:"orig_series_arithmetic"},
  {programme:"9709",paper:"p1",section:"6.2",name:"Geometric progressions, finite sums and convergence",
    path:"/lessons/9709/p1/geometric-progressions-finite-sums-and-convergence",id:"p1Geometric",anchor:"show",topic:"orig_series_geometric"},
  {programme:"9709",paper:"p1",section:"6.3",name:"Arithmetic conditions, parameters and linked progressions",
    path:"/lessons/9709/p1/arithmetic-conditions-parameters-and-linked-progressions",id:"p1ApConditions",anchor:"show",topic:"orig_series_trig_arithmetic"},
  {programme:"9709",paper:"p1",section:"6.4",name:"Geometric conditions, signs and valid domains",
    path:"/lessons/9709/p1/geometric-conditions-signs-and-valid-domains",id:"p1GpConditions",anchor:"show",topic:"orig_series_trig_geometric"},
  {programme:"9709",paper:"p1",section:"6.5",name:"Series models, timing, accumulation and linked progressions",
    path:"/lessons/9709/p1/series-models-timing-accumulation-and-linked-progressions",id:"p1SeriesModels",anchor:"show",topic:"orig_series_applications"},
  {programme:"9709",paper:"p1",section:"6.6",name:"Finite binomial expansions, signs and substitutions",
    path:"/lessons/9709/p1/finite-binomial-expansions-signs-and-substitutions",id:"p1Binomial",anchor:"show",topic:"orig_binomial_expansion_expansion"},
  {programme:"9709",paper:"p1",section:"6.7",name:"The general term, index bounds and Laurent powers",
    path:"/lessons/9709/p1/the-general-term-index-bounds-and-laurent-powers",id:"p1GeneralTerm",anchor:"show",topic:"orig_binomial_expansion_general_term"},
  {programme:"9709",paper:"p1",section:"6.8",name:"Coefficients in products, missing powers and parity",
    path:"/lessons/9709/p1/coefficients-in-products-missing-powers-and-parity",id:"p1BinomialProducts",anchor:"show",topic:"orig_binomial_expansion_products"},
  {programme:"9709",paper:"p1",section:"6.9",name:"Unknown constants, exponents and complete cases",
    path:"/lessons/9709/p1/unknown-constants-exponents-and-complete-cases",id:"p1BinomialParameters",anchor:"show",topic:"orig_binomial_expansion_parameters"},
  {programme:"9709",paper:"p1",section:"6.10",name:"Approximations, remainders and coupled coefficient models",
    path:"/lessons/9709/p1/approximations-remainders-and-coupled-coefficient-models",id:"p1BinomialApproximations",anchor:"show",topic:"orig_binomial_expansion_approximations"},
  {programme:"9709",paper:"p1",section:"7.1",name:"Derivatives, rational powers and the chain rule",
    path:"/lessons/9709/p1/derivatives-rational-powers-and-the-chain-rule",id:"p1Derivatives",anchor:"show",topic:"orig_differentiation_derivatives"},
  {programme:"9709",paper:"p1",section:"7.2",name:"Tangents, normals and prescribed gradients",
    path:"/lessons/9709/p1/tangents-normals-and-prescribed-gradients",id:"p1TangentLines",anchor:"show",topic:"orig_differentiation_tangents_normals"},
  {programme:"9709",paper:"p1",section:"7.3",name:"Derivative signs, stationary points and ranges",
    path:"/lessons/9709/p1/derivative-signs-stationary-points-and-ranges",id:"p1Stationary",anchor:"show",topic:"orig_differentiation_curve_behaviour"},
  {programme:"9709",paper:"p1",section:"7.4",name:"Connected rates, units and small-change estimates",
    path:"/lessons/9709/p1/connected-rates-units-and-small-change-estimates",id:"p1TimeRates",anchor:"show",topic:"orig_differentiation_rates"},
  {programme:"9709",paper:"p1",section:"7.5",name:"Optimisation, transformations and linked conditions",
    path:"/lessons/9709/p1/optimisation-transformations-and-linked-conditions",id:"p1Optimisation",anchor:"show",topic:"orig_differentiation_optimisation"},
  {programme:"9709",paper:"p1",section:"8.1",name:"Power integration, definite integrals and improper endpoints",
    path:"/lessons/9709/p1/power-integration-definite-integrals-and-improper-endpoints",id:"p1PowerIntegrals",anchor:"show",topic:"orig_integration_power_integrals"},
  {programme:"9709",paper:"p1",section:"8.2",name:"Recovering a curve from its gradient",
    path:"/lessons/9709/p1/recovering-a-curve-from-its-gradient",id:"p1CurveRecovery",anchor:"show",topic:"orig_integration_curve_equations"},
  {programme:"9709",paper:"p1",section:"8.3",name:"Signed integrals and geometric areas",
    path:"/lessons/9709/p1/signed-integrals-and-geometric-areas",id:"p1IntegralAreas",anchor:"show",topic:"orig_integration_areas"},
  {programme:"9709",paper:"p1",section:"8.4",name:"Volumes of revolution about either coordinate axis",
    path:"/lessons/9709/p1/volumes-of-revolution-about-either-coordinate-axis",id:"p1Revolution",anchor:"show",topic:"orig_integration_volumes"},
  {programme:"9709",paper:"p1",section:"8.5",name:"Constants, parameters and repeated integration",
    path:"/lessons/9709/p1/constants-parameters-and-repeated-integration",id:"p1Accumulation",anchor:"show",topic:"orig_integration_accumulation"},
  {programme:"9709",paper:"s1",section:"1.1",name:"Data types, stem-and-leaf diagrams and quartiles",
    path:"/lessons/9709/s1/data-types-stem-and-leaf-diagrams-and-quartiles",id:"s1StemReading",anchor:"show",topic:"orig_9709_s1_rep_stem_reading"},
  {programme:"9709",paper:"s1",section:"1.2",name:"Back-to-back diagrams, comparisons and missing values",
    path:"/lessons/9709/s1/back-to-back-diagrams-comparisons-and-missing-values",id:"s1PairedStems",anchor:"show",topic:"orig_9709_s1_rep_stem_comparison"},
  {programme:"9709",paper:"s1",section:"1.3",name:"Histograms, class boundaries and grouped estimates",
    path:"/lessons/9709/s1/histograms-class-boundaries-and-grouped-estimates",id:"s1Histograms",anchor:"show",topic:"orig_9709_s1_rep_histograms"},
  {programme:"9709",paper:"s1",section:"1.4",name:"Cumulative frequency graphs, quartiles and percentiles",
    path:"/lessons/9709/s1/cumulative-frequency-graphs-quartiles-and-percentiles",id:"s1Cumulative",anchor:"show",topic:"orig_9709_s1_rep_cumulative"},
  {programme:"9709",paper:"s1",section:"1.5",name:"Box-and-whisker plots, outliers and interpretation",
    path:"/lessons/9709/s1/box-and-whisker-plots-outliers-and-interpretation",id:"s1BoxPlots",anchor:"show",topic:"orig_9709_s1_rep_boxplots"},
  {programme:"9709",paper:"s1",section:"2.1",name:"Mean, median, mode and choosing a centre",
    path:"/lessons/9709/s1/mean-median-mode-and-choosing-a-centre",id:"s1Centres",anchor:"show",topic:"orig_9709_s1_ct_centre_raw"},
  {programme:"9709",paper:"s1",section:"8.2",name:"Normal tables and sketches",
    path:"/lessons/9709/s1/normal-tables-and-sketches",id:"s1NormalTables",anchor:"show",topic:"orig_9709_s1_norm_normal_areas"},
  {programme:"9709",paper:"s1",section:"8.3",name:"Inverse normal and unknown parameters",
    path:"/lessons/9709/s1/inverse-normal-and-unknown-parameters",id:"s1Inverse",anchor:"show",topic:"orig_9709_s1_norm_inverse_normal"},
  {programme:"9709",paper:"s1",section:"8.4",name:"Normal areas in probability models",
    path:"/lessons/9709/s1/normal-areas-in-probability-models",id:"s1NormalModels",anchor:"show",topic:"orig_9709_s1_norm_normal_models"},
  {programme:"9709",paper:"s1",section:"8.5",name:"Normal approximation to the binomial",
    path:"/lessons/9709/s1/normal-approximation-to-the-binomial",id:"s1BinomialNormal",anchor:"show",topic:"orig_9709_s1_norm_binomial_approximation"},
  {programme:"9709",paper:"s1",section:"8.6",name:"Mixed inverse questions and decisions",
    path:"/lessons/9709/s1/mixed-inverse-questions-and-decisions",id:"s1NormalDecisions",anchor:"show",topic:"orig_9709_s1_norm_mixed_inverse"}
];

export function advancedReaderPath(paper:Paper,topic:string){
  return "/courses/maths4u-9709-"+paper+"/topics/"+topic;
}

function paperBook(paper:Paper,pilot:typeof rootsPilot|typeof normalPilot,section:string,chapters:Record<string,string>){
  const topic=advancedReaderPath(paper,pilot.id);
  const introduction={section,id:pilot.id,name:pilot.title,path:topic+"#"+pilot.prefix+"-lesson",
    anchor:"present-"+pilot.prefix+"-"+pilot.steps[0][0],pilot:true};
  const lessons=advancedLessons.filter(lesson=>lesson.paper===paper);
  const course=[introduction,...lessons].sort((a,b)=>a.section.localeCompare(b.section,"en",{numeric:true}));
  const chapterStarts=lessons.filter((item,i)=>!i||item.section.split(".")[0]!==lessons[i-1].section.split(".")[0]);
  return {code:"9709",store:"9709."+paper,title:pilot.subject.split(" · ")[1],level:paper.toUpperCase(),
    course,chapters,chapterStarts};
}

export const advancedBooks={
  p1:paperBook("p1",rootsPilot,"1.1",{"1":"Quadratics","2":"Functions","3":"Coordinate geometry","4":"Circular measure","5":"Trigonometry","6":"Series","7":"Differentiation","8":"Integration"}),
  s1:paperBook("s1",normalPilot,"8.1",{"1":"Representation of data","2":"Measures of central tendency","8":"The normal distribution"})
};
