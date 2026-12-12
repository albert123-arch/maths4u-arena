import type { ExactField } from "./exact-answer";
import type { Coordinate } from "./igcse-function-graphs-model";

export type FunctionsLab = "identify-machine" | "notation" | "domain-range" | "inverse-linear" | "inverse-restrictions" | "inverse-quadratic" | "quadratic-modulus" | "composition" | "combining-functions";
type Control = { key: string; label: string; initial: number } &
  ({ min: number; max: number; step?: number } | { options: readonly (readonly [number, string])[] });
const range = (key: string, label: string, min: number, max: number, initial: number, step?: number): Control =>
  ({ key, label, min, max, initial, step });
const slope = (key: string, values: number[], initial: number): Control =>
  ({ key, label: "Slope", initial, options: values.map(n => [n, String(n)]) });
const input = (initial: number) => range("u", "Input", -3, 3, initial, .5);
const inverseBranch: Control[] = [
  range("b", "Vertex x-coordinate", -2, 2, 1),
  range("c", "Vertex height", -2, 2, 0),
  { key: "branch", label: "Domain", initial: 1, options: [[1, "Right branch"], [-1, "Left branch"], [0, "All real inputs"]] },
  range("d", "Distance from vertex", 1, 2, 2),
];

export const functionsControls: Record<FunctionsLab, Control[]> = {
  "identify-machine": [{ key: "round", label: "Machine to identify", initial: 0, options: [[0, "Machine A"], [1, "Machine B"], [2, "Machine C"]] }],
  notation: [input(-2), range("a", "Multiplier", -4, 4, 3), range("b", "Constant term", -5, 5, -1)],
  "domain-range": [range("a", "Slope", -3, 3, -2), range("b", "Intercept", -3, 3, 1),
    range("lo", "Left endpoint (included)", -4, 0, -2), range("hi", "Right endpoint (excluded)", 1, 4, 3)],
  "inverse-linear": [input(1), slope("a", [2,-2,3,-3], 2), range("b", "Intercept", -3, 3, 2)],
  "inverse-restrictions": inverseBranch,
  "inverse-quadratic": [
    { key: "a", label: "Parabola opens", initial: -1, options: [[1, "Upwards"], [-1, "Downwards"]] },
    ...inverseBranch,
  ],
  "quadratic-modulus": [
    range("b", "Vertex x-coordinate", -2, 2, 1), range("c", "Original vertex height", -4, 3, -4),
    range("target", "Horizontal level k", -2, 6, 2),
  ],
  composition: [input(2), range("a", "Multiplier of f", 1, 4, 2), range("b", "Constant term of f", -4, 4, 3),
    range("c", "Constant term of g", -4, 4, -1),
    { key: "order", label: "Composition", initial: 0, options: [[0,"fg(x): apply g first"],[1,"gf(x): apply f first"]] }],
  "combining-functions": [range("c", "Shift of the inner function", -3, 3, 1), slope("a", [1,2,-2], 1),
    { key: "target", label: "Target output", initial: 9, options: [1,4,9,16,25].map(n => [n, String(n)]) }],
};

type Curve = { valueAt: (x: number) => number | null; kind: "function" | "inverse" | "guide"; after?: true; straight?: true };
type Point = { at: Coordinate; kind: Curve["kind"]; open?: true; after?: true; label?: string };
type Plot = { limit: number; curves: Curve[]; points: Point[]; segment?: [Coordinate, Coordinate] };
type MachineStep = { label: string; value: number; after?: true };
type FunctionsModel = {
  formula: string;
  prediction: ExactField;
  reasoning: string;
  result?: string;
  machine?: MachineStep[];
  plot?: Plot;
  examples?: readonly (readonly [number, number])[];
};

const shift = (b: number) => b < 0 ? String(b) : b ? "+" + b : "";
const linear = (a: number, b: number) => a === 0 ? String(b) : (a === 1 ? "" : a === -1 ? "-" : String(a)) + "x" + shift(b);
const numeric = (label: string, expected: number): ExactField => ({ key:"prediction",label,type:"number",expected:String(expected),
  igcse_format:{kind:"exact-feature"} });
const mirror: Curve = { kind: "guide", valueAt: x => x, straight: true };
const point = (at: Coordinate, kind: Curve["kind"], options?: Omit<Point, "at" | "kind">): Point => ({ at, kind, ...options });
const extent = (...values: number[]) => Math.max(5, Math.ceil(Math.max(...values.map(Math.abs))) + 1);
const machines = [
  { id: "add", label: "Add 4", multiplier: 1, offset: 4 },
  { id: "double", label: "Double", multiplier: 2, offset: 0 },
  { id: "both", label: "Double, then add 4", multiplier: 2, offset: 4 },
] as const;

export function functionsModel(lab: FunctionsLab, values: Record<string, number>): FunctionsModel {
  const { a, b, u, lo, hi, c, branch, d, order, target } = values;
  const f = (x: number) => a * x + b;
  const g = (x: number) => x * x + c;
  switch (lab) {
    case "identify-machine": {
      const machine = machines[values.round];
      const output = (x: number) => machine.multiplier * x + machine.offset;
      return {
        formula: "",
        examples: [0, 2, 5].map(x => [x, output(x)]),
        prediction: { key: "rule", label: "Which rule fits all three rows?", type: "choice", expected: machine.id,
          options: Object.fromEntries(machines.map(option => [option.id, option.label])) },
        result: String.raw`x=7\quad\Rightarrow\quad y=${output(7)}`,
        reasoning: `${machine.label} fits all three rows. Use the same rule with the new input 7.`,
      };
    }
    case "notation":
      return { formula: `f(x)=${linear(a,b)},\\quad x=${u}`, prediction: numeric("Predict the output", f(u)),
        machine: [{label:"Input",value:u}, {label:`Multiply by ${a}`,value:a*u,after:true},
          {label:`Add ${b}`,value:f(u),after:true}],
        reasoning: "Substitute the signed input in brackets, then multiply and add." };
    case "domain-range": {
      const start = f(lo), end = f(hi), low = Math.min(start,end), high = Math.max(start,end);
      const result = a === 0 ? `f(x)=${b}` : a > 0 ? `${low}\\leq f(x)<${high}` : `${low}<f(x)\\leq${high}`;
      const reasoning = a === 0 ? "The function is constant. Its output is attained at every allowed input."
        : a > 0 ? "The included left endpoint gives the lower bound." : "The excluded right endpoint gives the lower bound because the function decreases.";
      return { formula: `f(x)=${linear(a,b)},\\quad ${lo}\\leq x<${hi}`, prediction:numeric("Predict the lower range boundary",low),
        plot:{limit:extent(lo,hi,start,end),curves:[],segment:[[lo,start],[hi,end]],points:[point([lo,start],"function"),point([hi,end],"function",{open:true})]},
        reasoning,result };
    }
    case "inverse-linear": {
      const y = f(u);
      return { formula: `f(x)=${linear(a,b)},\\quad f^{-1}(${y})=?`, prediction:numeric("Predict the inverse value",u),
        machine:[{label:"Output of f",value:y}, {label:`Subtract ${b}`,value:y-b,after:true},{label:`Divide by ${a}`,value:u,after:true}],
        plot:{limit:extent(u,y,b),curves:[mirror,{kind:"function",valueAt:f,straight:true},{kind:"inverse",valueAt:x=>(x-b)/a,straight:true,after:true}],
          points:[point([u,y],"function",{label:"P"}),point([y,u],"inverse",{after:true,label:"P′"})]},
        reasoning: "Undo the addition, then undo the multiplication. Reflection in the diagonal exchanges the two coordinates." };
    }
    case "inverse-restrictions":
    case "inverse-quadratic": {
      const direction = lab === "inverse-quadratic" ? a : 1;
      const y = c + direction*d*d, left = b-d, right = b+d, selected = b+branch*d;
      const domain = branch === 0 ? "x\\in\\mathbb{R}" : `x${branch > 0 ? "\\geq" : "\\leq"}${b}`;
      const boundary = b === 0 ? "x" : `(x${shift(-b)})`;
      const original: Curve = { kind:"function", valueAt:x => branch*(x-b)>=0 ? direction*(x-b)**2+c : null };
      const guide: Curve = { kind:"guide",valueAt:()=>y,straight:true };
      return { formula:`f(x)=${direction < 0 ? "-" : ""}${boundary}^2${shift(c)},\\quad ${domain},\\quad f(x)=${y}`,
        prediction:branch ? numeric("Predict the inverse value",selected)
          : {key:"prediction",label:"Does an inverse function exist?",type:"choice",expected:"no",options:{yes:"Yes",no:"No"}},
        plot:{limit:extent(y,left,right),curves:[mirror,original,guide,
          ...(branch ? [{kind:"inverse" as const,valueAt:(x:number)=>direction*(x-c)>=0
            ? b+branch*Math.sqrt(direction*(x-c)) : null,after:true as const}] : [])],
          points:[point([b,c],"function"),...(branch ? [point([c,b],"inverse",{after:true}),
            point([selected,y],"function",{after:true}),point([y,selected],"inverse",{after:true})]
            : [point([left,y],"function",{after:true}),point([right,y],"function",{after:true})])]},
        reasoning:branch ? `The allowed input is ${selected}. It lies on the ${branch > 0 ? "right" : "left"} branch.` +
          (lab === "inverse-quadratic" ? ` The inverse accepts inputs ${direction > 0 ? "at least" : "at most"} ${c}.` : "")
          : `Both ${left} and ${right} give ${y}. Their common output would have two inverse values.` };
    }
    case "quadratic-modulus": {
      const boundary = b === 0 ? "x" : `(x${shift(-b)})`;
      const original = (x: number) => (x-b)**2+c;
      const squareValues = target < 0 ? [] : [...new Set([target-c, -target-c])].filter(value => value >= 0);
      const roots = squareValues.flatMap(value => value === 0 ? [b] : [b-Math.sqrt(value), b+Math.sqrt(value)]);
      return {
        formula: `y=\\left|${boundary}^2${shift(c)}\\right|,\\quad k=${target}`,
        prediction: numeric("Number of distinct intersections with y = k", roots.length),
        plot: { limit: extent(b, c, target, ...roots),
          curves: [
            { kind: "guide", valueAt: () => target, straight: true },
            { kind: "function", valueAt: original },
            { kind: "inverse", valueAt: x => Math.abs(original(x)), after: true },
          ],
          points: roots.map(x => point([x,target],"inverse",{after:true})) },
        reasoning: target < 0 ? "An absolute value cannot be negative, so there are no intersections."
          : `Blue is the original parabola. Teal is its modulus, which reflects negative outputs across the x-axis. The number of intersections is ${roots.length}. When k is zero the two algebraic branches coincide.`,
      };
    }
    case "composition": {
      const inner = order ? f(u) : g(u), result = order ? g(inner) : f(inner);
      return {formula:`f(x)=${linear(a,b)},\\quad g(x)=x^2${shift(c)},\\quad ${order ? "gf" : "fg"}(${u})=?`,
        prediction:numeric("Predict the composite output",result),
        machine:[{label:"Input",value:u},{label:order ? "Apply f" : "Apply g",value:inner,after:true},
          {label:order ? "Apply g" : "Apply f",value:result,after:true}],
        reasoning: `Apply ${order ? "f" : "g"} first. Use its output as the input of ${order ? "g" : "f"}.` };
    }
    case "combining-functions": {
      const roots = [(-Math.sqrt(target)-c)/a,(Math.sqrt(target)-c)/a].sort((left,right)=>left-right);
      return {formula:`f(x)=x^2,\\quad g(x)=${linear(a,c)},\\quad fg(x)=${target}`,
        prediction:{key:"prediction",label:"Find both values of x",type:"number",expected:JSON.stringify(roots.map(String)),igcse_format:{kind:"exact-root-set"}},
        plot:{limit:extent(target,...roots),curves:[{kind:"function",valueAt:x=>(a*x+c)**2},
          {kind:"guide",valueAt:()=>target,straight:true}],points:roots.map(x=>point([x,target],"inverse",{after:true,label:String(x)}))},
        result:`x=${roots.join("\\quad\\text{or}\\quad x=")}`,
        reasoning: "Take both signs of the square root, then undo the inner function. Each intersection gives one solution." };
    }
  }
}
