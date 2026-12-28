import type {Activity} from "./public-activities";

export type P3ModulusInequalitiesModel="p3InsideBand"|"p3OuterRays"|"p3ScaleBand"|"p3CompareBands"|"p3SignedRegion";
type Rule=[number,number,number,number];
// Each row specifies |ax+b| and either mx+d or |mx+d|.
const rules:Record<P3ModulusInequalitiesModel,Rule[]>={
  p3InsideBand:[[1,-1,0,3],[1,2,0,2],[1,-2,0,1],[1,0,0,4],[1,1,0,0],[1,-1,0,-1]],
  p3OuterRays:[[1,1,0,3],[1,-2,0,2],[1,0,0,4],[1,-1,0,0],[1,2,0,-1],[1,2,0,1]],
  p3ScaleBand:[[2,-1,0,3],[-2,3,0,5],[3,2,0,4],[-3,-1,0,2],[2,3,0,2],[2,-2,0,4]],
  p3CompareBands:[[2,1,1,-2],[3,-2,1,2],[1,2,1,-4],[2,-2,1,-1],[1,-3,2,1],[1,1,1,1]],
  p3SignedRegion:[[2,-3,1,1],[1,-1,2,1],[2,1,1,-2],[2,1,3,2],[2,1,-3,-3],[2,-2,1,-1]]
};
const line=(a:number,b:number)=>a?(a===1?"":a===-1?"-":String(a))+"x"+(b===0?"":b>0?"+"+b:b):String(b);
function fraction(n:number,d:number){
  const gcd=(x:number,y:number):number=>y?gcd(y,x%y):x;
  const g=gcd(Math.abs(n),Math.abs(d));
  return String(n*Math.sign(d)/g)+(g===Math.abs(d)?"":"/"+Math.abs(d)/g);
}

export function modulusInequalitiesTrial(model:P3ModulusInequalitiesModel,[step,k,c,view]:number[]){
  const inside=model==="p3InsideBand",outer=model==="p3OuterRays",scale=model==="p3ScaleBand",
    compare=model==="p3CompareBands",signed=model==="p3SignedRegion";
  const [a,b,m,d]=rules[model][k],op=outer?c+2:c,strict=op%2===0;
  const sign=["<","\\le ",">","\\ge "][op],symbol=["<","≤",">","≥"][op];
  const expression="|"+line(a,b)+"|"+sign+(compare?"|"+line(m,d)+"|":line(m,d));
  const left=(x:number)=>Math.abs(a*x+b),right=(x:number)=>compare?Math.abs(m*x+d):m*x+d;
  const passes=(x:number)=>{
    const diff=left(x)-right(x);
    return Math.abs(diff)<1e-10?!strict:op<2?diff<0:diff>0;
  };
  const boundaries:{x:number;label:string}[]=[];
  const identical=compare&&a===m&&b===d;
  if(!identical)for(const s of [1,-1]){
    const num=s*d-b,den=a-s*m;
    if(!den||(!compare&&(num*m+d*den)*den<0))continue;
    const label=fraction(num,den);
    if(!boundaries.some(r=>r.label===label))boundaries.push({x:num?num/den:0,label});
  }
  boundaries.sort((l,r)=>l.x-r.x);
  const stops=[-6,...boundaries.map(t=>t.x),6];
  const intervals=stops.slice(1).map((end,i)=>{
    const start=stops[i],test=(start+end)/2;
    return {start,end,test,accept:passes(test)};
  });
  const lo=boundaries[0]?.label,hi=boundaries[1]?.label;
  const less=strict?"<":"≤",more=strict?">":"≥";
  const answer=!boundaries.length?(passes(0)?"all real x":"none"):
    boundaries.length===1?(intervals[0].accept===intervals[1].accept?
      intervals[0].accept?strict?"x ≠ "+lo:"all real x":strict?"none":"x = "+lo:
      "x "+(intervals[0].accept?less:more)+" "+lo):
    intervals[1].accept?lo+" "+less+" x "+less+" "+hi:"x "+less+" "+lo+" or x "+more+" "+hi;
  const title=inside?"Stay inside a distance":outer?"Select the outer rays":scale?"Scale the distance":
    compare?"Compare two modulus graphs":"Respect the signed target";
  const caption="Probe x = "+step+" · "+(passes(step)?"included":"excluded");
  const report="At "+step+" compare "+left(step)+" "+symbol+" "+right(step)+". "+(passes(step)?"True.":"False.")+" Solution · "+answer+".";
  const formula=compare?"("+line(a,b)+")^2"+sign+"("+line(m,d)+")^2":
    signed?line(m,d)+(op<2?(strict?">":"\\ge "):strict?"<":"\\le ")+"0":
    d>0?op<2?-d+sign+line(a,b)+sign+d:line(a,b)+(strict?"<":"\\le ")+(-d)+"\\text{ or }"+line(a,b)+sign+d:
    "|"+line(a,b)+"|\\ge 0";
  const hint=inside?"An upper bound on distance keeps the middle. If the bound is zero, inclusion of equality decides whether the centre survives.":
    outer?"A positive lower bound leaves two regions. For zero or a negative bound check the centre directly before deciding whether any point is excluded.":
    scale?"Apply the comparison to the entire linear expression. Dividing by a negative number reverses the order. Test an input between the endpoints.":
    compare?"Both sides are non-negative, so squaring preserves the comparison. Check each interval between equal heights and decide which boundary points to include.":
    op<2?"A solution must satisfy this sign restriction on the target. Check the full inequality in the remaining region.":
    "This region qualifies automatically because the modulus is non-negative. Test the other region with both sides non-negative.";
  return {inside,outer,scale,compare,signed,step,k,c,view,a,b,m,d,op,strict,sign,symbol,expression,left,right,passes,boundaries,
    intervals,identical,answer,title,caption,report,formula,hint};
}
function lab(title:string,model:P3ModulusInequalitiesModel,guide:Activity["guide"]):Activity{
  return {title,fields:[["Probe",-5,5,1],["Example",0,5,1],["Comparison",0,model==="p3InsideBand"||model==="p3OuterRays"?1:3,1],["View",0,2,1]],
    guide,result:v=>modulusInequalitiesTrial(model,v).report};
}
export const p3ModulusInequalitiesLabs:Record<P3ModulusInequalitiesModel,Activity>={
  p3InsideBand:lab("Test the central interval","p3InsideBand",[
    "Measure the distance to the centre.","Move the probe to each endpoint.","Include equality and test a zero bound."
  ]),
  p3OuterRays:lab("Explore the two outside regions","p3OuterRays",[
    "Find a point beyond each end of the excluded gap.","Test the ends themselves.","Decide what remains when the bound drops to zero."
  ]),
  p3ScaleBand:lab("Undo a signed scale","p3ScaleBand",[
    "Compare the graph with the level.","Try a negative coefficient inside the bars.","Read the interval from left to right after division."
  ]),
  p3CompareBands:lab("Compare two non-negative heights","p3CompareBands",[
    "Look for equal heights first.","Move the probe to either side of a crossing.","Test coincident corners and then coincident graphs."
  ]),
  p3SignedRegion:lab("Separate negative target heights","p3SignedRegion",[
    "Find where the dashed line is negative.","Test both directions of comparison there.","Compare the two graphs where the line is non-negative."
  ])
};
export const isP3ModulusInequalitiesModel=(key:string):key is P3ModulusInequalitiesModel=>Object.hasOwn(p3ModulusInequalitiesLabs,key);
