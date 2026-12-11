import { z } from "zod";
import { rationalValue } from "./rational-answer";

export const probabilityValueKind = z.enum(["probability", "count", "number"]);
const id = z.string().regex(/^\d(?::\d)?$/);
const caption = z.string().min(1).max(120);
const slot = z.object({id,label:caption,given:z.string().max(40).optional()}).strict();
const slots = z.array(slot).max(8);
const pair = z.tuple([caption,caption]);
const labels = z.array(caption).min(2).max(6);
const selectionLabel = caption;
export const probabilityDiagram = z.discriminatedUnion("kind", [
  z.object({kind:z.literal("tree"),first:pair,second:pair,slots,selectionLabel}).strict(),
  z.object({kind:z.literal("grid"),rows:labels,cols:labels,slots:z.tuple([]),selectionLabel}).strict(),
  z.object({kind:z.literal("venn"),names:labels.max(3),slots,selectionLabel}).strict(),
  z.object({kind:z.literal("table"),rows:pair,cols:pair,slots,selectionLabel,
    rowTotals:z.tuple([caption,caption]),colTotals:z.tuple([caption,caption]),total:caption}).strict(),
]);
export type ProbabilityDiagram = z.infer<typeof probabilityDiagram>;

const response = z.object({slots:z.record(id,z.string().max(40)),selected:z.array(id).max(36),
  confirmed:z.boolean(),answer:z.string().max(40)}).strict();
const marking = z.object({slots:z.record(id,z.string()),target:z.array(id),answer:z.string(),entryMarks:z.number().int().min(0).max(2)}).strict();
export type ProbabilityDraft = z.infer<typeof response>;
export const emptyProbabilityDraft:ProbabilityDraft = {slots:{},selected:[],confirmed:false,answer:""};
export const probabilityDraftLimit = 1200;

export function probabilityOutcomes(diagram:ProbabilityDiagram) {
  switch(diagram.kind) {
    case "grid": return diagram.rows.flatMap((row,i)=>diagram.cols.map((col,j)=>({id:`${i}:${j}`,label:`(${row}, ${col})`})));
    case "tree": return diagram.first.flatMap((first,i)=>diagram.second.map((second,j)=>({id:String(2*i+j),label:`${first} → ${second}`})));
    default: return diagram.slots.map(({id,label})=>({id,label}));
  }
}

export function readProbabilityDraft(value:string):ProbabilityDraft | undefined {
  if (!value || value.length>probabilityDraftLimit) return;
  try {
    const result=response.safeParse(JSON.parse(value));
    return result.success ? result.data : undefined;
  } catch { return undefined; }
}

export function matchesProbabilityValue(value:string, expected:string, kind:z.infer<typeof probabilityValueKind>) {
  const input=probabilityNumber(value,kind), target=probabilityNumber(expected,kind);
  return !!input && !!target && input.numerator*target.denominator===target.numerator*input.denominator;
}

function probabilityNumber(value:string, kind:z.infer<typeof probabilityValueKind>) {
  const input=value.trim().replace(/⁄/g,"/");
  if (!/^(?:\+?\d+\s*\/\s*\d+|\+?(?:\d+(?:\.\d+)?|\.\d+)\s*%?)$/.test(input)) return;
  if (kind!=="probability" && input.endsWith("%")) return;
  const rational=rationalValue(input);
  if (!rational) return;
  if (kind==="probability" && rational.numerator>rational.denominator) return;
  if (kind==="count" && rational.numerator%rational.denominator!==BigInt(0)) return;
  return rational;
}

export function gradeProbabilityDiagram(diagram:ProbabilityDiagram, expected:string, answer:string) {
  const draft=readProbabilityDraft(answer) ?? emptyProbabilityDraft;
  const key=marking.parse(JSON.parse(expected));
  const blanks=diagram.slots.filter(slot=>slot.given===undefined);
  const entries=blanks.filter(slot=>matchesProbabilityValue(draft.slots[slot.id]??"",key.slots[slot.id],diagram.kind==="tree"?"probability":"count")).length;
  const choices=new Set(draft.selected);
  const selected=draft.confirmed && choices.size===draft.selected.length && choices.size===key.target.length
    && key.target.every(id=>choices.has(id));
  const final=matchesProbabilityValue(draft.answer,key.answer,"probability");
  const entryIds=new Set(blanks.map(slot=>slot.id));
  const outcomeIds=new Set(probabilityOutcomes(diagram).map(outcome=>outcome.id));
  const complete=!!probabilityNumber(draft.answer,"probability") && draft.confirmed && choices.size===draft.selected.length
    && draft.selected.every(id=>outcomeIds.has(id)) && Object.keys(draft.slots).every(id=>entryIds.has(id))
    && blanks.every(slot=>probabilityNumber(draft.slots[slot.id]??"",diagram.kind==="tree"?"probability":"count"));
  const correct=complete && entries===blanks.length && selected && final;
  const message=[blanks.length ? `Diagram entries: ${entries}/${blanks.length} correct.` : "",
    draft.confirmed ? `Selected outcomes: ${selected?"correct":"check the complete set"}.` : "Confirm the selected outcomes.",
    `Final probability: ${final?"correct":"check your answer"}.`,
    complete ? "" : "Fill every blank with a valid value and confirm your selection."].filter(Boolean).join(" ");
  const diagramMark=entries===blanks.length ? key.entryMarks : Number(key.entryMarks===2 && entries>=Math.ceil(blanks.length/2));
  return {complete,correct,message,automaticPoints:diagramMark+Number(final)};
}

export function probabilityFromAcceptedAnswer(key:string | undefined):ProbabilityDiagram | undefined {
  if (!key?.startsWith('{"checker":"arena-exact-v1"')) return;
  try {
    const format=JSON.parse(key).field?.igcse_format;
    if (format?.kind!=="probability-diagram") return;
    const result=probabilityDiagram.safeParse(format.diagram);
    return result.success ? result.data : undefined;
  } catch { return undefined; }
}
