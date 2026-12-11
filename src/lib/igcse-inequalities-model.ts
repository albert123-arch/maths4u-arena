import { checkExact } from "./exact-answer";
import { commonDivisor, compareRationalValues } from "./igcse-answer-format";
import type { IndicesIIControl } from "./igcse-indices-ii-model";

export type InequalitiesLab = "ineq-ray" | "ineq-integers" | "ineq-flip" | "ineq-compound" | "ineq-point" | "ineq-region" | "ineq-interpret";
export type InequalitiesControl = IndicesIIControl;
type Relation = "<" | "≤" | ">" | "≥";
export type Point = [number,number];
export type Boundary = { a:number; b:number; c:number; op:Relation };
export type IntervalEnd = { value:number; exact:string; tex:string; closed:boolean };
export type Interval = { lower?:IntervalEnd; upper?:IntervalEnd };
type Diagram = { kind:"number-line"; interval:Interval; showBeforeAnswer?:true } |
  { kind:"region"; boundaries:Boundary[]; point?:Point };
type Prediction = {
  prompt:string; problem?:string; expected:string; answer:string; steps:[string,string][];
  format:"interval"|"number"|"membership"|"symbol"; diagram?:Diagram;
};

const symbol:Record<Relation,string> = {"<":"<","≤":"\\le",">":">","≥":"\\ge"};
const linear = (a:number,b:number) => (a===0 ? "" : a===1 ? "x" : a===-1 ? "-x" : a+"x")
  + (a && b ? (b<0 ? b : "+"+b) : !a ? String(b) : "");

function endpoint(n:number, closed:boolean, d=1):IntervalEnd {
  const divisor=Number(commonDivisor(BigInt(n),BigInt(d)))*Math.sign(d);
  n/=divisor;
  d/=divisor;
  return {value:n/d,closed,exact:d===1 ? String(n) : `${n}/${d}`,
    tex:d===1 ? String(n) : `${n<0?"-":""}\\frac{${Math.abs(n)}}{${d}}`};
}

function intervalAnswer({lower,upper}:Interval) {
  const expected=`${lower?.closed?"[":"("}${lower?.exact??"-inf"},${upper?.exact??"inf"}${upper?.closed?"]":")"}`;
  const lowerSign=lower?.closed ? "\\le " : "<";
  const upperSign=upper?.closed ? "\\le " : "<";
  const answer=lower && upper ? `${lower.tex}${lowerSign}x${upperSign}${upper.tex}`
    : lower ? `x${lower.closed?"\\ge ":">"}${lower.tex}` : `x${upperSign}${upper?.tex}`;
  return {expected,answer,format:"interval" as const};
}

export const boundaryValue = ({a,b,c}:Boundary,[x,y]:Point) => a*x+b*y-c;

export function satisfiesBoundary(line:Boundary, point:Point) {
  const value=boundaryValue(line,point);
  if(value===0)return line.op==="≤" || line.op==="≥";
  return (value<0)===(line.op==="<" || line.op==="≤");
}

// Clip each unwanted half-plane to the visible square. Inclusion at equality is
// shown by the boundary stroke rather than by the polygon's area.
export function shadedHalfPlane(line:Boundary):Point[] {
  const box:Point[]=[[-8,-8],[8,-8],[8,8],[-8,8]];
  const sign=line.op==="<" || line.op==="≤" ? 1 : -1;
  const points:Point[]=[];
  for(const [i,start] of box.entries()){
    const end=box[(i+1)%box.length];
    const first=sign*boundaryValue(line,start), second=sign*boundaryValue(line,end);
    if(first>=0)points.push(start);
    if((first>=0)!==(second>=0)){
      const portion=first/(first-second);
      points.push([start[0]+portion*(end[0]-start[0]),start[1]+portion*(end[1]-start[1])]);
    }
  }
  return points;
}

export function inequalitiesPrediction(lab:InequalitiesLab, values:Record<string,string|number>):Prediction {
  const {a,b,c,h,k,l,L,m,w,x,y}=Object.fromEntries(Object.entries(values).map(([key,value])=>[key,Number(value)]));
  const point:Point=[x,y];
  const op=values.op as Relation;
  switch(lab){
    case "ineq-ray": {
      const end=endpoint(k,values.closed==="closed");
      const interval=values.direction==="right" ? {lower:end} : {upper:end};
      return {prompt:"Write the inequality represented by the number line.",...intervalAnswer(interval),
        steps:[[end.closed?"Filled circle includes the endpoint":"Open circle excludes the endpoint",end.tex],
          [values.direction==="right"?"The ray goes to the right":"The ray goes to the left",intervalAnswer(interval).answer]],
        diagram:{kind:"number-line",interval,showBeforeAnswer:true}};
    }
    case "ineq-integers": {
      const upper=L+w;
      const interval={lower:endpoint(L,values.lo==="closed"),upper:endpoint(upper,values.hi==="closed")};
      const first=L+(interval.lower.closed?0:1), last=upper-(interval.upper.closed?0:1);
      const count=Math.max(0,last-first+1);
      const members=Array.from({length:count},(_,i)=>first+i).join(", ");
      return {prompt:"How many integers satisfy this inequality?",problem:intervalAnswer(interval).answer,
        expected:String(count),answer:String(count),format:"number",
        steps:[[count?"Allowed integers":"There are no allowed integers",members||"\\varnothing"]],
        diagram:{kind:"number-line",interval,showBeforeAnswer:true}};
    }
    case "ineq-flip": {
      const inclusive=values.strict==="inclusive", end=endpoint(c-b,inclusive,a);
      const comparison=inclusive?"\\le ":"<";
      const interval=a<0?{lower:end}:{upper:end};
      return {prompt:"Solve the inequality.",problem:`${linear(a,b)}${comparison}${c}`,...intervalAnswer(interval),
        steps:[["Subtract the constant on both sides",`${linear(a,0)}${comparison}${c-b}`],
          [a<0?"Divide by a negative and reverse the sign":"Divide by a positive and keep the sign",intervalAnswer(interval).answer]],
        diagram:{kind:"number-line",interval}};
    }
    case "ineq-compound": {
      const U=L+w, interval={lower:endpoint(L,true),upper:endpoint(U,false)};
      const relation=(offset:number)=>a>0
        ? `${a*L+offset}\\le ${linear(a,offset)}<${a*U+offset}`
        : `${a*U+offset}<${linear(a,offset)}\\le ${a*L+offset}`;
      return {prompt:"Solve the compound inequality.",problem:relation(b),...intervalAnswer(interval),
        steps:[["Subtract the constant from all three parts",relation(0)],
          [a<0?"Divide, reverse both signs and reorder the bounds":"Divide by the positive coefficient",intervalAnswer(interval).answer]],
        diagram:{kind:"number-line",interval}};
    }
    case "ineq-point": {
      const boundary={a:-m,b:1,c,op}, allowed=satisfiesBoundary(boundary,point);
      return {prompt:"Does this point satisfy the inequality? Enter yes or no.",
        problem:`(${x},${y}),\\quad y${symbol[op]} ${linear(m,c)}`,expected:allowed?"yes":"no",answer:allowed?"\\text{Yes}":"\\text{No}",
        format:"membership",steps:[["Find the boundary height at this x",`y=${m}( ${x})+(${c})=${m*x+c}`],
          ["Compare the point's height with the boundary",`${y}${allowed?symbol[op]:"\\not"+symbol[op]} ${m*x+c}`]],
        diagram:{kind:"region",boundaries:[boundary],point}};
    }
    case "ineq-region": {
      const boundaries:Boundary[]=[{a:1,b:0,c:l,op:"≥"},{a:0,b:1,c:h,op:"≥"},{a:1,b:1,c,op}];
      const allowed=boundaries.every(line=>satisfiesBoundary(line,point));
      return {prompt:"Is this point in the region? Enter yes or no.",
        problem:`(${x},${y}),\\quad x\\ge ${l},\\; y\\ge ${h},\\; x+y${symbol[op]} ${c}`,
        expected:allowed?"yes":"no",answer:allowed?"\\text{Yes}":"\\text{No}",format:"membership",
        steps:[["Check the vertical boundary",`${x}${x>=l?"\\ge":"<"} ${l}`],
          ["Check the horizontal boundary",`${y}${y>=h?"\\ge":"<"} ${h}`],
          ["Check the diagonal boundary",`x+y=${x+y}`]],diagram:{kind:"region",boundaries,point}};
    }
    case "ineq-interpret":
      return {prompt:"Which comparison sign describes the unshaded region?",
        problem:`y\\;\\underline{\\phantom{\\le}}\\; ${linear(m,c)}`,
        expected:op,answer:`y${symbol[op]} ${linear(m,c)}`,format:"symbol",
        steps:[[op==="<"||op===">"?"Dashed means equality is excluded":"Solid means equality is included",symbol[op]],
          [op==="<"||op==="≤"?"Keep below the line":"Keep above the line",`y${symbol[op]} ${linear(m,c)}`]],
        diagram:{kind:"region",boundaries:[{a:-m,b:1,c,op}]}};
  }
}

export function checkInequalitiesPrediction(prediction:Prediction,input:string) {
  const value=input.trim();
  if(prediction.format==="number")return compareRationalValues(value,prediction.expected)===0;
  if(prediction.format==="membership")return value.toLowerCase()===prediction.expected;
  if(prediction.format==="symbol")return value.replace(/^(?:<=|≤|⩽)$/,"≤").replace(/^(?:>=|≥|⩾)$/,"≥")===prediction.expected;
  try{return checkExact({key:"answer",label:"Solution set",type:"set",variables:["x"],expected:prediction.expected},value);}
  catch{return false;}
}
