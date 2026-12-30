import type {Activity} from "./public-activities";
import {hyper,operator,type Hyperbolic} from "./public-fp2-hyperbolic";
import {display,sketch,valueTable,type Point} from "./public-fp1-rational";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2HyperbolicGraphsModel="fp2Symmetry"|"fp2Bounded"|"fp2MovingPole"|"fp2FoldSinh"|"fp2GraphMeet";
function shifted(h:number){
  return h===0?" x":"(x"+(h<0?"+":"-")+Math.abs(h)+")";
}
export function hyperbolicGraphTrial(model:FP2HyperbolicGraphsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2Symmetry"||model==="fp2Bounded"){
    const bounded=model==="fp2Bounded";
    const name:Hyperbolic=bounded?(j?"sech":"tanh"):(j?"cosh":"sinh");
    const fn=hyper[name],x=i/2,y=fn(x)!,partner=fn(-x)!;
    const points:Point[]=x?[[-x,partner]]:[];
    return {title:bounded?"Can you attain a boundary?":"Two sides of the origin",formula:"y="+operator(name)+" x",
      guide:"Each step is half a unit. The vertical slice marks x. Compare the point at the opposite input. "+(bounded?"The horizontal guides mark the edges of the range. Decide which edges belong to it.":"Check reflection in the vertical axis and a half-turn about the origin."),
      hint:bounded?(j?"The reciprocal of cosh reaches one at zero. It stays positive even far along the tails.":"The numerator in the exponential ratio has smaller magnitude than the denominator. Neither boundary is reached."):
        "Exchanging the two exponentials leaves their sum unchanged and reverses the sign of their difference.",
      bridge:bounded?(j?"0<y\\le1":"-1<y<1"):(j?"\\cosh(-x)=\\cosh x":"\\sinh(-x)=-\\sinh x"),
      panel:sketch(fn,{probe:x,points,xStep:.5,yStep:bounded?.25:1,asymptote:bounded?()=>j?0:-1:undefined,compare:bounded?()=>1:undefined}),
      caption:"x = "+x+" gives "+display(y),report:name+" at "+x+" gives "+display(y)+". Opposite input gives "+display(partner)+".",
      table:valueTable("Compare both signs to four decimals",x?[-Math.abs(x),0,Math.abs(x)]:[-.5,0,.5],fn)};
  }
  if(model==="fp2MovingPole"){
    const name:Hyperbolic=j?"coth":"cosech",fn=(x:number)=>hyper[name](x-i);
    return {title:"Two separate branches",formula:"y="+operator(name)+shifted(i),
      guide:"Slide the dashed vertical asymptote. The two points are one unit either side of it. Compare the tails for the two functions and look for values the curve never takes.",
      hint:"The denominator sinh vanishes when its input is zero. On the left of this point the function is negative and on the right it is positive.",
      bridge:j?"\\lvert y\\rvert>1":"y\\ne0",
      panel:sketch(fn,{poles:[i],points:[[i-1,fn(i-1)!],[i+1,fn(i+1)!]],asymptote:()=>j?-1:0,compare:j?()=>1:undefined}),
      caption:"Excluded x = "+i,report:"Pole at x = "+i+". Left and right limits at infinity: "+(j?"−1 and 1.":"0 and 0."),
      table:valueTable("One unit each side", [i-1,i,i+1],fn)};
  }
  if(model==="fp2FoldSinh"){
    const fn=(x:number)=>j?2-Math.cosh(x-i):Math.abs(Math.sinh(x-i))-1;
    return {title:"Sharp or smooth?",formula:j?"y=2-\\cosh"+shifted(i):"y=\\lvert\\sinh"+shifted(i)+"\\rvert-1",
      guide:"Move the symmetry axis. Track the lowest point of the folded curve. Switch curves and compare the sharp fold with the smooth top of the reflected curve.",
      hint:"The absolute value reflects the negative outputs upwards before the graph moves down. In the other graph the minimum of cosh turns into a maximum after reflection.",
      bridge:j?"y\\le 2-1=1":"y\\ge 0-1=-1",
      panel:sketch(fn,{probe:i,knots:[i],xStep:1,yStep:1}),caption:"Axis x = "+i,
      report:(j?"Maximum":"Minimum")+" at ("+i+", "+fn(i)+").",
      table:valueTable("Equal offsets from the axis",[i-1,i,i+1],fn)};
  }
  const fn=(x:number)=>j?Math.cosh(x)-2:2/Math.cosh(x)-1;
  const hits=(k:number)=>j?k<-1?0:k===-1?1:2:k<=-1||k>1?0:k===1?1:2;
  const n=hits(i),a=n?Math.acosh(j?i+2:2/(1+i)):0;
  const points:Point[]=n===0?[]:n===1?[[0,i]]:[[-a,i],[a,i]];
  return {title:"Where does the level meet?",formula:j?"y=\\cosh x-2":"y=2\\operatorname{sech}x-1",
    guide:"Move the dotted horizontal line. Markers show actual intersections with the curve. Try level minus one for both functions and compare their ranges.",
    hint:"A limiting height may be excluded even when the two curves look close. Count a contact at the symmetry axis once. Other intersections occur in pairs.",
    bridge:j?"y\\ge-1":"-1<y\\le1",
    panel:sketch(fn,{points,compare:()=>i,xStep:.5,yStep:1}),
    caption:"Test y = "+i,report:"Level "+i+". Intersections: "+n+".",
    table:valuesTable("Three neighbouring levels",["Level","Count","Position"],[i-1,i,i+1].map(k=>[
      String(k),String(hits(k)),["None","On axis","One per side"][hits(k)]]))};
}
function lab(key:FP2HyperbolicGraphsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>hyperbolicGraphTrial(key,v).report};
}
export const fp2HyperbolicGraphsLabs:Record<FP2HyperbolicGraphsModel,Activity>={
  fp2Symmetry:lab("fp2Symmetry","Check opposite inputs",[["step",-4,4,1],["Change sinh to cosh",0,1,1],["View",0,2,1]],[
    "Move one input.","Read the opposite input.","Identify the symmetry."
  ]),
  fp2Bounded:lab("fp2Bounded","Test the boundary values",[["step",-6,6,1],["Change tanh to sech",0,1,1],["View",0,2,1]],[
    "Follow the horizontal guides.","Try to reach the limiting value.","Look for a maximum."
  ]),
  fp2MovingPole:lab("fp2MovingPole","Translate a reciprocal curve",[["shift",-2,2,1],["Change cosech to coth",0,1,1],["View",0,2,1]],[
    "Move the forbidden input.","Check the signs on both sides.","Read the horizontal limits."
  ]),
  fp2FoldSinh:lab("fp2FoldSinh","Move a fold and a turning point",[["shift",-2,2,1],["Reflect cosh and lift it",0,1,1],["View",0,2,1]],[
    "Track the highlighted point.","Compare its height with nearby values.","Test the change of shape."
  ]),
  fp2GraphMeet:lab("fp2GraphMeet","Count actual intersections",[["level",-2,3,1],["Switch to a shifted cosh",0,1,1],["View",0,2,1]],[
    "Move the horizontal line.","Locate a single contact.","Distinguish approach from intersection."
  ])
};
export const isFP2HyperbolicGraphsModel=(key:string):key is FP2HyperbolicGraphsModel=>Object.hasOwn(fp2HyperbolicGraphsLabs,key);
