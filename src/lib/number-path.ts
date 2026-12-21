import type { StudyBlock, StudyLesson, StudySection } from "./study-lesson-model";

export type Investigation = {
  objective:string; tier:"Core & Extended"|"Extended"; prediction:string;
  prompt:string; hints:[meaning:string, connection:string, analogy:string];
};
export type CheckKey = [value:string,explanation:string];

export const numberEditions:Record<string,{chapter:string;version:string}> = {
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
  return section.syllabusTier==="extended" || section.level==="extension" || /extended/i.test(section.label)
    ? "Extended" : "Core & Extended";
}
