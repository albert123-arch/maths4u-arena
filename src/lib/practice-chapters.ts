// Only reviewed chapters can be selected. A URL never supplies a package or lesson ID.
export const practiceChapters = [
  {slug:"mensuration", title:"Mensuration", anchor:"igcse-0580-mensuration-cones", topic:"cones", paper:1},
  {slug:"number-types", title:"Types of number", anchor:"igcse-0580-number-classify", topic:"classify", paper:0},
  {slug:"number-sets", title:"Sets and Venn diagrams", anchor:"igcse-0580-sets-notation", topic:"notation", paper:0},
  {slug:"number-powers", title:"Powers and roots", anchor:"igcse-0580-powers-squares", topic:"squares", paper:0},
  {slug:"number-equivalent-forms", title:"Fractions, decimals and percentages", anchor:"igcse-0580-fdp-fraction-forms", topic:"fractions", paper:0},
  {slug:"number-ordering", title:"Ordering", anchor:"igcse-0580-ordering-signed-values", topic:"signed-values", paper:0},
  {slug:"number-four-operations", title:"The four operations", anchor:"igcse-0580-operations-signed", topic:"signed", paper:0},
  {slug:"number-indices", title:"Indices I", anchor:"igcse-0580-indices-integer-laws", topic:"integer-laws", paper:0},
  {slug:"number-standard-form", title:"Standard form", anchor:"igcse-0580-standard-form-large-numbers", topic:"large-numbers", paper:1},
  {slug:"number-estimation", title:"Estimation", anchor:"igcse-0580-estimation-rounding-places", topic:"rounding-places", paper:1},
  {slug:"number-limits-of-accuracy", title:"Limits of accuracy", anchor:"igcse-0580-bounds-single-measurements", topic:"single-measurements", paper:1},
  {slug:"number-ratio-proportion", title:"Ratio and proportion", anchor:"igcse-0580-ratio-simplifying", topic:"simplifying", paper:1},
  {slug:"number-rates", title:"Rates", anchor:"igcse-0580-rates-pay-exchange", topic:"pay-exchange", paper:1},
  {slug:"number-percentages", title:"Percentages", anchor:"igcse-0580-percentages-amounts", topic:"amounts", paper:1},
  {slug:"number-calculator", title:"Using a calculator", anchor:"igcse-0580-calc-enter-expressions", topic:"enter-expressions", paper:3},
  {slug:"number-time", title:"Time", anchor:"igcse-0580-time-units", topic:"units", paper:1},
  {slug:"number-money", title:"Money", anchor:"igcse-0580-money-totals-and-change", topic:"totals-and-change", paper:1},
  {slug:"number-exponential-growth-decay", title:"Exponential growth and decay (Extended)", anchor:"igcse-0580-exponential-growth-decay-growth", topic:"growth", paper:2},
  {slug:"number-surds", title:"Surds", anchor:"igcse-0580-surds-exact-roots", topic:"exact-roots", paper:2},
];

export const practiceChapter=(slug:unknown)=>practiceChapters.find(item=>item.slug===slug);
