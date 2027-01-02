import {lowerBook,lowerReaderPath,type LowerLesson,type LowerReader} from "./public-lower-lessons";
import {additionalBook,additionalReaderPath,type AdditionalLesson} from "./public-additional-lessons";
import {advancedBooks,advancedReaderPath,sharedPure2,type AdvancedLesson} from "./public-advanced-lessons";
import type {ActivityModel} from "./public-activities";

export const lessonPath="/lessons/0580";
export const course=[
  {name:"Different types of numbers",section:"1.1",path:lessonPath,anchor:"different-types-of-numbers",id:"types",topic:"classify"},
  {name:"Multiples and factors",section:"1.2",path:lessonPath+"/multiples-and-factors",anchor:"show",id:"factors",topic:"factors"},
  {name:"Prime numbers",section:"1.3",path:lessonPath+"/prime-numbers",anchor:"show",id:"primes",topic:"prime-products"},
  {name:"Powers and roots",section:"1.4",path:lessonPath+"/powers-and-roots",anchor:"show",id:"roots",topic:"powers-squares"},
  {name:"Working with directed numbers",section:"1.5",path:lessonPath+"/working-with-directed-numbers",anchor:"show",id:"directed",topic:"operations-signed"},
  {name:"Order of operations",section:"1.6",path:lessonPath+"/order-of-operations",anchor:"show",id:"order",topic:"operations-operation-order"},
  {name:"Rounding numbers",section:"1.7",path:lessonPath+"/rounding-numbers",anchor:"show",id:"rounding",topic:"estimation-rounding-places"},
  {name:"Chapter review",section:"1.R",path:lessonPath+"/number-review",anchor:"show",id:"review",topic:"classify"},
  {name:"Using letters to represent unknown values",section:"2.1",path:lessonPath+"/using-letters",anchor:"show",id:"letters",topic:"intro-algebra-letters"},
  {name:"Substitution",section:"2.2",path:lessonPath+"/substitution",anchor:"show",id:"substitution",topic:"intro-algebra-substitution"},
  {name:"Simplifying expressions",section:"2.3",path:lessonPath+"/simplifying-expressions",anchor:"show",id:"simplifying",topic:"manipulation-collect-like-terms"},
  {name:"Working with brackets",section:"2.4",path:lessonPath+"/working-with-brackets",anchor:"show",id:"brackets",topic:"manipulation-single-brackets"},
  {name:"Indices",section:"2.5",path:lessonPath+"/indices",anchor:"show",id:"indices",topic:"indices-integer-laws"},
  {name:"Chapter review",section:"2.R",path:lessonPath+"/algebra-review",anchor:"show",id:"algebraReview",topic:"intro-algebra-letters"},
  {name:"Lines and angles",section:"3.1",path:lessonPath+"/lines-and-angles",anchor:"show",id:"angles",topic:"geometry-plane-figures"},
  {name:"Triangles",section:"3.2",path:lessonPath+"/triangles",anchor:"show",id:"triangles",topic:"geometry-plane-figures"},
  {name:"Quadrilaterals",section:"3.3",path:lessonPath+"/quadrilaterals",anchor:"show",id:"quads",topic:"geometry-plane-figures"},
  {name:"Polygons",section:"3.4",path:lessonPath+"/polygons",anchor:"show",id:"polygons",topic:"geometry-polygon-angles"},
  {name:"Circles",section:"3.5",path:lessonPath+"/circles",anchor:"show",id:"circles",topic:"geometry-solids-circle-terms"},
  {name:"Construction",section:"3.6",path:lessonPath+"/construction",anchor:"show",id:"construction",topic:"geometry-geometrical-constructions"},
  {name:"Chapter review",section:"3.R",path:lessonPath+"/geometry-review",anchor:"show",id:"geometryReview",topic:"geometry-angle-facts"},
  {name:"Collecting and classifying data",section:"4.1",path:lessonPath+"/collecting-and-classifying-data",anchor:"show",id:"collecting",topic:"statistics-data-and-tables"},
  {name:"Organising data",section:"4.2",path:lessonPath+"/organising-data",anchor:"show",id:"organising",topic:"statistics-frequency-tables"},
  {name:"Using charts to display data",section:"4.3",path:lessonPath+"/using-charts-to-display-data",anchor:"show",id:"charts",topic:"statistics-bar-charts-and-pictograms"},
  {name:"Chapter review",section:"4.R",path:lessonPath+"/statistics-review",anchor:"show",id:"statisticsReview",topic:"statistics-data-and-tables"},
  {name:"Equivalent fractions",section:"5.1",path:lessonPath+"/equivalent-fractions",anchor:"show",id:"equivalent",topic:"fdp-fraction-forms"},
  {name:"Operations on fractions",section:"5.2",path:lessonPath+"/operations-on-fractions",anchor:"show",id:"fractions",topic:"operations-fraction-multiply-divide"},
  {name:"Percentages",section:"5.3",path:lessonPath+"/percentages",anchor:"show",id:"percentages",topic:"percentages-amounts"},
  {name:"Standard form",section:"5.4",path:lessonPath+"/standard-form",anchor:"show",id:"standard",topic:"standard-form-large-numbers"},
  {name:"Your calculator and standard form",section:"5.5",path:lessonPath+"/your-calculator-and-standard-form",anchor:"show",id:"calculator",topic:"calc-read-display"},
  {name:"Estimation",section:"5.6",path:lessonPath+"/estimation",anchor:"show",id:"estimation",topic:"estimation-estimate-calculations"},
  {name:"Chapter review",section:"5.R",path:lessonPath+"/fractions-review",anchor:"show",id:"fractionsReview",topic:"fdp-fraction-forms"},
  {name:"Further expansions of brackets",section:"6.1",path:lessonPath+"/further-expansions-of-brackets",anchor:"show",id:"expansions",topic:"manipulation-double-brackets"},
  {name:"Solving linear equations",section:"6.2",path:lessonPath+"/solving-linear-equations",anchor:"show",id:"equations",topic:"equations-linear"},
  {name:"Factorising algebraic expressions",section:"6.3",path:lessonPath+"/factorising-algebraic-expressions",anchor:"show",id:"factorising",topic:"manipulation-common-factors"},
  {name:"Rearrangement of a formula",section:"6.4",path:lessonPath+"/rearrangement-of-a-formula",anchor:"show",id:"rearrangement",topic:"equations-formulae"},
  {name:"Chapter review",section:"6.R",path:lessonPath+"/equations-review",anchor:"show",id:"equationsReview",topic:"equations-linear"},
  {name:"Perimeter and area in two dimensions",section:"7.1",path:lessonPath+"/perimeter-and-area-in-two-dimensions",anchor:"show",id:"perimeter",topic:"mensuration-metric"},
  {name:"Three-dimensional objects",section:"7.2",path:lessonPath+"/three-dimensional-objects",anchor:"show",id:"nets",topic:"geometry-solids-circle-terms"},
  {name:"Surface areas and volumes of solids",section:"7.3",path:lessonPath+"/surface-areas-and-volumes-of-solids",anchor:"show",id:"solids",topic:"mensuration-prisms"},
  {name:"Chapter review",section:"7.R",path:lessonPath+"/mensuration-review",anchor:"show",id:"mensurationReview",topic:"mensuration-flat"},
  {name:"Basic probability",section:"8.1",path:lessonPath+"/basic-probability",anchor:"show",id:"chance",topic:"prob-single-events"},
  {name:"Theoretical probability",section:"8.2",path:lessonPath+"/theoretical-probability",anchor:"show",id:"theory",topic:"prob-single-events"},
  {name:"The probability that an event does not happen",section:"8.3",path:lessonPath+"/the-probability-that-an-event-does-not-happen",anchor:"show",id:"complement",topic:"prob-single-events"},
  {name:"Possibility diagrams",section:"8.4",path:lessonPath+"/possibility-diagrams",anchor:"show",id:"spaces",topic:"prob-sample-spaces"},
  {name:"Combining independent and mutually exclusive events",section:"8.5",path:lessonPath+"/combining-independent-and-mutually-exclusive-events",anchor:"show",id:"events",topic:"prob-two-set-venn"},
  {name:"Chapter review",section:"8.R",path:lessonPath+"/probability-review",anchor:"show",id:"probabilityReview",topic:"prob-single-events"},
  {name:"Sequences",section:"9.1",path:lessonPath+"/sequences",anchor:"show",id:"sequences",topic:"sequences-patterns"},
  {name:"Rational and irrational numbers",section:"9.2",path:lessonPath+"/rational-and-irrational-numbers",anchor:"show",id:"rationality",topic:"fdp-recurring"},
  {name:"Sets",section:"9.3",path:lessonPath+"/sets",anchor:"show",id:"sets",topic:"sets-notation"},
  {name:"Chapter review",section:"9.R",path:lessonPath+"/sequences-and-sets-review",anchor:"show",id:"patternsReview",topic:"sequences-patterns"},
  {name:"Straight lines",section:"10.1",path:lessonPath+"/straight-lines",anchor:"show",id:"lines",topic:"coordinate-coordinates"},
  {name:"Quadratic (and other) expressions",section:"10.2",path:lessonPath+"/quadratic-and-other-expressions",anchor:"show",id:"quadratics",topic:"manipulation-double-brackets"},
  {name:"Chapter review",section:"10.R",path:lessonPath+"/lines-and-quadratics-review",anchor:"show",id:"graphsReview",topic:"coordinate-drawing-lines"},
  {name:"Pythagoras’ theorem",section:"11.1",path:lessonPath+"/pythagoras-theorem",anchor:"show",id:"pythagoras",topic:"trigonometry-pythagoras"},
  {name:"Understanding similar triangles",section:"11.2",path:lessonPath+"/understanding-similar-triangles",anchor:"show",id:"similar",topic:"geometry-similar-lengths"},
  {name:"Understanding similar shapes",section:"11.3",path:lessonPath+"/understanding-similar-shapes",anchor:"show",id:"similarity",topic:"geometry-similar-lengths"},
  {name:"Understanding congruence",section:"11.4",path:lessonPath+"/understanding-congruence",anchor:"show",id:"congruence",topic:"geometry-plane-figures"},
  {name:"Chapter review",section:"11.R",path:lessonPath+"/pythagoras-and-similarity-review",anchor:"show",id:"shapesReview",topic:"trigonometry-pythagoras"},
  {name:"Different types of average",section:"12.1",path:lessonPath+"/different-types-of-average",anchor:"show",id:"averages",topic:"statistics-averages-and-range"},
  {name:"Making comparisons using averages and ranges",section:"12.2",path:lessonPath+"/making-comparisons-using-averages-and-ranges",anchor:"show",id:"ranges",topic:"statistics-averages-and-range"},
  {name:"Calculating averages and ranges for frequency data",section:"12.3",path:lessonPath+"/calculating-averages-and-ranges-for-frequency-data",anchor:"show",id:"frequency",topic:"statistics-frequency-tables"},
  {name:"Calculating averages and ranges for grouped continuous data",section:"12.4",path:lessonPath+"/calculating-averages-and-ranges-for-grouped-continuous-data",anchor:"show",id:"grouped",topic:"statistics-grouped-data"},
  {name:"Percentiles and quartiles",section:"12.5",path:lessonPath+"/percentiles-and-quartiles",anchor:"show",id:"quartiles",topic:"statistics-quartiles-and-spread"},
  {name:"Box-and-whisker plots",section:"12.6",path:lessonPath+"/box-and-whisker-plots",anchor:"show",id:"boxplots",topic:"statistics-quartiles-and-spread"},
  {name:"Chapter review",section:"12.R",path:lessonPath+"/averages-and-spread-review",anchor:"show",id:"averagesReview",topic:"statistics-averages-and-range"},
  {name:"Structured questions for Units 1–3",section:"12.S",path:lessonPath+"/units-1-3-structured-questions",anchor:"show",id:"structuredReview",topic:"equations-quadratic"},
  {name:"Exam-style questions for Units 1–3",section:"12.E",path:lessonPath+"/units-1-3-exam-style-questions",anchor:"show",id:"unitsExam",topic:"sets-two-counts"},
  {name:"Understanding units",section:"13.1",path:lessonPath+"/understanding-units",anchor:"show",id:"units",topic:"mensuration-metric"},
  {name:"Time",section:"13.2",path:lessonPath+"/time",anchor:"show",id:"time",topic:"time-clocks"},
  {name:"Upper and lower bounds",section:"13.3",path:lessonPath+"/upper-and-lower-bounds",anchor:"show",id:"bounds",topic:"bounds-single-measurements"},
  {name:"Conversion graphs",section:"13.4",path:lessonPath+"/conversion-graphs",anchor:"show",id:"conversions",topic:"practical-graphs-conversion"},
  {name:"More money",section:"13.5",path:lessonPath+"/more-money",anchor:"show",id:"money",topic:"money-totals-and-change"},
  {name:"Chapter review",section:"13.R",path:lessonPath+"/understanding-measurement-review",anchor:"show",id:"measurementReview",topic:"mensuration-metric"},
  {name:"Simultaneous linear equations",section:"14.1",path:lessonPath+"/simultaneous-linear-equations",anchor:"show",id:"simultaneous",topic:"equations-linear-simultaneous"},
  {name:"Linear inequalities",section:"14.2",path:lessonPath+"/linear-inequalities",anchor:"show",id:"inequalities",topic:"inequalities-one-sided-number-line"},
  {name:"Regions in a plane",section:"14.3",path:lessonPath+"/regions-in-a-plane",anchor:"show",id:"regions",topic:"inequalities-graph-one-boundary"},
  {name:"Linear programming · Optional enrichment",section:"14.4",path:lessonPath+"/linear-programming",anchor:"show",id:"programming",topic:"inequalities-graph-regions"},
  {name:"Completing the square",section:"14.5",path:lessonPath+"/completing-the-square",anchor:"show",id:"completing",topic:"manipulation-complete-square"},
  {name:"Quadratic formula",section:"14.6",path:lessonPath+"/quadratic-formula",anchor:"show",id:"formula",topic:"equations-quadratic"},
  {name:"Factorising quadratics with a leading coefficient other than 1",section:"14.7",path:lessonPath+"/factorising-non-monic-quadratics",anchor:"show",id:"leading",topic:"manipulation-quadratic-cubic-factors"},
  {name:"Algebraic fractions",section:"14.8",path:lessonPath+"/algebraic-fractions",anchor:"show",id:"rationalExpressions",topic:"af-factorise-and-restrict"},
  {name:"Chapter review",section:"14.R",path:lessonPath+"/further-equations-and-inequalities-review",anchor:"show",id:"furtherEquationsReview",topic:"equations-linear-simultaneous"},
  {name:"Scale drawings",section:"15.1",path:lessonPath+"/scale-drawings",anchor:"show",id:"scaleDrawings",topic:"geometry-scale-and-bearings"},
  {name:"Bearings",section:"15.2",path:lessonPath+"/bearings",anchor:"show",id:"bearings",topic:"geometry-scale-and-bearings"},
  {name:"Understanding the tangent, cosine and sine ratios",section:"15.3",path:lessonPath+"/right-triangle-ratios",anchor:"show",id:"rightTriangleRatios",topic:"trigonometry-right-triangle-ratios"},
  {name:"Solving problems using trigonometry",section:"15.4",path:lessonPath+"/solving-problems-using-trigonometry",anchor:"show",id:"trigProblems",topic:"trigonometry-elevation-and-distance"},
  {name:"Sines, cosines and tangents of angles more than 90°",section:"15.5",path:lessonPath+"/trigonometric-functions-beyond-90",anchor:"show",id:"trigGraphs",topic:"trigonometry-trig-graphs"},
  {name:"The sine and cosine rules",section:"15.6",path:lessonPath+"/sine-and-cosine-rules",anchor:"show",id:"triangleRules",topic:"trigonometry-sine-rule"},
  {name:"Area of a triangle",section:"15.7",path:lessonPath+"/area-of-a-triangle",anchor:"show",id:"triangleArea",topic:"trigonometry-cosine-rule-and-area"},
  {name:"Trigonometry in three dimensions",section:"15.8",path:lessonPath+"/trigonometry-in-three-dimensions",anchor:"show",id:"spatialTrig",topic:"trigonometry-three-dimensional-trigonometry"},
  {name:"Chapter review",section:"15.R",path:lessonPath+"/scale-drawings-bearings-and-trigonometry-review",anchor:"show",id:"trigReview",topic:"geometry-scale-and-bearings"},
  {name:"Introduction to bivariate data",section:"16.1",path:lessonPath+"/introduction-to-bivariate-data",anchor:"show",id:"bivariate",topic:"statistics-scatter-diagrams"},
  {name:"Chapter review",section:"16.R",path:lessonPath+"/scatter-diagrams-and-correlation-review",anchor:"show",id:"scatterReview",topic:"statistics-scatter-diagrams"},
  {name:"Earning money",section:"17.1",path:lessonPath+"/earning-money",anchor:"show",id:"earning",topic:"rates-pay-exchange"},
  {name:"Borrowing and investing money",section:"17.2",path:lessonPath+"/borrowing-and-investing-money",anchor:"show",id:"borrowing",topic:"money-simple-interest"},
  {name:"Buying and selling",section:"17.3",path:lessonPath+"/buying-and-selling",anchor:"show",id:"buying",topic:"percentages-change-and-points"},
  {name:"Chapter review",section:"17.R",path:lessonPath+"/managing-money-review",anchor:"show",id:"managingReview",topic:"rates-pay-exchange"},
  {name:"Drawing quadratic graphs (the parabola)",section:"18.1",path:lessonPath+"/drawing-quadratic-graphs",anchor:"show",id:"parabola",topic:"graphs-functions-quadratic-plots"},
  {name:"Drawing reciprocal graphs (the hyperbola)",section:"18.2",path:lessonPath+"/drawing-reciprocal-graphs",anchor:"show",id:"reciprocal",topic:"graphs-functions-reciprocal-plots"},
  {name:"Using graphs to solve quadratic equations",section:"18.3",path:lessonPath+"/using-graphs-to-solve-quadratic-equations",anchor:"show",id:"levels",topic:"graphs-functions-graphical-equations"},
  {name:"Using graphs to solve simultaneous linear and non-linear equations",section:"18.4",path:lessonPath+"/using-graphs-to-solve-simultaneous-equations",anchor:"show",id:"intersections",topic:"graphs-functions-graphical-equations"},
  {name:"Other non-linear graphs",section:"18.5",path:lessonPath+"/other-non-linear-graphs",anchor:"show",id:"nonlinear",topic:"graphs-functions-cubic-plots"},
  {name:"Finding the gradient of a curve",section:"18.6",path:lessonPath+"/finding-the-gradient-of-a-curve",anchor:"show",id:"gradient",topic:"diff-tangent-estimates"},
  {name:"Derived functions",section:"18.7",path:lessonPath+"/derived-functions",anchor:"show",id:"derived",topic:"diff-power-rule"},
  {name:"Chapter review",section:"18.R",path:lessonPath+"/curved-graphs-review",anchor:"show",id:"curvedReview",topic:"graphs-functions-quadratic-plots"},
  {name:"Symmetry in two dimensions",section:"19.1",path:lessonPath+"/symmetry-in-two-dimensions",anchor:"show",id:"planeSymmetry",topic:"geometry-plane-symmetry"},
  {name:"Symmetry in three dimensions",section:"19.2",path:lessonPath+"/symmetry-in-three-dimensions",anchor:"show",id:"solidSymmetry",topic:"geometry-solid-symmetry"},
  {name:"Symmetry properties of circles",section:"19.3",path:lessonPath+"/symmetry-properties-of-circles",anchor:"show",id:"circleSymmetry",topic:"geometry-circle-chords-tangents"},
  {name:"Angle relationships in circles",section:"19.4",path:lessonPath+"/angle-relationships-in-circles",anchor:"show",id:"circleAngles",topic:"geometry-circle-angle-theorems"},
  {name:"Chapter review",section:"19.R",path:lessonPath+"/symmetry-review",anchor:"show",id:"symmetryReview",topic:"geometry-plane-symmetry"},
  {name:"Histograms",section:"20.1",path:lessonPath+"/histograms",anchor:"show",id:"histograms",topic:"statistics-histograms"},
  {name:"Cumulative frequency",section:"20.2",path:lessonPath+"/cumulative-frequency",anchor:"show",id:"cumulative",topic:"statistics-cumulative-frequency"},
  {name:"Chapter review",section:"20.R",path:lessonPath+"/histograms-and-frequency-distribution-review",anchor:"show",id:"distributionsReview",topic:"statistics-histograms"},
  {name:"Working with ratio",section:"21.1",path:lessonPath+"/working-with-ratio",anchor:"show",id:"workingRatio",topic:"ratio-simplifying"},
  {name:"Ratio and scale",section:"21.2",path:lessonPath+"/ratio-and-scale",anchor:"show",id:"ratioScale",topic:"ratio-scale"},
  {name:"Rates",section:"21.3",path:lessonPath+"/rates",anchor:"show",id:"rates",topic:"rates-speed-units"},
  {name:"Kinematic graphs",section:"21.4",path:lessonPath+"/kinematic-graphs",anchor:"show",id:"kinematic",topic:"practical-graphs-distance"},
  {name:"Proportion",section:"21.5",path:lessonPath+"/proportion",anchor:"show",id:"proportion",topic:"ratio-best-value"},
  {name:"Direct and inverse proportion in algebraic terms",section:"21.6",path:lessonPath+"/direct-and-inverse-proportion",anchor:"show",id:"variation",topic:"proportion-direct-linear"},
  {name:"Increasing and decreasing amounts by a given ratio",section:"21.7",path:lessonPath+"/changing-amounts-by-ratio",anchor:"show",id:"ratioChange",topic:"ratio-simplifying"},
  {name:"Chapter review",section:"21.R",path:lessonPath+"/ratio-rate-and-proportion-review",anchor:"show",id:"ratioReview",topic:"ratio-simplifying"},
  {name:"Setting up equations to solve problems",section:"22.1",path:lessonPath+"/setting-up-equations",anchor:"show",id:"settingUp",topic:"equations-model"},
  {name:"Using and rearranging formulae",section:"22.2",path:lessonPath+"/using-and-rearranging-formulae",anchor:"show",id:"usingFormulae",topic:"equations-formulae"},
  {name:"Functions and function notation",section:"22.3",path:lessonPath+"/functions-and-function-notation",anchor:"show",id:"functionNotation",topic:"functions-notation"},
  {name:"Chapter review",section:"22.R",path:lessonPath+"/more-equations-formulae-and-functions-review",anchor:"show",id:"mappingReview",topic:"equations-model"},
  {name:"Simple plane transformations",section:"23.1",path:lessonPath+"/simple-plane-transformations",anchor:"show",id:"planeMoves",topic:"tv-reflections"},
  {name:"Vectors",section:"23.2",path:lessonPath+"/vectors",anchor:"show",id:"vectors",topic:"tv-vector-arithmetic"},
  {name:"Further transformations",section:"23.3",path:lessonPath+"/further-transformations",anchor:"show",id:"furtherMoves",topic:"tv-extended-constructions"},
  {name:"Chapter review",section:"23.R",path:lessonPath+"/vectors-and-transformations-review",anchor:"show",id:"vectorsReview",topic:"tv-reflections"},
  {name:"Using tree diagrams to show outcomes",section:"24.1",path:lessonPath+"/using-tree-diagrams-to-show-outcomes",anchor:"show",id:"treeOutcomes",topic:"prob-trees-with-replacement"},
  {name:"Calculating probability from tree diagrams",section:"24.2",path:lessonPath+"/calculating-probability-from-tree-diagrams",anchor:"show",id:"treeProbability",topic:"prob-trees-with-replacement"},
  {name:"Calculating probability from Venn diagrams",section:"24.3",path:lessonPath+"/calculating-probability-from-venn-diagrams",anchor:"show",id:"vennProbability",topic:"prob-two-set-venn"},
  {name:"Conditional probability",section:"24.4",path:lessonPath+"/conditional-probability",anchor:"show",id:"conditionalProbability",topic:"prob-conditional-groups"},
  {name:"Chapter review",section:"24.R",path:lessonPath+"/probability-trees-venn-review",anchor:"show",id:"treesReview",topic:"prob-trees-with-replacement"},
  {name:"Structured questions for Units 4–6",section:"24.S",path:lessonPath+"/units-4-6-structured-questions",anchor:"show",id:"finalStructured",topic:"bounds-sums-products"}
] as const;

export const chapters:Record<string,string>={"1":"Number","2":"Making sense of algebra","3":"Lines, angles and shapes","4":"Collecting, organising and displaying data","5":"Fractions and standard form","6":"Equations and rearranging formulae","7":"Perimeter, area and volume","8":"Introduction to probability","9":"Sequences and sets","10":"Straight lines and quadratic equations","11":"Pythagoras’ theorem and similar shapes","12":"Averages and measures of spread","13":"Understanding measurement","14":"Further solving of equations and inequalities","15":"Scale drawings, bearings and trigonometry","16":"Scatter diagrams and correlation","17":"Managing money","18":"Curved graphs","19":"Symmetry","20":"Histograms and frequency distribution diagrams","21":"Ratio, rate and proportion","22":"More equations, formulae and functions","23":"Vectors and transformations","24":"Probability using tree diagrams and Venn diagrams"};
export const chapterOf=(section:string)=>section.split(".")[0];
export const chapterStarts=course.filter(item=>item.section.endsWith(".1"));

export type NumberModel="tally"|"labels"|"pairs"|"fraction"|"root"|"line"|"digits";
export type FactorModel="track"|"cycles"|"array"|"common"|"cuts"|"kits"|"mystery";
export type PrimeModel="trial"|"sieve"|"twoSquares"|"tree"|"ladder"|"powers"|"overlap"|"divisibility";
export type PowerModel="tiles"|"odds"|"mirror"|"stack"|"brackets"|"ratio"|"machine"|"rootPacks"|"bounds"|"order";
export type Model=NumberModel|FactorModel|PrimeModel|PowerModel|ActivityModel;
export type Card={
  n:number; title:string; prompt:string; model:Model; seed:number[];
  choices?:string[]; answer:string; hint:string; steps:string[];
  format:"pick"|"value"|"digits"|"words"|"simplest"|"ordered"|"set"|"product"|"bearing"|"precision"|"expression"|"factorised"|"collected"|"reduced";
};
export const powerReaders=["squares","cubes","higher","mixed"] as const;
export const pathLessons={
  "operations-signed":"directed","ordering-signed-values":"directed","time-clocks":"directed",
  "operations-operation-order":"order",
  "estimation-rounding-places":"rounding","estimation-significant-figures":"rounding","estimation-estimate-calculations":"rounding","estimation-appropriate-accuracy":"rounding",
  "intro-algebra-letters":"letters",
  "intro-algebra-substitution":"substitution","intro-algebra-formulae":"substitution",
  "manipulation-collect-like-terms":"simplifying","af-factorise-and-restrict":"simplifying",
  "af-multiply-and-divide":"rationalExpressions","af-numerical-denominators":"rationalExpressions","af-algebraic-denominators":"rationalExpressions",
  "manipulation-single-brackets":"brackets","manipulation-double-brackets":"brackets","manipulation-extended-products":"brackets",
  "indices-integer-laws":"indices","indices-zero-negative":"indices","indices-mixed-integer":"indices","indices-fractional-extended":"indices","indices-ii-products-quotients":"indices","indices-ii-zero-negative-powers":"indices","indices-ii-direct-index-equations":"indices","indices-ii-algebraic-fractional":"indices","indices-ii-common-base-equations":"indices",
  "geometry-plane-figures":"angles","geometry-geometrical-constructions":"angles","geometry-angle-facts":"angles","geometry-parallel-line-angles":"angles",
  "geometry-circle-angle-theorems":"circleAngles",
  "geometry-solid-symmetry":"solidSymmetry",
  "geometry-plane-symmetry":"quads","geometry-nets-of-solids":"nets",
  "geometry-polygon-angles":"polygons",
  "geometry-solids-circle-terms":"circles","geometry-circle-core-theorems":"circles",
  "geometry-circle-chords-tangents":"construction",
  "statistics-scatter-diagrams":"bivariate",
  "exponential-growth-decay-growth":"borrowing","exponential-growth-decay-decay":"borrowing",
  "exponential-growth-decay-recover-model":"borrowing","exponential-growth-decay-thresholds":"borrowing",
  "statistics-data-and-tables":"collecting","statistics-frequency-tables":"collecting",
  "statistics-stem-and-leaf":"organising","statistics-averages-and-range":"organising","statistics-grouped-data":"organising",
  "statistics-bar-charts-and-pictograms":"charts","statistics-pie-charts":"charts",
  "fdp-fraction-forms":"equivalent","fdp-terminating-decimals":"equivalent",
  "operations-fraction-add-subtract":"fractions","operations-fraction-multiply-divide":"fractions",
  "fdp-percentages":"percentages","fdp-recurring":"percentages","percentages-amounts":"percentages","percentages-increase-decrease":"percentages","percentages-change-and-points":"percentages","percentages-reverse":"percentages","percentages-successive":"percentages","money-simple-interest":"percentages","money-compound-interest":"percentages",
  "standard-form-large-numbers":"standard","standard-form-small-numbers":"standard","standard-form-multiply-divide":"standard","standard-form-add-subtract":"standard",
  "calc-enter-expressions":"calculator","calc-read-display":"calculator","calc-precision-and-checking":"calculator",
  "equations-model":"equations","equations-linear":"equations","equations-fractional":"equations",
  "manipulation-common-factors":"factorising","manipulation-grouping-identities":"factorising","manipulation-quadratic-cubic-factors":"factorising",
  "equations-formulae":"rearrangement","equations-advanced-formulae":"rearrangement",
  "mensuration-metric":"perimeter","mensuration-units":"perimeter","mensuration-flat":"perimeter","mensuration-edges":"perimeter","mensuration-notch":"perimeter","mensuration-circles":"perimeter","mensuration-sectors":"perimeter",
  "mensuration-prisms":"solids","mensuration-prism-surface":"solids","mensuration-cones":"solids","mensuration-spheres":"solids","mensuration-solids":"solids","mensuration-frustum":"solids",
  "prob-single-events":"chance","prob-relative-frequency":"chance",
  "prob-sample-spaces":"spaces",
  "prob-two-set-venn":"events","prob-trees-with-replacement":"events","prob-conditional-groups":"unitsExam","prob-extended-venn":"vennProbability",
  "prob-trees-without-replacement":"conditionalProbability","prob-conditional-trees":"conditionalProbability",
  "sequences-patterns":"sequences","sequences-linear-nth":"sequences","sequences-simple-powers":"sequences","sequences-higher-differences":"sequences","sequences-exponential":"sequences","sequences-combined-sequences":"sequences",
  "surds-exact-roots":"rationality",
  "sets-notation":"sets","sets-two-regions":"sets","sets-two-counts":"sets","sets-three-regions":"sets",
  "coordinate-coordinates":"lines","coordinate-drawing-lines":"lines","coordinate-grid-gradients":"lines","coordinate-coordinate-gradients":"lines","coordinate-midpoint-length":"lines","coordinate-equations":"lines","coordinate-parallel":"lines","coordinate-perpendicular":"lines","coordinate-general-form-lines":"lines","coordinate-perpendicular-bisectors":"lines",
  "equations-quadratic":"quadratics","manipulation-complete-square":"completing",
  "geometry-scale-and-bearings":"scaleDrawings","ratio-scale":"scaleDrawings",
  "ratio-best-value":"proportion","proportion-direct-linear":"proportion","proportion-inverse-linear":"proportion",
  "proportion-direct-powers":"variation","proportion-inverse-powers":"variation",
  "proportion-square-root-proportion":"variation","proportion-cube-root-proportion":"variation",
  "ratio-simplifying":"workingRatio","ratio-sharing":"workingRatio","rates-flow-fuel":"workingRatio","rates-compound-measures":"rates",
  "trigonometry-pythagoras":"pythagoras",
  "trigonometry-sine-rule":"triangleRules","trigonometry-cosine-rule-and-area":"triangleRules","trigonometry-bearings-and-two-dimensions":"triangleRules",
  "trigonometry-trig-graphs":"trigGraphs","trigonometry-trig-equations":"trigGraphs",
  "trigonometry-elevation-and-distance":"trigProblems","trigonometry-three-dimensional-trigonometry":"trigProblems",
  "trigonometry-right-triangle-ratios":"rightTriangleRatios","trigonometry-exact-values":"rightTriangleRatios",
  "geometry-similar-lengths":"similar",
  "geometry-similar-areas-volumes":"similarity",
  "statistics-cumulative-frequency":"cumulative","statistics-percentiles-from-graphs":"cumulative",
  "statistics-quartiles-and-spread":"quartiles","statistics-histograms":"averagesReview",
  "time-units":"time","time-elapsed":"time","time-timetables":"time","rates-speed-units":"time","rates-average-journeys":"time","rates-pay-exchange":"time",
  "bounds-single-measurements":"bounds","bounds-error-intervals":"bounds","bounds-sums-products":"bounds","bounds-quotients-decisions":"bounds",
  "practical-graphs-distance":"kinematic","practical-graphs-speed":"kinematic",
  "practical-graphs-conversion":"conversions","practical-graphs-straight-rates":"conversions",
  "money-totals-and-change":"money","money-exchange-rates":"money",
  "equations-linear-simultaneous":"simultaneous",
  "inequalities-one-sided-number-line":"inequalities","inequalities-bounded-number-line":"inequalities","inequalities-solving-linear":"inequalities","inequalities-chained-inequalities":"inequalities",
  "inequalities-graph-one-boundary":"regions","inequalities-graph-regions":"regions",
  "diff-power-rule":"derived","diff-stationary-coordinates":"derived","diff-classify-turns":"derived","diff-sketching-with-turns":"derived",
  "diff-tangent-estimates":"gradient","practical-graphs-tangents":"gradient",
  "graphs-functions-cubic-plots":"nonlinear","sketch-cubics":"nonlinear","graphs-functions-fractional-power-plots":"nonlinear",
  "graphs-functions-exponential-plots":"nonlinear","sketch-exponentials":"nonlinear",
  "graphs-functions-graphical-equations":"levels",
  "graphs-functions-reciprocal-plots":"reciprocal","sketch-reciprocals":"reciprocal",
  "graphs-functions-quadratic-plots":"parabola","sketch-parabolas":"parabola","sketch-turning-points":"parabola","functions-domain-range":"parabola",
  "functions-notation":"functionNotation","functions-combining-functions":"functionNotation","functions-composition":"functionNotation",
  "functions-inverse-linear":"functionNotation","functions-inverse-restrictions":"functionNotation",
  "tv-reflections":"planeMoves","tv-rotations":"planeMoves","tv-translations":"planeMoves","tv-positive-enlargements":"planeMoves",
  "tv-vector-arithmetic":"vectors","tv-vector-routes":"vectors","tv-vector-proofs":"vectors","tv-vector-magnitude":"vectors",
  "tv-extended-constructions":"furtherMoves","tv-combined-transformations":"furtherMoves"
} as const satisfies Record<string,typeof course[number]["id"]>;
export function publicLessonFor(topicId:string){
  const key=topicId.replace(/^igcse-0580-/,"");
  if(!Object.hasOwn(pathLessons,key))return;
  return course.find(item=>item.id===pathLessons[key as keyof typeof pathLessons]);
}
// Some readers support several sections of the public book.
// The original link remains first and the learner can also enter a more specific lesson.
const relatedLessons:Partial<Record<keyof typeof pathLessons,readonly typeof course[number]["id"][]>>={
  "estimation-rounding-places":["estimation"],"estimation-significant-figures":["estimation"],
  "estimation-estimate-calculations":["estimation"],"estimation-appropriate-accuracy":["estimation"],
  "manipulation-single-brackets":["expansions"],"manipulation-double-brackets":["expansions","quadratics"],
  "manipulation-extended-products":["expansions","quadratics"],
  "manipulation-common-factors":["quadratics","leading"],"manipulation-grouping-identities":["quadratics","leading"],
  "manipulation-quadratic-cubic-factors":["quadratics","leading"],"af-factorise-and-restrict":["rationalExpressions"],
  "indices-ii-direct-index-equations":["equations"],"indices-ii-common-base-equations":["equations"],
  "inequalities-graph-regions":["programming"],"equations-quadratic":["completing","formula","settingUp"],
  "equations-linear":["settingUp"],"mensuration-prism-surface":["settingUp"],
  "equations-model":["simultaneous","settingUp"],"equations-fractional":["simultaneous","rationalExpressions"],"coordinate-drawing-lines":["simultaneous","parabola"],
  "coordinate-equations":["derived"],"coordinate-perpendicular":["derived"],
  "practical-graphs-straight-rates":["kinematic","proportion"],"coordinate-grid-gradients":["gradient","kinematic"],
  "exponential-growth-decay-growth":["nonlinear"],"graphs-functions-graphical-equations":["intersections","nonlinear"],"graphs-functions-reciprocal-plots":["intersections"],
  "graphs-functions-quadratic-plots":["levels","intersections","settingUp"],"sketch-parabolas":["levels"],"functions-domain-range":["functionNotation"],
  "rates-average-journeys":["rates","kinematic"],"rates-flow-fuel":["rates"],"time-elapsed":["rates"],
  "rates-speed-units":["reciprocal","rates","kinematic"],"time-clocks":["time"],"rates-pay-exchange":["conversions","earning","rates"],
  "percentages-amounts":["earning"],"money-totals-and-change":["earning","borrowing","buying"],"money-exchange-rates":["earning"],"money-simple-interest":["earning","borrowing"],
  "money-compound-interest":["borrowing"],
  "percentages-change-and-points":["buying"],"percentages-increase-decrease":["buying","ratioChange"],"percentages-reverse":["buying"],"percentages-successive":["buying"],
  "proportion-direct-linear":["variation"],"proportion-inverse-linear":["variation"],
  "rates-compound-measures":["proportion"],"practical-graphs-conversion":["proportion"],
  "ratio-sharing":["ratioChange"],"ratio-simplifying":["ratioScale","proportion","ratioChange"],"ratio-scale":["workingRatio","ratioScale"],"mensuration-flat":["workingRatio","ratioScale"],"mensuration-spheres":["workingRatio"],
  "mensuration-metric":["units","workingRatio","ratioScale"],"mensuration-units":["units"],"mensuration-prisms":["units","usingFormulae"],
  "equations-formulae":["usingFormulae"],"equations-advanced-formulae":["usingFormulae"],
  "intro-algebra-substitution":["usingFormulae"],"mensuration-circles":["usingFormulae"],
  "standard-form-small-numbers":["units"],"standard-form-large-numbers":["units"],
  "statistics-quartiles-and-spread":["boxplots","cumulative"],
  "statistics-histograms":["histograms"],
  "statistics-grouped-data":["grouped","histograms","cumulative"],
  "statistics-averages-and-range":["averages","ranges","frequency","grouped","quartiles","boxplots","earning","histograms"],"statistics-stem-and-leaf":["averages","frequency"],
  "statistics-data-and-tables":["organising","ranges","histograms","cumulative"],"statistics-frequency-tables":["organising","frequency","histograms","cumulative"],
  "geometry-plane-figures":["triangles","quads","polygons","congruence"],
  "geometry-geometrical-constructions":["triangles","construction","nets","congruence"],
  "geometry-circle-chords-tangents":["circleSymmetry","circleAngles"],"geometry-circle-core-theorems":["circleSymmetry","circleAngles"],
  "geometry-plane-symmetry":["planeSymmetry","solidSymmetry"],
  "geometry-solids-circle-terms":["nets","planeSymmetry","solidSymmetry"],
  "coordinate-midpoint-length":["pythagoras"],
  "geometry-similar-lengths":["similarity","circleAngles","ratioChange","planeMoves"],"geometry-similar-areas-volumes":["planeMoves"],
  "tv-translations":["vectors"],"tv-reflections":["furtherMoves"],"tv-rotations":["furtherMoves"],
  "geometry-scale-and-bearings":["bearings","ratioScale"],
  "trigonometry-pythagoras":["spatialTrig","circleSymmetry"],"trigonometry-three-dimensional-trigonometry":["spatialTrig"],"trigonometry-elevation-and-distance":["spatialTrig"],
  "trigonometry-right-triangle-ratios":["trigProblems"],"geometry-polygon-angles":["trigProblems","triangleArea","planeSymmetry"],
  "trigonometry-cosine-rule-and-area":["triangleArea"],"trigonometry-trig-graphs":["triangleArea"],
  "geometry-angle-facts":["triangles","quads","polygons"],
  "geometry-parallel-line-angles":["triangles","quads","similar"],
  "fdp-recurring":["rationality"],"fdp-terminating-decimals":["rationality"],
  "prob-single-events":["theory","complement","treeOutcomes","treeProbability"],"prob-relative-frequency":["theory","complement","spaces","treeOutcomes"],
  "prob-sample-spaces":["treeOutcomes"],"prob-trees-with-replacement":["treeOutcomes","treeProbability"],"prob-two-set-venn":["treeOutcomes","vennProbability"],
  "sets-two-counts":["vennProbability"],"prob-conditional-groups":["vennProbability","conditionalProbability"],
  "sets-three-regions":["treeOutcomes"]
};
export function publicLessonsFor(topicId:string){
  const first=publicLessonFor(topicId);
  if(!first)return [];
  const key=topicId.replace(/^igcse-0580-/,"") as keyof typeof pathLessons;
  const related=relatedLessons[key];
  return related?[first,...course.filter(item=>related.includes(item.id))]:[first];
}
type NumberReviewReader="number-classify"|"number-factors"|"number-prime-products"|"powers-mixed";
export type Section={reading?:typeof powerReaders[number]|keyof typeof pathLessons|NumberReviewReader|LowerReader;title:string;min:number;start:number;picks:number[];aim:string};
export type LessonEntry=typeof course[number]|LowerLesson|AdditionalLesson|AdvancedLesson;
export type Deck=LessonEntry & {
  reader:string; groups:Section[]; fullLesson:readonly Card[]; hour:number[]; allNumbers:number[];
  intro:Card; hook:string; objective:string; success:string; codes:string; homework:string;
  examples:string[][]; notes?:[string,string][];
};
export function inPure2(deck:Deck):Deck{
  if(!("paper" in deck)||deck.paper!=="p3")return deck;
  const entry=sharedPure2.find(item=>item.id===deck.id);
  if(!entry)return deck;
  const chapter=chapterOf(entry.section);
  return {...deck,...entry,codes:"9709 P2 · 2."+chapter+" "+advancedBooks.p2.chapters[chapter]+" · "+entry.name};
}
export function lessonBook(deck:Deck){
  if("programme" in deck)return "paper" in deck?advancedBooks[deck.paper]:additionalBook;
  return "stage" in deck?lowerBook(deck.stage):{
    course,chapters,chapterStarts,code:"0580",title:"IGCSE Mathematics",level:"Core & Extended",store:"0580"
  };
}
const topicBase="/courses/maths4u-0580/topics/igcse-0580-";
export function readingLinks(deck:Deck,group:Section){
  if("programme" in deck)return {reader:deck.reader,revision:deck.reader+"?view=revision"};
  const topic=group.reading;
  if("stage" in deck){
    const reader=topic&&topic.startsWith("lower-0862-")?lowerReaderPath(topic as LowerReader):deck.reader;
    return {reader,revision:reader+"?view=revision"};
  }
  const reader=topic?topicBase+(powerReaders.some(key=>key===topic)?"powers-"+topic:topic):deck.reader;
  const summary=reader.startsWith(topicBase+"number-");
  return {reader,revision:reader+(summary?"?view=number-summary":"?view=revision")};
}
export function lessonReader(lesson:LessonEntry & {sourcePath?:string}){
  if("paper" in lesson)return advancedReaderPath(lesson.sourcePath?"p3":lesson.paper,lesson.topic);
  if("programme" in lesson)return additionalReaderPath(lesson.topic);
  if("stage" in lesson)return lowerReaderPath(lesson.topic);
  return topicBase+(lesson.id==="roots"||Object.hasOwn(pathLessons,lesson.topic)?"":"number-")+lesson.topic;
}
export function assemble(lesson:LessonEntry,groups:Section[],cards:readonly Card[],
  intro:Pick<Card,"model"|"seed">,words:Pick<Deck,"hook"|"objective"|"success"|"codes"|"homework"|"examples"|"notes">):Deck{
  return {...lesson, ...words, groups, fullLesson:cards, allNumbers:cards.map(q=>q.n),
    hour:groups.flatMap(g=>g.picks),intro:{...cards[0],n:0,...intro},
    reader:lessonReader(lesson)};
}
export const sectionIndex=(groups:Section[],n:number)=>Math.max(0,groups.filter(g=>g.start<=n).length-1);
