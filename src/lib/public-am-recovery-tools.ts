import type {Activity} from "./public-activities";
import {pairData} from "./public-am-straight-lines-tools";
import {frac} from "./public-lines-tools";
import type {Limit} from "./public-number-tools";
import type {Point} from "./public-simple-plane-transformations-tools";

export type AmRecoveryModel="amPowerRecovery"|"amGrowthRecovery"|"amSquareRecovery"|"amExpRecovery"|"amCubeRecovery";
const graphFields=(size=8):Limit[]=>[
  ["P horizontal",-size,size,1],["P vertical",-10,12,1],["Q horizontal",-size,size,1],["Q vertical",-10,12,1],
  ["Test X",-size,size,0.5]
];
const base:Limit=["Log base choice",0,2,1],step:Limit=["Working stage",0,2,1];
const paired=(t:number)=>t===0?[0]:[-Math.sqrt(t),Math.sqrt(t)];
const logNames=["\\lg","\\ln","\\log_2"];
const bases=[10,Math.E,2],baseNames=["10","e","2"];

export function restorePoint(model:AmRecoveryModel,x:number,y:number,choice:number):Point[]{
  switch(model){
    case "amPowerRecovery":return [[bases[choice]**x,bases[choice]**y]];
    case "amGrowthRecovery":return [[x,bases[choice]**y]];
    case "amSquareRecovery":{
      if(y<0)return [];
      const outputs=y===0||choice===0?paired(y):[choice===1?Math.sqrt(y):-Math.sqrt(y)];
      return outputs.map(v=>[Math.cbrt(x),v]);
    }
    case "amExpRecovery":return x<0||y<=0?[]:paired(x).map(u=>[u,Math.log(y)/2]);
    case "amCubeRecovery":return [[Math.exp(x),Math.cbrt(y)]];
  }
}

const axes=(model:AmRecoveryModel,k:number)=>{
  switch(model){
    case "amPowerRecovery":return [logNames[k]+" x",logNames[k]+" y","x > 0 and y > 0"];
    case "amGrowthRecovery":return ["x",logNames[k]+" y","Any real x · y > 0"];
    case "amSquareRecovery":return ["x^3","y^2",["Y ≥ 0 · both signs","Y ≥ 0 · y ≥ 0","Y ≥ 0 · y ≤ 0"][k]];
    case "amExpRecovery":return ["x^2","e^{2y}","X ≥ 0 and Y > 0"];
    case "amCubeRecovery":return ["\\ln x","y^3","x > 0 · any real y"];
  }
};
function exponent(str:string){
  const [a,b]=str.split("/");
  return b?(a.startsWith("-")?"-":"")+"\\frac{"+Math.abs(Number(a))+"}{"+b+"}":str;
}
function original(model:AmRecoveryModel,k:number,rhs:string,m:string,c:string){
  const front=baseNames[k]+"^{"+exponent(c)+"}";
  switch(model){
    case "amPowerRecovery":return front+"x^{"+exponent(m)+"}";
    case "amGrowthRecovery":return front+"\\left("+baseNames[k]+"^{"+exponent(m)+"}\\right)^x";
    case "amSquareRecovery":return ["\\pm ","","-"][k]+"\\sqrt{"+rhs+"}";
    case "amExpRecovery":return "\\frac12\\ln\\left("+rhs+"\\right)";
    case "amCubeRecovery":return "\\sqrt[3]{"+rhs+"}";
  }
}

export function recoveryData(model:AmRecoveryModel,values:number[]){
  const [x,y,u,v,t]=values,k=values.length===7?values[5]:0,stage=values.at(-1)!;
  const logs=model==="amPowerRecovery"||model==="amGrowthRecovery";
  const square=model==="amSquareRecovery",exp=model==="amExpRecovery";
  const options=logs?["Base 10","Base e","Base 2"]:square?["Both signs","Non-negative y","Non-positive y"]:[];
  const [horizontal,vertical,domain]=axes(model,k);
  const variables="X="+horizontal+",\\quad Y="+vertical;
  const {dx,dy,line}=pairData([x,y,u,v,0]);
  const intercept=u*y-x*v;
  const at=(X:number)=>(dy*X+intercept)/dx;
  const testY=dx?at(t):null;
  const testExact=dx?frac(2*(dy*t+intercept),2*dx):null;
  const m=dx?line.m!:null,c=dx?line.iy:null;
  const rhs=dx?line.form!.slice(2):"";
  const equation=dx?"Y="+rhs.replace("x","X"):null;
  const substitution=dx?vertical+"="+rhs.replace("x",horizontal):null;
  const solution=dx?"y="+original(model,k,rhs.replace("x",horizontal),m!,c!):null;
  const P:Point=[x,y],Q:Point=[u,v];
  const point=(p:Point)=>restorePoint(model,p[0],p[1],k);
  const pOriginal=point(P),qOriginal=point(Q);
  const trial=testY===null?[]:point([t,testY]);
  const inputsOK=!!pOriginal.length&&!!qOriginal.length;
  const prefix=!inputsOK?"A marked point has no original pair. ":"";
  const report=!dx?(dy?"Vertical line. No finite gradient.":"P and Q coincide. A second point is needed."):
    prefix+"Gradient "+m+". Intercept "+c+". At X = "+t+", Y = "+testExact+". "+
    (trial.length===0?"No original pair.":trial.length===1?"One original pair.":"Two original pairs.");
  return {P,Q,t,k,stage,options,variables,domain,dx,dy,at,testY,testExact,m,c,equation,substitution,solution,
    pOriginal,qOriginal,trial,inputsOK,report,square,exp};
}

// Limit the solid part of the line to points that can be mapped back.
export function recoveryWindow(data:ReturnType<typeof recoveryData>,lo:number,hi:number){
  const {P,dx,dy,square,exp,at}=data;
  if(!dx)return null;
  if(exp)lo=Math.max(lo,0);
  if(square||exp){
    if(!dy){
      if(P[1]<0||exp&&P[1]===0)return null;
    }else{
      const zero=P[0]-P[1]*dx/dy;
      if(dy/dx>0)lo=Math.max(lo,zero);
      else hi=Math.min(hi,zero);
    }
  }
  if(lo>hi||exp&&lo===hi)return null;
  const edge=(x:number)=>{
    const y=at(x);
    const zero=Math.abs(y)<1e-10;
    return {x,y:zero?0:y,open:exp&&zero};
  };
  return [edge(lo),edge(hi)];
}

export const amRecoveryLabs:Record<AmRecoveryModel,Activity>={
  amPowerRecovery:{
    title:"Read a power law backwards",
    fields:[...graphFields(6),base,step],
    guide:["P and Q are on a graph of log y against log x. Predict the exponent from the rise and run.",
      "Substitute for X and Y and recover the original pairs. Test the intercept. Change the base while keeping P and Q fixed.",
      "Which constant is a power of the log base? Why does X = 0 give x = 1?"],
    result:v=>recoveryData("amPowerRecovery",v).report
  },
  amGrowthRecovery:{
    title:"Restore the starting value and multiplier",
    fields:[...graphFields(6),base,step],
    guide:["A straight line gives log y against the original x. Predict growth or decay from its gradient.",
      "Recover the model. Move Test X by one unit. Compare the ratio of the two original outputs with the base raised to the gradient.",
      "Which value gives the starting amount? Try a horizontal line and explain what its multiplier must be."],
    result:v=>recoveryData("amGrowthRecovery",v).report
  },
  amSquareRecovery:{
    title:"Choose the square-root branch",
    fields:[...graphFields(),["Sign choice",0,2,1],step],
    guide:["Here X is a cube and Y is a square. Can every point on the extended line be an original reading?",
      "Recover both signs and change the sign condition. Test positive, zero and negative Y by moving Test X or the line.",
      "Explain why one transformed point can have two original outputs, a single output or none."],
    result:v=>recoveryData("amSquareRecovery",v).report
  },
  amExpRecovery:{
    title:"Find where a logarithm is possible",
    fields:[...graphFields(10),step],
    guide:["A square cannot be negative. An exponential is strictly positive. Predict which part of the line can represent readings.",
      "Choose Recover y and move Test X. Compare X = 0 with Y = 0. Change the gradient by moving Q.",
      "Why can one transformed point represent two inputs? Why is an open endpoint excluded?"],
    result:v=>recoveryData("amExpRecovery",v).report
  },
  amCubeRecovery:{
    title:"Recover an input from its logarithm",
    fields:[...graphFields(),step],
    guide:["The original input is positive. Can either transformed coordinate be negative?",
      "Move P and Q and check the slope triangle. Recover y, then test the intercept and a negative X. Try giving P and Q the same horizontal coordinate.",
      "Which operation recovers x? Why is there exactly one real cube root even below the axis?"],
    result:v=>recoveryData("amCubeRecovery",v).report
  }
};
export const isAmRecoveryModel=(key:string):key is AmRecoveryModel=>Object.hasOwn(amRecoveryLabs,key);
