import type { StudyBlock, StudyLesson, StudySection } from "./study-lesson-model";

export type Investigation = {
  objective:string; tier:"Core & Extended"|"Extended"; prediction:string;
  prompt:string; tex?:string; hints:[meaning:string, connection:string, analogy:string];
};
export type CheckKey = [value:string,explanation:string];

export const numberEditions:Record<string,{chapter:string;version:string}> = {
  "igcse-0580-surds-exact-roots":{chapter:"0580-number-surds",version:"1.1.0"},
  "igcse-0580-surds-surds-operations":{chapter:"0580-number-surds",version:"1.1.0"},
  "igcse-0580-surds-surds-brackets":{chapter:"0580-number-surds",version:"1.1.0"},
  "igcse-0580-surds-single-denominators":{chapter:"0580-number-surds",version:"1.1.0"},
  "igcse-0580-surds-conjugates":{chapter:"0580-number-surds",version:"1.1.0"},
  "igcse-0580-exponential-growth-decay-growth":{chapter:"0580-number-exponential-growth-decay",version:"1.1.0"},
  "igcse-0580-exponential-growth-decay-decay":{chapter:"0580-number-exponential-growth-decay",version:"1.1.0"},
  "igcse-0580-exponential-growth-decay-recover-model":{chapter:"0580-number-exponential-growth-decay",version:"1.1.0"},
  "igcse-0580-exponential-growth-decay-thresholds":{chapter:"0580-number-exponential-growth-decay",version:"1.1.0"},
  "igcse-0580-money-totals-and-change":{chapter:"0580-number-money",version:"1.1.0"},
  "igcse-0580-money-exchange-rates":{chapter:"0580-number-money",version:"1.1.0"},
  "igcse-0580-money-simple-interest":{chapter:"0580-number-money",version:"1.1.0"},
  "igcse-0580-money-compound-interest":{chapter:"0580-number-money",version:"1.1.0"},
  "igcse-0580-time-units":{chapter:"0580-number-time",version:"1.1.0"},
  "igcse-0580-time-clocks":{chapter:"0580-number-time",version:"1.1.0"},
  "igcse-0580-time-elapsed":{chapter:"0580-number-time",version:"1.1.0"},
  "igcse-0580-time-timetables":{chapter:"0580-number-time",version:"1.1.0"},
  "igcse-0580-calc-enter-expressions":{chapter:"0580-number-calculator",version:"1.1.0"},
  "igcse-0580-calc-read-display":{chapter:"0580-number-calculator",version:"1.1.0"},
  "igcse-0580-calc-precision-and-checking":{chapter:"0580-number-calculator",version:"1.1.0"},
  "igcse-0580-calc-money-and-time-display":{chapter:"0580-number-calculator",version:"1.1.0"},
  "igcse-0580-percentages-amounts":{chapter:"0580-number-percentages",version:"1.1.0"},
  "igcse-0580-percentages-increase-decrease":{chapter:"0580-number-percentages",version:"1.1.0"},
  "igcse-0580-percentages-change-and-points":{chapter:"0580-number-percentages",version:"1.1.0"},
  "igcse-0580-percentages-reverse":{chapter:"0580-number-percentages",version:"1.1.0"},
  "igcse-0580-percentages-successive":{chapter:"0580-number-percentages",version:"1.1.0"},
  "igcse-0580-rates-pay-exchange":{chapter:"0580-number-rates",version:"1.1.0"},
  "igcse-0580-rates-flow-fuel":{chapter:"0580-number-rates",version:"1.1.0"},
  "igcse-0580-rates-compound-measures":{chapter:"0580-number-rates",version:"1.1.0"},
  "igcse-0580-rates-speed-units":{chapter:"0580-number-rates",version:"1.1.0"},
  "igcse-0580-rates-average-journeys":{chapter:"0580-number-rates",version:"1.1.0"},
  "igcse-0580-ratio-simplifying":{chapter:"0580-number-ratio-proportion",version:"1.1.0"},
  "igcse-0580-ratio-sharing":{chapter:"0580-number-ratio-proportion",version:"1.1.0"},
  "igcse-0580-ratio-scale":{chapter:"0580-number-ratio-proportion",version:"1.1.0"},
  "igcse-0580-ratio-best-value":{chapter:"0580-number-ratio-proportion",version:"1.1.0"},
  "igcse-0580-bounds-single-measurements":{chapter:"0580-number-limits-of-accuracy",version:"1.1.0"},
  "igcse-0580-bounds-error-intervals":{chapter:"0580-number-limits-of-accuracy",version:"1.1.0"},
  "igcse-0580-bounds-sums-products":{chapter:"0580-number-limits-of-accuracy",version:"1.1.0"},
  "igcse-0580-bounds-quotients-decisions":{chapter:"0580-number-limits-of-accuracy",version:"1.1.0"},
  "igcse-0580-estimation-rounding-places":{chapter:"0580-number-estimation",version:"1.1.0"},
  "igcse-0580-estimation-significant-figures":{chapter:"0580-number-estimation",version:"1.1.0"},
  "igcse-0580-estimation-estimate-calculations":{chapter:"0580-number-estimation",version:"1.1.0"},
  "igcse-0580-estimation-appropriate-accuracy":{chapter:"0580-number-estimation",version:"1.1.0"},
  "igcse-0580-standard-form-large-numbers":{chapter:"0580-number-standard-form",version:"1.1.0"},
  "igcse-0580-standard-form-small-numbers":{chapter:"0580-number-standard-form",version:"1.1.0"},
  "igcse-0580-standard-form-multiply-divide":{chapter:"0580-number-standard-form",version:"1.1.0"},
  "igcse-0580-standard-form-add-subtract":{chapter:"0580-number-standard-form",version:"1.1.0"},
  "igcse-0580-indices-integer-laws":{chapter:"0580-number-indices",version:"1.1.0"},
  "igcse-0580-indices-zero-negative":{chapter:"0580-number-indices",version:"1.1.0"},
  "igcse-0580-indices-mixed-integer":{chapter:"0580-number-indices",version:"1.1.0"},
  "igcse-0580-indices-fractional-extended":{chapter:"0580-number-indices",version:"1.1.0"},
  "igcse-0580-operations-signed":{chapter:"0580-number-four-operations",version:"1.1.0"},
  "igcse-0580-operations-decimal-add-subtract":{chapter:"0580-number-four-operations",version:"1.1.0"},
  "igcse-0580-operations-decimal-multiply-divide":{chapter:"0580-number-four-operations",version:"1.1.0"},
  "igcse-0580-operations-fraction-add-subtract":{chapter:"0580-number-four-operations",version:"1.1.0"},
  "igcse-0580-operations-fraction-multiply-divide":{chapter:"0580-number-four-operations",version:"1.1.0"},
  "igcse-0580-operations-operation-order":{chapter:"0580-number-four-operations",version:"1.1.0"},
  "igcse-0580-ordering-signed-values":{chapter:"0580-number-ordering",version:"1.1.0"},
  "igcse-0580-ordering-same-form":{chapter:"0580-number-ordering",version:"1.1.0"},
  "igcse-0580-ordering-mixed-forms":{chapter:"0580-number-ordering",version:"1.1.0"},
  "igcse-0580-fdp-fraction-forms":{chapter:"0580-number-equivalent-forms",version:"1.1.0"},
  "igcse-0580-fdp-terminating-decimals":{chapter:"0580-number-equivalent-forms",version:"1.1.0"},
  "igcse-0580-fdp-percentages":{chapter:"0580-number-equivalent-forms",version:"1.1.0"},
  "igcse-0580-fdp-recurring":{chapter:"0580-number-equivalent-forms",version:"1.1.0"},
  "igcse-0580-powers-squares":{chapter:"0580-number-powers",version:"1.1.0"},
  "igcse-0580-powers-cubes":{chapter:"0580-number-powers",version:"1.1.0"},
  "igcse-0580-powers-higher":{chapter:"0580-number-powers",version:"1.1.0"},
  "igcse-0580-powers-mixed":{chapter:"0580-number-powers",version:"1.1.0"},
  "igcse-0580-sets-notation":{chapter:"0580-number-sets",version:"1.1.0"},
  "igcse-0580-sets-two-regions":{chapter:"0580-number-sets",version:"1.1.0"},
  "igcse-0580-sets-two-counts":{chapter:"0580-number-sets",version:"1.1.0"},
  "igcse-0580-sets-three-regions":{chapter:"0580-number-sets",version:"1.1.0"},
};

export function numberEdition(id:string,version?:string) {
  if (!Object.hasOwn(numberEditions,id)) return;
  const entry=numberEditions[id];
  if(entry.version===version) return entry;
}

// The caller supplies already filtered public sections. Never extract paper tasks,
// grading records, historical versions or staff guidance into the lesson.
export function lessonMaterials(study:StudyLesson) {
  const select=<K extends StudyBlock["kind"]>(kind:K)=>study.sections.flatMap(section=>
    section.blocks.flatMap(block=>block.kind===kind?[{block:block as StudyBlock & {kind:K},section}]:[]));
  const labs=study.sections.flatMap(section=>section.blocks.flatMap(block=>
    block.kind.endsWith("Lab")?[{section,block}]:[]));
  return {labs,checks:select("check"),examples:select("example"),keys:select("key"),errors:select("mistake")};
}

export function tier(section:StudySection) {
  return section.syllabusTier==="extended" || section.level==="extension" || /extended/i.test(section.title+" "+section.label)
    ? "Extended" : "Core & Extended";
}
