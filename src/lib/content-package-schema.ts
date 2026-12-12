import { z } from "zod";
import {mechanicsAnswerSchema} from "./mechanics-answer-spec";
import {igcseAnswerFormat} from "./igcse-answer-format";
import {isAlgebraicAnswerForm,isLineAnswerForm} from "./exact-answer";
import { answerRequirementSchema } from "./answer-requirement";
const id = z.string().regex(/^[a-zA-Z0-9_-]{2,80}$/);
// ImportRecord.sourceProject fits 50 characters including the arena-package- prefix.
const packageKey = id.max(36);
const html = z.string().min(1).max(100000);
const criterion = z.object({ code: z.string().max(20), marks: z.number().int().positive().max(100), description_html: html, guidance_html: z.string().optional() }).strict();
const field = z.object({ answer_requirement: answerRequirementSchema.optional(), mechanics:mechanicsAnswerSchema.optional(), igcse_format:igcseAnswerFormat.optional(), key: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/), label: z.string().min(1), type: z.enum(["number", "approximate", "polynomial", "expression", "equation", "set", "choice", "pairs", "ratio", "matrix"]), expected: z.union([z.string(), z.array(z.string())]), variables: z.array(z.string()).max(4).optional(), dimension:z.number().int().min(2).max(3).optional(), complex:z.literal(true).optional(), pgf:z.literal(true).optional(), options: z.record(z.string(), z.string()).optional(), form: z.enum(["expanded", "monic", "collected", "factorised", "completed-square", "reduced-fraction", "line-slope", "line-vertical", "line-general"]).optional(), absolute_tolerance:z.number().finite().positive().max(2).optional(), graph_estimate:z.literal(true).optional(), significant_figures:z.literal(3).optional(), minimum:z.number().finite().optional(), maximum:z.number().finite().optional(), rows:z.number().int().min(1).max(3).optional(), columns:z.number().int().min(1).max(3).optional(), vectorMode:z.enum(["direction","unit"]).optional(), geometry:z.enum(["line","plane"]).optional(), left_zero:z.string().min(1).max(400).optional(), constant:z.discriminatedUnion("kind",[z.object({kind:z.literal("pi")}).strict(),z.object({kind:z.literal("log")}).strict(),z.object({kind:z.literal("exp"),argument:z.string().min(1).max(100)}).strict()]).optional() }).strict().superRefine((f,c)=>{
  if (f.answer_requirement && (typeof f.expected !== "string" || f.igcse_format || f.mechanics || f.constant || f.form || f.variables?.length
    || (f.type !== "number" && !(f.type === "ratio" && f.answer_requirement.kind === "simplest-ratio")))) {
    c.addIssue({ code: "custom", message: "Answer requirements apply to standalone numeric or ratio fields" });
  }
  if(f.igcse_format&&(f.type!=="number"||typeof f.expected!=="string"||f.mechanics||f.constant||f.variables?.length||f.form))
    c.addIssue({code:"custom",message:"IGCSE answer formats require a numeric field and a standalone immutable key"});
  if(f.pgf&&(f.type!=="expression"||f.variables?.length!==1||f.constant||f.form))c.addIssue({code:"custom",message:"PGF algebra requires one named expression variable"});
  if(f.constant&&(f.type!=="number"||typeof f.expected!=="string"||f.variables?.length||f.form))c.addIssue({code:"custom",message:"Exact constants require one exact scalar field"});
  if(f.complex&&(f.type!=="pairs"||f.dimension!==2||f.variables?.length||f.form))c.addIssue({code:"custom",message:"Complex values require an exact two-component field"});
  if(f.dimension!==undefined&&f.type!=="pairs")c.addIssue({code:"custom",message:"A coordinate dimension requires a point field"});
  if(f.geometry&&(f.type!=="matrix"||f.rows!==3||f.columns!==(f.geometry==="line"?2:3)||f.variables?.length||f.vectorMode||f.left_zero!==undefined))c.addIssue({code:"custom",message:"An affine line or plane requires constant position/direction columns"});
  if(f.vectorMode&&(f.type!=="matrix"||![2,3].includes(f.rows??0)||f.columns!==1||f.variables?.length||f.left_zero!==undefined))c.addIssue({code:"custom",message:"Vector equivalence requires an exact constant 2 or 3 by 1 column"});
  if(f.type==="matrix") {
    if(typeof f.expected!=="string"||!f.rows||!f.columns||(f.variables?.length??0)>1||f.form)c.addIssue({code:"custom",message:"Matrix fields need an ordered shape and at most one symbolic variable"});
    if(f.left_zero!==undefined&&(f.rows!==2||f.columns!==2||f.variables?.length))c.addIssue({code:"custom",message:"A null-product witness must be a constant 2 by 2 matrix"});
  } else if(f.rows!==undefined||f.columns!==undefined||f.left_zero!==undefined)c.addIssue({code:"custom",message:"Matrix descriptors require a matrix field"});
  if(f.type==="expression"&&(typeof f.expected!=="string"||f.variables?.length!==1))c.addIssue({code:"custom",message:"A rational expression needs one declared variable"});
  if(f.form==="expanded"&&f.type!=="polynomial")c.addIssue({code:"custom",message:"Expanded form requires a polynomial field"});
  if(f.form==="monic"&&(f.type!=="equation"||f.variables?.length!==1))c.addIssue({code:"custom",message:"Monic form requires an equation in one declared variable"});
  if(isLineAnswerForm(f.form)&&(f.type!=="equation"||f.variables?.join(",")!=="x,y"))c.addIssue({code:"custom",message:"Line forms require an exact coordinate equation"});
  const algebraicForm = isAlgebraicAnswerForm(f.form);
  if(algebraicForm&&(f.type!=="polynomial"||typeof f.expected!=="string"||!f.variables?.length||f.mechanics
    || f.form==="completed-square"&&f.variables.length!==1))c.addIssue({code:"custom",message:"An algebraic form requires an exact polynomial in declared variables"});
  if(f.variables?.length===4&&!algebraicForm)c.addIssue({code:"custom",message:"Four variables require an algebraic form"});
  if(f.type==="approximate"){
    const target=typeof f.expected==="string"&&f.expected.trim()!==""?Number(f.expected):NaN;
    if(!Number.isFinite(target)||f.absolute_tolerance===undefined||f.absolute_tolerance>(f.graph_estimate?2:1)||f.variables?.length||f.form||(f.graph_estimate&&f.significant_figures))c.addIssue({code:"custom",message:"Approximate fields need a finite scalar target and explicit tolerance"});
    if(f.minimum!==undefined&&target<f.minimum||f.maximum!==undefined&&target>f.maximum||f.minimum!==undefined&&f.maximum!==undefined&&f.minimum>f.maximum)c.addIssue({code:"custom",message:"Invalid approximate bounds"});
  }else if(f.absolute_tolerance!==undefined||f.graph_estimate||f.significant_figures!==undefined||f.minimum!==undefined||f.maximum!==undefined)c.addIssue({code:"custom",message:"Tolerance, rounding and bounds require an approximate field"});
});
const question = z.object({ id, family_uid: id, lesson: id, title: z.string().min(1).max(191), collection: z.enum(["short", "variant", "exam"]),
  prompt_html: html, answer_html: html, solution_html: html, hint_html: html, marks: z.number().int().positive().max(100), difficulty: z.number().int().min(1).max(5),
  fields: z.array(field).max(12), parts: z.array(z.object({ label: z.string().max(20), marking_criteria: z.array(criterion).min(1) }).strict()).min(1),
  provenance: z.object({ original_id: z.string(), original_uid: z.string(), archiveTaskId: z.string(), similarity: z.number().min(0).max(1).optional(), sourceSha256: z.string().length(64), ownerProvenance: z.record(z.string(), z.unknown()) }).strict().optional(),
  verification: z.string().min(1), variant_index: z.number().int().min(0).max(3).optional(),
  paper_numbers: z.array(z.number().int().min(1).max(4)).min(1).max(4).optional(),
}).strict();
export const contentPackageSchema = z.object({ schema_version: z.literal(1), practice_pool:z.literal(true).optional(), key: packageKey, version: z.string().regex(/^\d+\.\d+\.\d+$/),
  course: z.object({ slug: z.string().regex(/^[a-z0-9-]{2,120}$/), title: z.string().min(1), code: z.string(), direction: z.string() }).strict(),
  chapter: z.object({ id, slug: z.string(), title: z.string().min(1), position: z.number().int().nonnegative() }).strict(),
  source: z.object({ sha256: z.string().length(64), supplied: z.number().int(), held: z.array(z.object({ id:z.string(), title:z.string(), reason:z.string(), similarity:z.number() }).strict()) }).strict(),
  lessons: z.array(z.object({ key:id, id, title:z.string().min(1), summary:z.string().min(1), objective:z.string().min(1), before:html, ideas:html, method:html, mistakes:z.array(z.string()).min(3).max(5),
    examples:z.array(z.object({ title:z.string(),question:html,solution:html,verification:z.string() }).strict()).min(3).max(4),
  }).strict()).min(1), questions:z.array(question).min(1), marking_status:z.literal("DRAFT"),
  assets:z.array(z.object({question_uid:id,file_id:id,path:z.string().regex(/^content\/original\/[a-zA-Z0-9_-]+\/[a-zA-Z0-9_-]+\/[a-f0-9]{64}\.(png|svg)$/),sha256:z.string().regex(/^[a-f0-9]{64}$/),size:z.number().int().positive().max(8*1024*1024),width:z.number().int().positive().max(10000),height:z.number().int().positive().max(10000),mime:z.enum(["image/png","image/svg+xml"]),role:z.enum(["STATEMENT","SOLUTION"]),caption:z.string().max(500)}).strict()).max(900).optional(),
}).strict().superRefine((p,c)=>{
  const fail=(message:string)=>c.addIssue({code:"custom",message});
  if(new Set(p.questions.map(q=>q.id)).size!==p.questions.length)fail("Duplicate question identity");
  if(new Set(p.lessons.map(l=>l.id)).size!==p.lessons.length||new Set(p.lessons.map(l=>l.key)).size!==p.lessons.length)fail("Duplicate lesson identity");
  const media=p.assets??[];
  if (media.length>500 && p.key!=="0580-transformations-vectors") fail("Too many package assets");
  if(new Set(media.map(a=>a.question_uid+":"+a.file_id+":"+a.role)).size!==media.length)fail("Duplicate asset placement");
  const identities=new Map<string,string>();
  for(const a of media){
    const descriptor=JSON.stringify([a.path,a.sha256,a.size,a.width,a.height,a.mime]);
    if(identities.has(a.file_id)&&identities.get(a.file_id)!==descriptor)fail("Conflicting asset identity");
    identities.set(a.file_id,descriptor);
  }
  for(const a of media){
    if(!p.questions.some(q=>q.id===a.question_uid))fail("Unmapped asset: "+a.file_id);
    if(!a.file_id.startsWith("pkg_")||!a.file_id.endsWith(a.sha256)||!a.path.endsWith("/"+a.sha256+(a.mime==="image/png"?".png":".svg")))fail("Asset hash identity mismatch");
    if(a.width*a.height>40000000)fail("Asset pixel limit");
  }
  for(const q of p.questions.filter(q=>q.variant_index!==undefined)){
    const family=p.questions.filter(r=>r.family_uid===q.family_uid);
    if(q.collection!=="exam"||family.length!==4||new Set(family.map(r=>r.variant_index)).size!==4||family.some(r=>r.lesson!==q.lesson||r.variant_index===undefined))fail("Incomplete exam family: "+q.id);
  }
  for(const q of p.questions){
    if(!p.lessons.some(l=>l.key===q.lesson))fail("Unmapped lesson: "+q.id);
    if(q.parts.flatMap(p=>p.marking_criteria).reduce((s,r)=>s+r.marks,0)!==q.marks)fail("Mark total: "+q.id);
    if(q.collection!=="exam"&&!q.fields.length)fail("Quick check needs a complete answer: "+q.id);
    const drawing=q.fields[0]?.igcse_format;
    if(q.fields.some(f=>f.igcse_format?.kind==="transformation-drawing")
      && (p.key!=="0580-transformations-vectors"||q.fields.length!==1||drawing?.kind!=="transformation-drawing"
        || q.collection!=="short"||q.marks!==(drawing.grid.intermediate ? 3 : 2)))fail("Invalid transformation drawing: "+q.id);
    if(q.fields.some(f=>f.igcse_format?.kind==="statistics-chart")
      && (p.key!=="0580-statistics" || q.collection!=="short" || q.fields[0].igcse_format?.kind!=="statistics-chart"
        || q.fields.filter(f=>f.igcse_format?.kind==="statistics-chart").length!==1 || q.marks<=q.fields.length))
      fail("Invalid statistics chart: "+q.id);
    if(q.fields.some(f=>f.igcse_format?.kind==="probability-diagram")
      && (p.key!=="0580-probability" || q.collection!=="short" || q.fields.length!==1 || ![3,4,5].includes(q.marks)))
      fail("Invalid probability diagram: "+q.id);
    if(q.fields.some(f=>f.type==='choice'&&(!f.options||typeof f.expected!=='string'||!f.options[f.expected])))fail("Invalid choice: "+q.id);
    for(const text of [q.title,q.prompt_html,q.hint_html,q.solution_html,q.answer_html])if(/Maths4U Original|teacher review pending|AI-assisted|\b(?:June|November)\s+20\d{2}\s+p\d+\s+q\d+/i.test(text))fail("Editorial metadata in teaching content: "+q.id);
  }
  const defaultQuickLimit = p.practice_pool ? 40 : p.course.code === "0862" ? 24 : 10;
  for (const lesson of p.lessons) {
    // Each of these lessons combines two Money source sections and retains all earlier checks.
    const combinedMoneyLesson = p.practice_pool && p.key === "0580-number-money"
      && (lesson.key === "totals-and-change" || lesson.key === "exchange-rates");
    const quickLimit = combinedMoneyLesson ? 43 : defaultQuickLimit;
    const quickCount = p.questions.filter(q => q.lesson === lesson.key && q.collection !== "exam").length;
    if (quickCount < 6 || quickCount > quickLimit) fail(`Each lesson needs 6–${quickLimit} quick checks: ${lesson.key}`);
  }
});
export type ContentPackage = z.infer<typeof contentPackageSchema>;
export type PackageQuestion = ContentPackage["questions"][number];
