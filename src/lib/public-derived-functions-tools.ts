import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type DerivedModel="dfPower"|"dfCurve"|"dfTangent"|"dfTurns"|"dfBall"|"dfFold";
export const clean=(x:number)=>Number(x.toFixed(5));
const superscript=["","","²","³","⁴","⁵","⁶"];
export function polynomial(coefficients:number[],variable="x"){
  let result="";
  for(const [i,k] of coefficients.entries()){
    if(!k)continue;
    const n=coefficients.length-1-i;
    const sign=result?(k<0?" − ":" + "):k<0?"−":"";
    result+=sign+(n&&Math.abs(k)===1?"":clean(Math.abs(k)).toString())+(n?variable+superscript[n]:"");
  }
  return result||"0";
}
export function stationary([a,b,c]:number[]){
  if(!a)return b?[{x:-c/(2*b),kind:b>0?"minimum":"maximum"}]:[];
  const disc=4*b*b-12*a*c;
  if(disc<0)return [];
  if(!disc)return [{x:-b/(3*a),kind:"no turn"}];
  return [-1,1].map(sign=>({x:(-2*b+sign*Math.sqrt(disc))/(6*a),kind:sign>0?"minimum":"maximum"})).sort((p,q)=>p.x-q.x);
}

export function derivedGraph(model:Exclude<DerivedModel,"dfFold">,v:number[]){
  const power=model==="dfPower",ball=model==="dfBall";
  const coeffs=power?[v[0],...Array<number>(v[1]).fill(0)]:ball?[-5,v[0],0]:v.slice(0,4);
  const derived=coeffs.slice(0,-1).map((a,i)=>a*(coeffs.length-1-i));
  const t=power?v[2]:ball?v[1]:v[4],variable=ball?"t":"x";
  const evalAt=(cs:number[],x:number)=>cs.reduce((s,k)=>s*x+k,0);
  const at=(x:number)=>evalAt(coeffs,x),slope=(x:number)=>evalAt(derived,x);
  const tangent=(x:number)=>({m:slope(x),b:at(x)-x*slope(x)});
  const p=tangent(t),q=model==="dfTangent"&&v[6]===1?tangent(v[5]):null;
  const normal=model==="dfTangent"&&v[6]===2;
  const meet=q&&p.m!==q.m?(q.b-p.b)/(p.m-q.m):null;
  const points=model==="dfTurns"?stationary(v).map(r=>({...r,y:at(r.x)})):[];
  return {at,slope,t,y:at(t),p,q,normal,meet,points,rule:polynomial(coeffs,variable),gradient:polynomial(derived,variable)};
}
export function tray([side,cut]:number[]){
  const base=side-2*cut;
  return {base,volume:cut*base**2,rate:base*(side-6*cut)};
}
function report(model:DerivedModel,v:number[]){
  if(model==="dfFold"){
    const {volume,rate}=tray(v);
    return "Volume "+volume+" cm³ · gradient "+rate+" cm²";
  }
  const {gradient,t,y,p,q,normal,meet,points}=derivedGraph(model,v);
  if(model==="dfBall")return "Height "+clean(y)+" m · vertical velocity "+clean(p.m)+" m/s";
  if(model==="dfTangent"){
    const second=q?(meet===null?q.b===p.b?" · same line":" · parallel":" · meet at ("+clean(meet)+", "+clean(p.m*meet+p.b)+")"):
      normal?(p.m?" · normal gradient "+clean(-1/p.m):" · normal x = "+t):"";
    return "Tangent y = "+polynomial([p.m,p.b])+second;
  }
  if(model==="dfTurns"){
    if(gradient==="0")return "Every point is stationary on this constant graph";
    return points.map(r=>r.kind+" ("+clean(r.x)+", "+clean(r.y)+")").join(" · ")||"No stationary points";
  }
  return "Derivative "+gradient+" · gradient "+clean(p.m)+" at x = "+t;
}
const terms:Limit[]=[["Cubic coefficient",-3,3,0.25],["Square coefficient",-12,12,0.25],["Linear coefficient",-24,24,0.25],["Constant",-24,24,0.25],["Trace x",-6,6,0.25]];
const view:Limit=["Graph derivative",0,1,1];
const activity=(model:DerivedModel,title:string,fields:Limit[],guide:Activity["guide"]):Activity=>({title,fields,guide,result:v=>report(model,v)});
export const derivedLabs:Record<DerivedModel,Activity>={
  dfPower:activity("dfPower","Match a power to its derivative",[["Coefficient",-10,10,0.25],["Index",0,6,1],["Trace x",-2,2,0.25],view],
    ["The dashed line is tangent at the marked point. A horizontal tangent has gradient zero.","Move the point. Predict its gradient, then change to the derivative graph. Read the height at the same x. The vertical scale can change.","How do the graphs differ for powers zero and one?"]),
  dfCurve:activity("dfCurve","Follow the gradient",[...terms,view],
    ["The four coefficients are for x³, x², x and the constant. Set unused coefficients to zero.","Read a height and estimate a slope. Switch graphs at the same input to check. Try changing just the constant.","Which graph changes when the original curve moves up?"]),
  dfTangent:activity("dfTangent","Build and compare tangent lines",[...terms,["Second x",-6,6,0.25],["Line mode",0,2,1]],
    ["The dashed line follows the curve at the first input. The value of y there fixes the intercept once you know the slope.","Choose one tangent, two tangents or a normal. Use the second input for the second tangent. Intersections can be outside the window.","Why does a horizontal tangent have a vertical normal? Check slopes using units rather than screen angles."]),
  dfTurns:activity("dfTurns","Test the slopes either side",[...terms,["Mark stationary points",0,1,1]],
    ["Predict the roots of the derivative. A zero gradient gives a stationary point.","Move the trace just left and right. Compare signs and reveal all stationary points. Their coordinates are rounded to five decimal places where needed.","Can the gradient vanish without a change of sign?"]),
  dfBall:activity("dfBall","From launch to landing",[["Launch speed",20,30,1],["Time (s)",0,4,0.1],view],
    ["The ball starts at ground level. Its vertical displacement in metres is ut − 5t², with u the launch speed in m/s.","Explore the first four seconds and switch from height to velocity. The graph continues to the time the ball lands.","Where does the velocity change sign and what happens to the height?"]),
  dfFold:activity("dfFold","Cut and fold a square tray",[["Sheet side (cm)",24,36,1],["Corner cut (cm)",0.5,11.5,0.5],["Turn (degrees)",0,359,1],["Show net",0,1,1]],
    ["Remove a square from each corner, fold up the edges and leave the top open. All dimensions use centimetres.","Compare the flat net and the tray, then drag to turn it. Try a half-centimetre change on either side of a volume peak. The slider samples feasible cuts.","Why does a tiny cut or a very narrow base waste capacity?"])
};
export const isDerivedModel=(m:string):m is DerivedModel=>Object.hasOwn(derivedLabs,m);
