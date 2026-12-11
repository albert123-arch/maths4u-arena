import { z } from "zod";

const point = z.tuple([z.number().finite(),z.number().finite()]);
const vertices = z.array(point).max(8);
const reference = z.discriminatedUnion("kind",[
  z.object({kind:z.literal("centre"),point}).strict(),
  z.object({kind:z.literal("mirror"),line:z.tuple([z.number().finite(),z.number().finite(),z.number().finite()])})
    .strict().refine(({line:[a,b]})=>a!==0 || b!==0),
]);
export const drawingGrid = z.object({
  source:vertices.min(3), extent:z.number().int().min(3).max(24), snap:z.union([z.literal(1),z.literal(.5)]),
  references:z.array(reference).max(2), intermediate:z.boolean(),
}).strict();
const outline = z.object({vertices,closed:z.boolean()}).strict();
const submission = outline.extend({stage:vertices.min(3).optional()}).strict();
const markingKey = z.object({final:vertices.min(3),stage:vertices.min(3).optional()}).strict();

export type GridPoint = z.infer<typeof point>;
export type DrawingGrid = z.infer<typeof drawingGrid>;
export type DrawingDraft = z.infer<typeof submission>;
export const emptyDrawing:DrawingDraft = {vertices:[],closed:false};

export function readDrawingDraft(value:string):DrawingDraft | undefined {
  if (value.length>400) return;
  try {
    const result = submission.safeParse(JSON.parse(value));
    return result.success ? result.data : undefined;
  } catch { return undefined; }
}

export function onDrawingGrid([x,y]:GridPoint, grid:Pick<DrawingGrid,"extent"|"snap">) {
  return Math.abs(x)<=grid.extent && Math.abs(y)<=grid.extent && Number.isInteger(x/grid.snap) && Number.isInteger(y/grid.snap);
}

export function samePolygonBoundary(input:GridPoint[], expected:GridPoint[], closed:boolean) {
  if (!closed || input.length<3 || input.length!==expected.length || new Set(input.map(p=>p.join(","))).size!==input.length) return false;
  const equals = ([x,y]:GridPoint,[a,b]:GridPoint)=>x===a && y===b;
  const start = expected.findIndex(p=>equals(input[0],p));
  if (start<0) return false;
  const n = expected.length;
  return [1,-1].some(direction=>input.every((p,index)=>equals(p,expected[(start+n+direction*index)%n])));
}

export function gradeTransformationDrawing(grid:DrawingGrid, expected:string, input:string) {
  const draft=readDrawingDraft(input);
  if (!draft || draft.stage && !grid.intermediate ||
    ![...draft.vertices,...(draft.stage??[])].every(p=>onDrawingGrid(p,grid))) return undefined;
  // Only server-side call sites hold this key. Client code renders the grid separately.
  const key=markingKey.parse(JSON.parse(expected));
  if (grid.intermediate!==!!key.stage) throw Error("INVALID_DRAWING_KEY");
  const correct=samePolygonBoundary(draft.vertices,key.final,draft.closed);
  const verticesCorrect=draft.vertices.length===key.final.length && new Set(draft.vertices.map(p=>p.join(","))).size===key.final.length
    && draft.vertices.every(([x,y])=>key.final.some(([u,v])=>u===x&&v===y));
  const stage=key.stage && draft.stage ? samePolygonBoundary(draft.stage,key.stage,true) : undefined;
  const feedback=!draft.closed ? "Close the polygon before checking." : draft.vertices.length!==key.final.length
    ? "Use the same number of corners as the original shape."
    : correct ? "The final polygon is correct." : "Check each corner and connect the vertices in boundary order.";
  return {correct,verticesCorrect,stage,feedback};
}

export function drawingFromAcceptedAnswer(key:string | undefined):DrawingGrid | undefined {
  if (!key?.startsWith('{"checker":"arena-exact-v1"')) return;
  try {
    const format=JSON.parse(key).field?.igcse_format;
    if (format?.kind!=="transformation-drawing") return;
    const result=drawingGrid.safeParse(format.grid);
    return result.success ? result.data : undefined;
  } catch { return undefined; }
}
