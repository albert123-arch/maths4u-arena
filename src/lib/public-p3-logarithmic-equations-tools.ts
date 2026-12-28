import type {Activity} from "./public-activities";
import {polyTerms} from "./public-p3-polynomial-division-tools";

export type P3LogarithmicEquationsModel="p3IsolateLog"|"p3EquateLogs"|"p3ProductRoots"|"p3QuotientRoots"|"p3LogVariable";
type LinePair=[number,number,number,number,number,number];
// The first two pairs specify the linear arguments. The last pair gives base and target.
const cases:Record<Exclude<P3LogarithmicEquationsModel,"p3LogVariable">,LinePair[]>={
  p3IsolateLog:[[1,-2,0,1,2,1],[2,1,0,1,3,1],[-1,4,0,1,2,2],[1,1,0,1,0.5,-1],[1,3,0,1,5,0],[1,0,0,1,2,4]],
  p3EquateLogs:[[2,-1,1,2,2,0],[1,-4,2,-3,3,0],[-1,3,1,1,5,0],[1,-1,1,-1,2,0],[2,1,2,-2,3,0],[-1,4,1,2,1/3,0]],
  p3ProductRoots:[[1,-1,1,2,2,2],[-1,4,1,0,3,1],[1,-2,1,2,5,1],[-1,4,1,0,2,2],[1,0,-1,2,2,1],[1,0,1,-2,2,3]],
  p3QuotientRoots:[[1,3,1,-1,2,1],[2,1,1,-1,3,1],[1,-1,1,1,2,1],[2,-2,1,-1,2,1],[2,1,1,-1,2,1],[1,5,1,-1,3,1]]
};
const logRoots=[[1,3],[-2,1],[0,2],[-1,-1],[-3,2],[-1,2],[1,3]];
const indexValue=(base:number,x:number,shift:number)=>x<0?(1-shift*base**(-x))+"/"+base**(-x):String(base**x-shift);

export function logarithmicEquationsTrial(model:P3LogarithmicEquationsModel,[probe,k,c,view]:number[]){
  const single=model==="p3IsolateLog",same=model==="p3EquateLogs",product=model==="p3ProductRoots",
    quotient=model==="p3QuotientRoots",sub=model==="p3LogVariable";
  const [a,h,m,g,b,d]=sub?[1,0,0,1,c,0]:cases[model][k];
  const u=h-a*c,v=g-m*c,target=b**d;
  const [r,s]=logRoots[k],square=single&&k===5,shift=sub&&k===6?1:0;
  const coeff=sub?[1,-r-s,r*s]:product?[a*m,a*v+m*u,u*v-target]:
    square?[1,2*u,u*u-target]:single?[0,a,u-target]:[0,a-target*m,u-target*v];
  const [A,B,C]=coeff,delta=B*B-4*A*C;
  const identity=coeff.every(n=>!n);
  const candidates=A===0?(B===0?[]:[-C/B]):delta<0?[]:[(-B-Math.sqrt(delta))/(2*A),(-B+Math.sqrt(delta))/(2*A)];
  const point=(x:number)=>{
    const first=square?(a*x+u)**2:a*x+u,second=m*x+v;
    const valid=sub||first>0&&second>0,y=A*x*x+B*x+C;
    return {x,first,second,valid,y,solves:valid&&y===0};
  };
  const potential=[...new Set(candidates)].sort((x,y)=>x-y).map(point);
  const sample=point(probe),solutions=potential.filter(p=>p.solves).map(p=>sub?indexValue(b,p.x,shift):String(p.x));
  const answer=identity?"x > "+(-u/a):solutions.length?solutions.join(", "):"none";
  const base=b<1?"1/"+(1/b):String(b);
  const log=(arg:string)=>"\\log_{"+base+"}("+arg+")";
  const left=square?"("+polyTerms([a,u])+")^2":polyTerms([a,u]),right=polyTerms([m,v]),poly=polyTerms(coeff).replaceAll("x",sub?"t":"x");
  const expression=sub?"t="+log(shift?"x+1":"x")+",\\quad "+poly+"=0":
    single?log(left)+"="+d:same?log(left)+"="+log(right):log(left)+(product?"+":"-")+log(right)+"="+d;
  const formula=sub?"x="+b+"^t"+(shift?"-1":""):single?left+"="+target:same?left+"="+right:
    product?"("+left+")("+right+")="+target:left+"="+target+"("+right+")";
  const title=sub?"Return from the log variable":single?"Undo a single logarithm":same?"Compare positive arguments":
    product?"Test both product roots":"Check the original quotient";
  const status=!sample.valid?"Outside domain":sample.solves?"Solution":"Inside domain, unequal";
  const caption=sub?"t = "+probe+" · x = "+indexValue(b,probe,shift):"Probe x = "+probe;
  const report=caption+". "+status+". Solutions · "+answer+".";
  const hint=sub?"Solve the polynomial in t, then recover each input from the positive argument. A negative t is allowed.":
    single?"Raise the base to the power on the right. Check that the resulting linear argument is positive.":
    same?"Equal logarithms in the same base require equal positive arguments. A polynomial identity can still have a restricted domain.":
    product?"The product can be positive when both original arguments are negative. Check the sign of each at every crossing.":
    "Use the quotient law only where both arguments are positive. Check the original domain even when the cleared equation is an identity.";
  return {single,same,product,quotient,sub,probe,k,c,view,b,d,target,coeff,identity,point,potential,sample,solutions,answer,
    expression,formula,poly,title,status,caption,report,hint};
}
function lab(model:P3LogarithmicEquationsModel,title:string,guide:Activity["guide"]):Activity{
  const sub=model==="p3LogVariable",limit=sub?3:6;
  return {title,fields:[[sub?"Log variable":"Input",-limit,limit,1],["Example",0,sub?6:5,1],sub?["Base",2,5,1]:["Shift",-1,1,1],["View",0,2,1]],
    guide,result:v=>logarithmicEquationsTrial(model,v).report};
}
export const p3LogarithmicEquationsLabs:Record<P3LogarithmicEquationsModel,Activity>={
  p3IsolateLog:lab("p3IsolateLog","Match a positive target",[
    "Read the base and the required exponent.","Move to the zero of the transformed line.","Shift the argument and predict the new solution."
  ]),
  p3EquateLogs:lab("p3EquateLogs","Enforce both argument signs",[
    "Find where the two arguments agree.","Test both signs at that input.","Explore the identity and parallel examples."
  ]),
  p3ProductRoots:lab("p3ProductRoots","Recover valid product roots",[
    "Read the zeros of the transformed curve.","Check each original argument separately.","Try two roots, a repeated root and no real roots."
  ]),
  p3QuotientRoots:lab("p3QuotientRoots","Check after clearing a quotient",[
    "Turn a log difference into a quotient.","Test both original logarithms.","Investigate the case with infinitely many solutions."
  ]),
  p3LogVariable:lab("p3LogVariable","Convert every logarithm back to x",[
    "Probe the roots in t.","Read the corresponding positive inputs.","Change the base and inspect which values change."
  ])
};
export const isP3LogarithmicEquationsModel=(key:string):key is P3LogarithmicEquationsModel=>Object.hasOwn(p3LogarithmicEquationsLabs,key);
