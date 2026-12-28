import type {Activity} from "./public-activities";

export type P3ModulusEquationsModel="p3LevelRoots"|"p3IsolateMod"|"p3CompareMod"|"p3SignedCheck"|"p3ParallelCases";
const factor=(n:number)=>n===1?"":n===-1?"-":String(n);
const constant=(n:number)=>n===0?"":n>0?"+"+n:String(n);
const linear=(a:number,b:number)=>a?factor(a)+"x"+constant(b):String(b);
function fraction(n:number,d:number){
  const gcd=(x:number,y:number):number=>y?gcd(y,x%y):x;
  const g=gcd(Math.abs(n),Math.abs(d));
  return String(n*Math.sign(d)/g)+(g===Math.abs(d)?"":"/"+Math.abs(d)/g);
}

export function modulusEquationsTrial(model:P3ModulusEquationsModel,[step,k,c,view]:number[]){
  const level=model==="p3LevelRoots",isolate=model==="p3IsolateMod",compare=model==="p3CompareMod",
    signed=model==="p3SignedCheck",parallel=model==="p3ParallelCases";
  const a=level?[1,2,3,-2][k]:compare?c:parallel?1:2;
  const b=level?c:isolate?-1:compare?step:signed?k:-k;
  const scale=isolate?[-2,-1,1,2][k]:1,shift=isolate?c:0;
  const m=compare?1:signed?[-1,1,-3,3][c]:parallel?c:0;
  const h=-b/a,l=compare?k:parallel?step-m*k:step;
  const u=(x:number)=>a*x+b,v=(x:number)=>m*x+l;
  const left=(x:number)=>scale*Math.abs(u(x))+shift,right=(x:number)=>compare?Math.abs(v(x)):v(x);
  const expression=factor(scale)+"|"+linear(a,b)+"|"+constant(shift)+"="+(compare?"|"+linear(m,l)+"|":linear(m,l));
  // Solve scale*u = ±(v-shift) and test the signed target without rounding.
  const cases=[1,-1].map(sign=>{
    const d=scale*a-sign*m,n=sign*(l-shift)-scale*b;
    const identity=!d&&!n;
    const label=d?fraction(n,d):identity?"identity":"no root";
    const candidate=d&&n?n/d:0;
    const valid=!!d&&(compare||(m*n+(l-shift)*d)*d*scale>=0);
    return {sign,d,n,identity,label,candidate,valid};
  });
  const ray=cases.some(row=>row.identity);
  const points=cases.filter((r,i)=>r.valid&&cases.findIndex(q=>q.valid&&r.label===q.label)===i).sort((a,b)=>a.candidate-b.candidate);
  const rejected=cases.filter(r=>r.d&&!r.valid);
  const answer=ray?"x "+(m>0?"≥ ":"≤ ")+h:points.length?points.map(r=>r.label).join(", "):"none";
  const title=level?"Move the target":isolate?"Undo the outside operations":compare?"Compare two distances":
    signed?"Check each candidate":"Can a whole ray work?";
  const caption=level||isolate?"Target · "+step:compare?"First constant · "+step:signed?"Line intercept · "+step:"Offset at corner · "+step;
  const report=(isolate?"Isolated value "+fraction(step-shift,scale)+". ":signed?"Rejected "+rejected.length+". ":"")+"Solutions · "+answer+".";
  const formula=compare?"("+linear(a,b)+")^2=("+linear(m,l)+")^2":
    signed||parallel?linear(m,l)+"\\ge 0":"|"+linear(a,b)+"|="+fraction(step-shift,scale);
  const hint=level?"A positive height gives two signed possibilities for the argument. At height zero they coincide. A negative target cannot be a modulus.":
    isolate?"Subtract the vertical shift first. Divide by the outside multiplier, including its sign, before deciding whether to split.":
    compare?"Two real numbers have the same modulus when they are equal or opposites. Solve both linear equations and record shared inputs once.":
    signed?"Both candidates can solve the squared equation. Keep a candidate only if the original straight line has non-negative height there.":
    "Parallel lines may be distinct or may coincide. If a signed equation is an identity, check which inputs also put the straight line on or above the axis.";
  return {step,k,c,view,level,isolate,compare,signed,parallel,a,b,m,l,h,scale,shift,u,v,left,right,expression,cases,ray,points,rejected,
    answer,title,caption,report,formula,hint};
}
function lab(title:string,model:P3ModulusEquationsModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>modulusEquationsTrial(model,v).report};
}
export const p3ModulusEquationsLabs:Record<P3ModulusEquationsModel,Activity>={
  p3LevelRoots:lab("Find signed inputs","p3LevelRoots",[["Target",-2,5,1],["Gradient",0,3,1],["Constant",-3,3,1]],[
    "Move a level through the corner.","Check zero separately.","Compare the two sign equations at a positive level."
  ]),
  p3IsolateMod:lab("Isolate the modulus","p3IsolateMod",[["Target",-4,4,1],["Multiplier",0,3,1],["Shift",-3,3,1]],[
    "Choose a negative outside multiplier.","Predict the highest possible target.","Change the shift and test the new boundary."
  ]),
  p3CompareMod:lab("Match two absolute values","p3CompareMod",[["First constant",-3,3,1],["Second constant",-3,3,1],["Gradient",2,3,1]],[
    "Follow each corner separately.","Find the equal and opposite argument cases.","Move the two corners together."
  ]),
  p3SignedCheck:lab("Inspect the signed right side","p3SignedCheck",[["Line intercept",-3,3,1],["Constant",-3,3,1],["Line slope",0,3,1]],[
    "Switch between rising and falling lines.","Look for candidates below the horizontal axis.","Check the original equation before keeping a root."
  ]),
  p3ParallelCases:lab("Count intersections and rays","p3ParallelCases",[["Offset",-3,3,1],["Centre",-2,2,1],["Line slope",-2,2,1]],[
    "Run the line through the corner.","Match the gradient of one branch.","Nudge the line upwards or downwards to break the overlap."
  ])
};
export const isP3ModulusEquationsModel=(key:string):key is P3ModulusEquationsModel=>Object.hasOwn(p3ModulusEquationsLabs,key);
