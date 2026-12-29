import type {Activity} from "./public-activities";
import {staticFriction,forceValue as f} from "./public-m1-static-friction";

export type M1EquilibriumRangesModel="m1LeastMu"|"m1AngleLimit"|"m1Holding"|"m1Across"|"m1Raised";

// Split |G - hP| ≤ μ(N - vP) into two linear constraints, retaining contact and P ≥ 0.
function pullRange(G:number,N:number,h:number,v:number,mu:number){
  let lo=0,hi:number|null=null;
  for(const [coefficient,rhs] of [[v,N],[mu*v-h,mu*N-G],[mu*v+h,mu*N+G]]){
    if(coefficient>1e-10)hi=Math.min(hi??rhs/coefficient,rhs/coefficient);
    else if(coefficient< -1e-10)lo=Math.max(lo,rhs/coefficient);
    else if(rhs<0)throw Error("No feasible pull");
  }
  return {lo,hi};
}

export function rangeTrial(model:M1EquilibriumRangesModel,values:number[]){
  const [probe,i,j,view]=values,least=model==="m1LeastMu",angle=model==="m1AngleLimit",
    parallel=model==="m1Holding",across=model==="m1Across",raised=model==="m1Raised";
  const W=least?50:j?100:50,mu=least?probe/10:i?(across?4/3:1):.5;
  const slope=angle?probe*5:Math.atan(3/4)*180/Math.PI;
  const G=angle?W*Math.sin(slope*Math.PI/180):W*.6,N=angle?W*Math.cos(slope*Math.PI/180):W*.8;
  const P=least?(i?30:20):angle?0:probe*W/5;
  const h=parallel?1:.8,v=parallel?0:across?-.6:.6;
  const normal=least?W:N-v*P,needed=least?(j?P:-P):G-h*P;
  const test=staticFriction(normal,mu,needed);
  const {lo,hi}=least?{lo:P/W,hi:null}:angle?{lo:0,hi:Math.atan(mu)*180/Math.PI}:pullRange(G,N,h,v,mu);
  const cap=least?1:angle?60:2.2*W,value=least?mu:angle?slope:P;
  const title=least?"Minimum coefficient":angle?"Maximum inclination":parallel?"Parallel holding force":
    across?"Horizontal push up a slope":"Pull away from the plane";
  const given=least?"R=50\\,\\mathrm N,\\quad |f|="+P+"\\,\\mathrm N":
    "W="+W+"\\,\\mathrm N,\\quad\\mu="+(across&&i?"\\frac43":mu);
  // For these 3–4–5 force ratios the only non-integral force bounds have denominator 11.
  const bound=(p:number)=>Math.abs(p-Math.round(p))<1e-8?String(Math.round(p)):"\\frac{"+Math.round(11*p)+"}{11}";
  const exact=least?"\\mu\\ge"+lo:angle?"0^\\circ\\le\\alpha\\le\\tan^{-1}("+mu+")":
    hi===null?"P\\ge0":bound(lo)+"\\le P\\le "+bound(hi);
  const formula=view===2?"\\begin{gathered}"+given+"\\\\"+exact+"\\end{gathered}":given;
  const range=least?"μ ≥ "+lo:angle?"Maximum angle ≈ "+f(hi!)+"°":hi===null?"P ≥ 0 N, no upper limit":
    "Bounds ≈ "+f(lo)+" N and "+f(hi)+" N";
  const caption=(least?"μ = "+mu:angle?"Angle = "+slope+"°":"P = "+P+" N")+" · "+test.verdict;
  const report=range+". "+caption+". "+(normal<0?"A negative reaction would be needed.":
    "R = "+f(normal)+" N. Required f = "+f(needed)+" N. Limit = "+f(test.limit)+" N.");
  const hint=least?"At the minimum coefficient the friction demand just reaches the limit. Reversing the force leaves this coefficient unchanged.":
    angle?"Divide the weight component down the slope by the normal reaction. The weight cancels, leaving the tangent of the angle.":
    parallel?"Check both signs of friction. A rope cannot push, so a negative calculated lower bound becomes zero.":
    across?"The push adds three fifths of P to the reaction. With the larger coefficient, capacity grows as fast as the uphill component and no upper bound remains.":
    "The pull reduces R by three fifths of P. Test the contact condition as well as both friction inequalities.";
  const guide=least?"Test a coefficient on a level surface. Right is positive.":
    angle?"Tilt a rough plane with weight and contact alone. Uphill is positive.":
    "The slope rises 3 for 4 across. Vary P in newtons. Uphill is positive. "+
      (parallel?"P acts up the slope.":across?"P acts horizontally towards the higher end.":
        "Four fifths of P acts uphill and three fifths acts away from the slope.");
  return {probe,i,j,view,least,angle,parallel,across,raised,W,mu,slope,G,N,P,h,v,normal,needed,test,
    lo,hi,cap,value,title,formula,range,caption,report,hint,guide};
}
function lab(model:M1EquilibriumRangesModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Trial step",0,model==="m1AngleLimit"?12:10,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],
    guide,result:v=>rangeTrial(model,v).report};
}
export const m1EquilibriumRangesLabs:Record<M1EquilibriumRangesModel,Activity>={
  m1LeastMu:lab("m1LeastMu","Find the least coefficient","Larger force","Reverse force",[
    "Raise the coefficient from zero.","Identify the first value allowing rest.","Reverse the force and test the same coefficient."
  ]),
  m1AngleLimit:lab("m1AngleLimit","Predict the steepest incline","Higher coefficient","Double weight",[
    "Vary the inclination.","Try the larger coefficient at forty-five degrees.","Double the weight and compare the limiting angle."
  ]),
  m1Holding:lab("m1Holding","Find a complete interval","Higher coefficient","Double weight",[
    "Find both limiting pulls.","Check the direction of friction at each end.","Increase the coefficient and test zero pull."
  ]),
  m1Across:lab("m1Across","Allow for an inward push","Higher coefficient","Double weight",[
    "Watch the friction limit increase with P.","Try the largest push.","Raise the coefficient and find which bound disappears."
  ]),
  m1Raised:lab("m1Raised","Allow for an outward pull","Higher coefficient","Double weight",[
    "Identify the allowed interval.","Increase P beyond it.","Check when contact itself becomes impossible."
  ])
};
export const isM1EquilibriumRangesModel=(key:string):key is M1EquilibriumRangesModel=>Object.hasOwn(m1EquilibriumRangesLabs,key);
