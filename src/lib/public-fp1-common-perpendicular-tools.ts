import type {Activity} from "./public-activities";
import {dot,from,walk,times,length3,point,display as f,type V,type Scene} from "./public-p3-space";

export type FP1CommonPerpendicularModel="fp1AxisFeet"|"fp1CoupledFeet"|"fp1FractionFeet"|"fp1CompleteNormal"|"fp1SlidingFeet";
export function perpendicularTrial(model:FP1CommonPerpendicularModel,values:number[]){
  const [,k,h]=values,axes=model==="fp1AxisFeet",parts=model==="fp1FractionFeet",
    extend=model==="fp1CompleteNormal",sliding=model==="fp1SlidingFeet";
  const a:V=axes?[1,1,1]:parts?[1,0,0]:sliding?[0,0,1]:[0,-1,0];
  const b:V=axes?[3,0,4]:parts?[3,0,2]:sliding?[0,2,3]:[3,1,2];
  const u:V=axes||sliding?[1,0,0]:[1,1,0],v:V=axes||sliding&&h?[0,1,0]:sliding?[1,0,0]:[0,1,1];
  const s=extend?2:parts?k/3:k,t=extend?-1:parts?h/3:sliding?h?-2:k:h;
  const p=walk(a,u,s),q=walk(b,v,t),join=from(p,q),first=dot(join,u),second=dot(join,v);
  const nearest=Math.abs(first)<1e-10&&Math.abs(second)<1e-10;
  const direction=times(extend&&h?-1:1,join),x=walk(p,direction,k);
  const scene:Scene={points:[["P",p],["Q",q]],segments:[]};
  function track(start:V,d:V,w:number){
    const span=parts?1.35:extend?2.5:sliding?3.3:2.6;
    scene.segments.push([walk(start,d,Math.min(-span,w-.45)),walk(start,d,Math.max(span,w+.45)),"line"]);
  }
  track(a,u,s);track(b,v,t);
  if(extend){
    const sameP=k===0,sameQ=k===(h?-1:1);
    if(!sameP&&!sameQ)scene.points.push(["X",x]);
    scene.segments.push([walk(p,direction,Math.min(-1.4,k-.4)),walk(p,direction,Math.max(1.4,k+.4)),"edge"],
      [p,walk(p,direction,1),"second"]);
  }else scene.segments.push([p,q,"second"]);
  const title=axes?"One parameter for each foot":extend?"The full perpendicular":sliding?"Is the join unique?":parts?"Fractional parameters":"Two scalar equations";
  const caption=extend?"λ = "+k+" · X = "+point(x):parts?"s = "+k+"/3 · t = "+h+"/3":"s = "+s+" · t = "+t;
  const formula=extend?"\\mathbf r=\\overrightarrow{OP}+\\lambda\\mathbf d":
    "\\overrightarrow{PQ}\\cdot\\mathbf u=0,\\quad\\overrightarrow{PQ}\\cdot\\mathbf v=0";
  const guide=extend?"P = "+point(p)+" and Q = "+point(q)+" are the feet on lines of directions u = "+point(u)+" and v = "+point(v)+". The arrow from P shows d = "+point(direction)+". X is the point at parameter λ. "+(!k?"X is at P.":k===(h?-1:1)?"X is at Q.":""):
    "P starts at A = "+point(a)+" and moves s steps along u = "+point(u)+". Q starts at B = "+point(b)+" and moves t steps along v = "+point(v)+".";
  const hint=axes?"The first dot product tests the change in x. The second tests the change in y.":
    parts?"Use exact fractions to verify both equalities. Decimals here are rounded to four places at most.":
    extend?"Set λ to zero to recover P. Solve for the value giving Q. The full line also continues beyond both feet.":
    sliding?"With parallel directions the points can slide together. After the turn Q stays at t = −2 while P moves.":
    "Write the three components of PQ as Q minus P. Each condition is linear in the two parameters.";
  const report=extend?"X = "+point(x)+". d · u = "+f(dot(direction,u))+", d · v = "+f(dot(direction,v))+".":
    "PQ · u = "+f(first)+", PQ · v = "+f(second)+". "+(nearest?"Both conditions hold. ":"Adjust the join. ")+
    "P = "+point(p)+", Q = "+point(q)+". Length = "+f(length3(join))+".";
  return {a,b,u,v,s,t,p,q,join,first,second,nearest,direction,x,extend,sliding,scene,title,caption,formula,guide,hint,report};
}
function lab(key:FP1CommonPerpendicularModel,title:string,step:string,flag:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[step,-3,3,1],(key==="fp1AxisFeet"||key==="fp1CoupledFeet"||key==="fp1FractionFeet")?[flag,-2,2,1]:[flag,0,1,1],["View",0,2,1]],guide,
    result:v=>perpendicularTrial(key,v).report};
}
export const fp1CommonPerpendicularLabs:Record<FP1CommonPerpendicularModel,Activity>={
  fp1AxisFeet:lab("fp1AxisFeet","Locate the two feet","s","t",[
    "Move P on the first line using s.","Move Q on the second line using t.","Check both scalar products together."
  ]),
  fp1CoupledFeet:lab("fp1CoupledFeet","Meet both conditions","s","t",[
    "Find a pair that makes just one product zero.","Adjust the other parameter and see both products change.","Locate the unique pair with two zeros."
  ]),
  fp1FractionFeet:lab("fp1FractionFeet","Use thirds of a step","s numerator","t numerator",[
    "Each click changes one parameter by a third.","Check both dot products.","Compare the exact foot coordinates with the displayed decimals."
  ]),
  fp1CompleteNormal:lab("fp1CompleteNormal","Extend the shortest join","line parameter","Reverse direction",[
    "Trace X through both fixed feet.","Move past Q along the common perpendicular.","Reverse the direction and locate Q again."
  ]),
  fp1SlidingFeet:lab("fp1SlidingFeet","Compare parallel and skew pairs","s","Turn second line along y",[
    "Slide the two points together on parallel lines.","Turn the second direction.","Count how many of these joins remain perpendicular to both."
  ])
};
export const isFP1CommonPerpendicularModel=(key:string):key is FP1CommonPerpendicularModel=>Object.hasOwn(fp1CommonPerpendicularLabs,key);
