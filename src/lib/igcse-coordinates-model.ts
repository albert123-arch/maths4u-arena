import type { ExactField } from "./exact-answer";
import type { Coordinate } from "./igcse-function-graphs-model";

export type CoordinatesLab = "coordinates" | "drawing-lines" | "grid-gradients" | "coordinate-gradients" |
  "midpoint-length" | "equations" | "general-form-lines" | "parallel" | "perpendicular" | "perpendicular-bisectors";
type Control = { key: string; label: string; initial: number; min: number; max: number };
const slider = (key: string, label: string, initial: number, min = -5, max = 5): Control => ({ key,label,initial,min,max });
const endpoints = [slider("a","A x-coordinate",-3),slider("b","A y-coordinate",1),
  slider("c","B x-coordinate",3),slider("d","B y-coordinate",-2)];
const slope = [slider("a","Gradient",1,-2,2),slider("b","Intercept",1,-4,4)];
const direction = [slider("a","Run",3),slider("b","Rise",2),slider("c","P x-coordinate",1),slider("d","P y-coordinate",-2)];
export const coordinatesControls: Record<CoordinatesLab, Control[]> = {
  coordinates: [slider("a","Point",1,1,5)],
  "drawing-lines": slope,
  "grid-gradients": endpoints,
  "coordinate-gradients": endpoints,
  "midpoint-length": endpoints,
  equations: slope,
  "general-form-lines": [slider("a","Coefficient of x",2,-4,4),slider("b","Coefficient of y",3,-4,4)],
  parallel: direction,
  perpendicular: direction,
  "perpendicular-bisectors": endpoints,
};

const locatorCases: Coordinate[] = [[-3,2],[0,4],[4,-2],[-2,-3],[3,0]];
type PlotKind = "geometry" | "construction" | "guide";
export type CoordinateStroke = { kind: PlotKind; start: Coordinate; end: Coordinate; infinite?: true; after?: true };
type CoordinateMarker = { at: Coordinate; label: string; after?: true };
type Model = {
  statement: string;
  expected: ExactField;
  reasoning: string;
  result?: string;
  strokes: CoordinateStroke[];
  markers: CoordinateMarker[];
  xLimit?: number;
  yLimit?: number;
  lineTable?: [number,number][];
};

const mark = (at: Coordinate,label: string,after?: true): CoordinateMarker => ({at,label,after});
const join = (start: Coordinate,end: Coordinate,kind: PlotKind = "geometry",after?: true): CoordinateStroke => ({start,end,kind,after});
const through = (p: Coordinate,dx: number,dy: number,kind: PlotKind = "geometry",after?: true): CoordinateStroke =>
  ({...join(p,[p[0]+dx,p[1]+dy],kind,after),infinite:true});
const pair = ([x,y]: Coordinate) => `(${x}, ${y})`;
const numeric = (label: string,expected: string | number): ExactField => ({key:"prediction",label,type:"number",expected:String(expected),
  igcse_format:{kind:"exact-feature"}});
const pairCheck = (label: string,at: Coordinate): ExactField => ({key:"prediction",label,type:"number",expected:JSON.stringify(at.map(String)),
  igcse_format:{kind:"exact-coordinate-pair"}});
const choose = (label: string,value: string,options: Record<string,string>): ExactField => ({key:"prediction",label,type:"choice",expected:value,options});
const noDirection = () => choose("Is the gradient defined by these points?","no",{yes:"Yes",no:"No"});

function fraction(n: number,d: number) {
  if (d<0) { n=-n; d=-d; }
  let a=Math.abs(n),b=d;
  while (b) [a,b]=[b,a%b];
  return d===a ? String(n/a) : `${n/a}/${d/a}`;
}

const texNumber = (value: string) => value.replace(/^(-?)(\d+)\/(\d+)$/, "$1\\frac{$2}{$3}");
const shift = (value: string) => value.startsWith("-") ? texNumber(value) : value==="0" ? "" : "+"+texNumber(value);
const term = (coefficient: string, variable: string) => coefficient==="0" ? "" :
  coefficient==="1" ? variable : coefficient==="-1" ? "-"+variable : texNumber(coefficient)+variable;
const gradient = (dx: number,dy: number) => dx ? fraction(dy,dx) : "undefined";
const gradientCheck = (label: string,dx: number,dy: number): ExactField => dx ? numeric(label,gradient(dx,dy))
  : {key:"prediction",label,type:"number",expected:"undefined",igcse_format:{kind:"undefined-gradient"}};
const lineFormula = (dx: number,dy: number,[x,y]: Coordinate) => {
  if (!dx) return "x="+texNumber(fraction(2*x,2));
  const m=fraction(dy,dx), c=fraction(2*y*dx-2*x*dy,2*dx);
  return "y="+(dy ? term(m,"x")+shift(c) : texNumber(c));
};

export function coordinatesModel(lab: CoordinatesLab,values: Record<string,number>,doubleYScale = false): Model {
  const {a,b,c,d}=values;
  const A: Coordinate=[a,b], B: Coordinate=[c,d];
  const dx=c-a,dy=d-b, distinct=dx!==0||dy!==0;
  const M: Coordinate=[(a+c)/2,(b+d)/2];
  const endpointsText=`A${pair(A)},\\quad B${pair(B)}`;
  const markers=[mark(A,"A"),mark(B,"B")];
  const triangle=[join(A,[c,b],"guide",true),join([c,b],B,"guide",true)];
  switch (lab) {
    case "coordinates": {
      const point=locatorCases[a-1];
      return {statement:"P",expected:pairCheck("Read the coordinates of P",point),result:`P${pair(point)}`,
        markers:[mark(point,"P")],strokes:[join([0,0],[point[0],0],"guide",true),join([point[0],0],point,"guide",true)],
        reasoning:"Read the horizontal coordinate first, then the vertical coordinate."};
    }
    case "drawing-lines":
    case "equations": {
      const drawing=lab==="drawing-lines", valueAt=(x:number)=>a*x+b;
      const limit=Math.max(8,Math.abs(valueAt(-4)),Math.abs(valueAt(4)));
      return {statement:drawing ? lineFormula(1,a,[0,b])+",\\quad -4\\leq x\\leq4" : "\\text{Find the y-intercept of the line.}",
        expected:numeric(drawing ? "Predict y at x = 2" : "Predict the y-intercept",drawing ? valueAt(2) : b),
        result:lineFormula(1,a,[0,b]),xLimit:limit,yLimit:limit,
        strokes:[drawing ? join([-4,valueAt(-4)],[4,valueAt(4)],"geometry",true) : through([0,b],1,a)],
        markers:[mark([0,b],"C",true)],
        ...(drawing&&{lineTable:[-2,0,2].map(x=>[x,valueAt(x)] as [number,number])}),
        reasoning:drawing ? "Two distinct points determine a line. Use the third table value to check the straight line." :
          "At the y-intercept, x is zero. Read the signed height where the line crosses the y-axis."};
    }
    case "grid-gradients":
    case "coordinate-gradients":
      return {statement:lab==="grid-gradients" ? "\\text{Read the labelled grid.}" : endpointsText,
        expected:distinct ? gradientCheck("Predict the gradient",dx,dy) : noDirection(),
        result:distinct && dx ? `m=\\frac{${dy}}{${dx}}=${texNumber(gradient(dx,dy))}` : undefined,
        strokes:distinct ? [through(A,dx,dy),...triangle] : [],markers:distinct ? markers : [mark(A,"A = B")],
        ...(lab==="grid-gradients"&&doubleYScale&&{yLimit:16}),
        reasoning:distinct ? dx ? "Read the signed rise and run using the axis labels. Subtract the two coordinates in the same order." :
          "The line is vertical. Its run is zero and its gradient is undefined." : "Coincident points do not determine a line."};
    case "midpoint-length":
    case "perpendicular-bisectors": {
      const bisector=lab==="perpendicular-bisectors", squaredLength=dx*dx+dy*dy;
      const rightAngle: Coordinate[] = distinct ? [
        [M[0]+.55*dx/Math.hypot(dx,dy),M[1]+.55*dy/Math.hypot(dx,dy)],
        [M[0]-.55*dy/Math.hypot(dx,dy),M[1]+.55*dx/Math.hypot(dx,dy)],
      ] : [];
      const square: Coordinate = distinct ? [rightAngle[0][0]+rightAngle[1][0]-M[0],rightAngle[0][1]+rightAngle[1][1]-M[1]] : M;
      const corner = rightAngle.map(point=>join(point,square,"guide",true));
      return {statement:endpointsText,expected:bisector&&!distinct ? noDirection() : pairCheck("Predict the midpoint",M),
        result:bisector ? distinct ? lineFormula(-dy,dx,M) : undefined :
          `M${pair(M)},\\quad AB=${Number.isInteger(Math.sqrt(squaredLength)) ? Math.sqrt(squaredLength) : `\\sqrt{${squaredLength}}`}`,
        markers:distinct ? [...markers,mark(M,"M",true)] : [mark(A,"A = B")],
        strokes:distinct ? [join(A,B),...(bisector ? [through(M,-dy,dx,"construction",true),...corner] : triangle)] : [],
        reasoning:bisector ? distinct ? "The bisector goes through the midpoint. Rotating the segment direction by a quarter turn makes it perpendicular." :
          "A single repeated endpoint does not determine a perpendicular bisector." :
          "Average the two x-coordinates and the two y-coordinates. Use the horizontal and vertical differences to find the exact length."};
    }
    case "general-form-lines": {
      const valid=!!(a||b), P: Coordinate=b ? [0,6/b] : [a ? 6/a : 0,0];
      return {statement:(term(String(a),"x")+(b>0&&a ? "+" : "")+term(String(b),"y")||"0")+"=6",
        expected:b ? gradientCheck("Predict the gradient",b,-a) : a ? numeric("Predict the constant x-coordinate",fraction(6,a)) :
          choose("Does this equation define a line?","no",{yes:"Yes",no:"No"}),
        result:valid ? b ? `y=${a ? term(fraction(-a,b),"x")+shift(fraction(6,b)) : texNumber(fraction(6,b))}` : "x="+texNumber(fraction(6,a)) : undefined,
        markers:[],strokes:valid ? [through(P,b,-a,"geometry",true)] : [],
        reasoning:b ? "Move the x-term, then divide both terms by the y coefficient." :
          a ? "There is no y-term. Divide by the x coefficient for the vertical line." : "Zero cannot equal six, so there are no points to plot."};
    }
    case "parallel":
    case "perpendicular": {
      const valid=!!(a||b), parallel=lab==="parallel", run=parallel?a:-b, rise=parallel?b:a;
      const coincides=parallel&&valid&&a*d===b*c;
      return {statement:`P${pair(B)},\\quad \\text{original (run, rise)}=${pair(A)}`,
        expected:valid ? gradientCheck(parallel?"Predict the parallel gradient":"Predict the perpendicular gradient",run,rise) : noDirection(),
        result:valid ? lineFormula(run,rise,B) : undefined,markers:[mark(B,"P")],
        strokes:valid ? [through([0,0],a,b),...(coincides ? [] : [through(B,run,rise,"construction",true)])] : [],
        reasoning:!valid ? "Choose a nonzero direction for the original line." : coincides ?
          "P lies on the original line. The equation describes the same line, so there is no distinct parallel through P." :
          parallel ? "Keep the same direction and use P to set the position of the new line." :
          "A quarter turn sends (run, rise) to (−rise, run). This also works for a horizontal or vertical line."};
    }
  }
}
