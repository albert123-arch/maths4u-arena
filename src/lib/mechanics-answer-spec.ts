import {z} from "zod";
const expression=z.string().min(1).max(400);
const scalar=z.object({kind:z.literal("scalar"),expected:expression,precision:z.enum(["exact","3sf","1dp"]),unit:z.string().max(30).default("")}).strict();
const symbolic=z.object({kind:z.literal("symbolic"),expected:expression,variables:z.array(z.string().regex(/^[a-z]$/)).max(3),unit:z.string().max(30).default("")}).strict();
const component=z.union([scalar,symbolic]);
const name=z.string().regex(/^(?:[a-z]|theta|phi|omega|mu)$/);
const formula=z.object({kind:z.literal('formula'),expected:expression,variables:z.array(name).min(1).max(8),positive:z.array(name).max(8),unit:z.string().max(30).default('')}).strict().refine(f=>new Set(f.variables).size===f.variables.length&&f.positive.every(v=>f.variables.includes(v)));
const motionFormula = z.object({ kind: z.literal("motionFormula"), expected: expression, unit: z.string().max(30),
  lower: z.literal(0).nullable(), upper: z.number().int().positive().max(1000).nullable(), lowerOpen: z.boolean() }).strict()
  .refine(f => f.lower !== null || f.upper === null && !f.lowerOpen);
const interval = z.object({kind:z.literal("interval"),lower:scalar,upper:scalar,lowerInclusive:z.boolean(),upperInclusive:z.boolean(),variable:z.string().regex(/^(?:[a-zA-Z](?:\^2)?|theta|omega|mu)$/)}).strict();
const intervalUnion = z.object({ kind: z.literal("intervalUnion"), intervals: z.array(interval).min(2).max(4) }).strict()
  .refine(({ intervals: [first, ...rest] }) => rest.every(item => item.variable === first.variable && item.lower.unit === first.lower.unit));
export const mechanicsAnswerSchema=z.union([component,formula,motionFormula,z.object({kind:z.literal("classification"),accepted:z.array(z.string().min(1).max(180)).min(1).max(12)}).strict(),z.object({kind:z.enum(["pair","set"]),items:z.array(component).min(2).max(4)}).strict(),interval,intervalUnion]);
export type MechanicsAnswer=z.infer<typeof mechanicsAnswerSchema>;
export type MechanicsInput={shape:MechanicsAnswer["kind"];unit?:string;precision?:"exact"|"3sf"|"1dp";variable?:string};
export function mechanicsInput(spec:MechanicsAnswer):MechanicsInput {
 if (spec.kind === "intervalUnion") return { ...mechanicsInput(spec.intervals[0]), shape: spec.kind };
 return {shape:spec.kind,...(spec.kind==="interval"?{unit:spec.lower.unit,precision:spec.lower.precision,variable:spec.variable}:{}),...("unit" in spec?{unit:spec.unit}:{}),...("precision" in spec?{precision:spec.precision}:{})};
}
