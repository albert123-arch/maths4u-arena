import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type AmDerivedFunctionModel="amChordSteps"|"amCloseSides"|"amSlopeMap"|"amShiftSlope"|"amCubicChord";
export type Coefficients=readonly [number,number,number,number];
const families:Coefficients[]=[[0,1,0,0],[0,1,-2,0],[0,0,3,-2],[0,-1,0,4],[0,4,-4,1],[1,0,0,0],[1,0,-3,0]];
export const steps=[2,1,.5,.25,.1,.05,.01] as const;
export const decimal=(n:number)=>String(Number(n.toFixed(8))).replace("-","−");

export function expression(c:Coefficients){
  return c.map((n,i)=>{
    if(n===0)return "";
    const k=Math.abs(n),base=k===1&&i<3?"":String(k);
    return (n>0?"+":"−")+base+["x³","x²","x",""][i];
  }).join("").replace(/^\+/,"")||"0";
}

export function polynomial([c,u,v,w]:Coefficients){
  const value=(x:number)=>((c*x+u)*x+v)*x+w;
  const slope=(x:number)=>(3*c*x+2*u)*x+v;
  function chord(a:number,h:number){
    if(!h)throw new RangeError("A chord needs distinct x-coordinates");
    return slope(a)+(3*c*a+u)*h+c*h*h;
  }
  return {value,slope,chord};
}

export function chordTrial(model:AmDerivedFunctionModel,values:number[]){
  const [a,b,t,k]=values,view=values[values.length-1];
  const map=model==="amSlopeMap",shift=model==="amShiftSlope",trace=map||shift;
  const cubic=model==="amCubicChord",both=model==="amCloseSides";
  const coeff:Coefficients=map?families[b-1]:shift?[0,b,t,k]:cubic?[1,0,k,0]:families[0];
  const {value,slope,chord}=polynomial(coeff);
  const title="y = "+expression(coeff);
  const gap=trace?1:steps[b],h=gap*(t===1&&!both&&!trace?-1:1);
  const gradient=slope(a),right=chord(a,gap),left=chord(a,-gap),m=chord(a,h);
  const rule=expression([0,3*coeff[0],2*coeff[1],coeff[2]]);
  const point="P ("+decimal(a)+", "+decimal(value(a))+")";
  const short=point+" · tangent gradient "+decimal(gradient);
  const report=trace?short+" · gradient function "+rule:
    both?"Left "+decimal(left)+" · right "+decimal(right)+" · "+short:
      "Step "+decimal(h)+" · rise "+decimal(value(a+h)-value(a))+" · chord "+decimal(m)+" · "+short;
  const info=trace?"The top panel shows the curve and its tangent. The lower dot records the gradient at the same x. The vertical scales can differ.":
    both?"The solid chord runs left from P. The dashed chord runs right by the same distance.":
      point+" · Q ("+decimal(a+h)+", "+decimal(value(a+h))+"). Follow the dashed chord as Q moves.";
  const explain=trace?"Read the height of the lower dot as a gradient. A dot below the axis means the original graph is falling.":
    cubic?"The chord gradient includes a term in the square of the step. Averaging opposite steps need not give the tangent gradient.":
      "Divide the change in height by the signed horizontal step. Each step is non-zero. Compare the gradients as its size shrinks.";
  return {title,gradient,rule,value,slope,view,trace,both,info,explain,report,a,h,left,right,m};
}

const base:Limit=["Base x",-3,3,1],level:Limit=["Closeness",0,6,1],side:Limit=["Left side",0,1,1],view:Limit=["View",0,2,1];
export const amDerivedFunctionLabs:Record<AmDerivedFunctionModel,Activity>={
  amChordSteps:{
    title:"Measure a chord",fields:[base,level,side,view],
    guide:["Drag the dot on the scale to move Q closer to P in seven stages.",
      "Use the coordinates to predict the signed rise and the gradient.",
      "Switch sides. Decide which sign changes affect the gradient."],
    result:v=>chordTrial("amChordSteps",v).report
  },
  amCloseSides:{
    title:"Approach from both sides",fields:[base,level,view],
    guide:["Set the base point. Predict which of the two chords is steeper.",
      "Make the gap smaller and compare the two gradients with the tangent.",
      "Move the base to zero and repeat with a negative base."],
    result:v=>chordTrial("amCloseSides",v).report
  },
  amSlopeMap:{
    title:"Trace the derived function",fields:[base,["Curve",1,7,1],view],
    guide:["Move P across the top graph. Predict the lower height at each stop.",
      "Reveal the lower graph and locate any horizontal tangent on the original curve.",
      "Compare the seven curves. Which have the same gradient at two different inputs?"],
    result:v=>chordTrial("amSlopeMap",v).report
  },
  amShiftSlope:{
    title:"Change one coefficient",fields:[base,["Square term",-4,4,1],["Linear term",-4,4,1],["Constant",-4,4,1],view],
    guide:["Keep the input fixed and move the graph vertically. Watch the lower dot.",
      "Change the linear coefficient by one. Predict what happens to every gradient.",
      "Set the square coefficient to zero. Compare a straight line and a constant."],
    result:v=>chordTrial("amShiftSlope",v).report
  },
  amCubicChord:{
    title:"Test a cubic",fields:[base,level,side,["Linear term",-4,4,1],view],
    guide:["Choose a point on the cubic and record the gradient of a chord.",
      "Reverse the step. Average the two readings and compare with the tangent.",
      "Try the origin with no linear term. Does the cubic turn there?"],
    result:v=>chordTrial("amCubicChord",v).report
  }
};
export const isAmDerivedFunctionModel=(key:string):key is AmDerivedFunctionModel=>Object.hasOwn(amDerivedFunctionLabs,key);
