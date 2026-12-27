import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal} from "./public-am-derived-function-tools";

export type AmPracticalOptimisationModel="amFenceBudget"|"amTrimBudget"|"amFoldTray"|"amSealedTank"|"amOutputLimit";
export const reading=(x:number)=>decimal(Number(x.toFixed(4)));

export function designTrial(model:AmPracticalOptimisationModel,v:number[]){
  const [k,m,p]=v,view=v[v.length-1],fence=model==="amFenceBudget",trim=model==="amTrimBudget";
  const tray=model==="amFoldTray",tank=model==="amSealedTank",profit=model==="amOutputLimit";
  const solid=tray||tank,turn=solid?p*30:0,flat=tray&&v[3]===1;
  const lo=profit?0:trim||tank?2:1,hi=profit||trim?12:tank?10:11;
  const unit=profit?1:fence||trim?m/6:m/4;
  const x=k*unit,c=trim?p*p:1,cap=profit?p:12;
  const allowed=!profit||k>=2&&k<=cap;
  const other=(t:number)=>fence?4*m-2*t:trim?m*m/t:tray?6*m-2*t:tank?2*m**3/t**2:0;
  const objective=(t:number)=>fence?t*other(t):trim?2*c*t+2*other(t):
    tray?t*other(t)**2:tank?2*t*t+4*m**3/t:t*(2*m-t)-9;
  const derivative=(t:number)=>fence?4*(m-t):trim?2*c-2*m*m/t**2:
    tray?(6*m-2*t)*(6*m-6*t):tank?4*t-4*m**3/t**2:2*(m-t);
  const bestTick=profit?Math.max(2,Math.min(m,cap)):trim?6/p:fence?6:4;
  const bestX=bestTick*unit,best=objective(bestX),value=objective(x),slope=derivative(x),y=other(x);
  const extreme=trim||tank?"Minimum":"Maximum";
  const title=fence?4*m+" m of fence · wall above":trim?"Panel of area "+m*m+" m²":
    tray?6*m+" cm sheet · "+(flat?"net":"open tray"):tank?"Sealed can · "+2*m**3+"π cm³":"Output from 2 to "+cap+" tonnes";
  const figure=fence?"Across "+reading(y)+" m":trim?"Height "+reading(y)+" m · rate "+c+" per m across":
    tray?"Base side "+reading(y)+" cm":tank?"Height "+reading(y)+" cm":allowed?"Within the contract":"Outside the contract";
  const units=fence?" m²":trim?" credits":tray?" cm³":tank?"π cm²":" × £100";
  const length=profit?" t":solid?" cm":" m";
  const caption=(tank?"Radius":tray?"Cut":fence?"Depth":trim?"Width":"Output")+" x = "+reading(x)+length;
  const measure=fence?"Area":trim?"Cost":tray?"Volume":tank?"Surface area ÷ π":"Profit in £100s";
  const constraint=fence?"2x+y="+4*m:trim?"xy="+m*m:tray?"y="+6*m+"-2x":
    tank?"\\pi x^2h="+2*m**3+"\\pi":"P="+2*m+"x-x^2-9";
  const formula=fence?"A=x("+4*m+"-2x)":trim?"C="+2*c+"x+\\frac{"+2*m*m+"}{x}":
    tray?"V=x("+6*m+"-2x)^2":tank?"S/\\pi=2x^2+\\frac{"+4*m**3+"}{x}":"P'= "+2*m+"-2x";
  const domain=fence?"0<x<"+2*m:tray?"0<x<"+3*m:profit?"2\\le x\\le "+cap:"x>0";
  const guide=fence?"Drag the depth. The wall is free. Follow the enclosed area below.":
    trim?"The two vertical edges cost one credit per metre. Change the horizontal rate, then find the cheapest shape.":
    tray?"Switch between the corner cuts and the folded tray. Check how the height and base compete.":
    tank?"Turn the can. Compare the height with the diameter while the volume stays fixed.":
    "The shaded band is the permitted range. Move the output cap past the turning point.";
  const proof=fence?"The area gradient changes from positive to negative when the depth passes one quarter of the fence length.":
    trim?"The derivative increases from negative to positive as the width passes the minimum.":
    tray?"Inside the domain the base side is positive. The other derivative factor changes from positive to negative.":
    tank?"Multiply the derivative of area divided by π by the positive squared radius. The result increases through zero.":
    m<=2?"Profit decreases to the right of the lower limit.":m>=cap?"Profit increases up to the upper limit.":
    "Profit rises then falls within the contract.";
  const limits=profit?" · Minimum "+reading(Math.min(objective(2),objective(cap)))+units+" at "+
    (objective(2)===objective(cap)?"2 t and "+cap+" t":(objective(2)<objective(cap)?2:cap)+" t"):"";
  const report=(allowed?"Current ":"Outside range · ")+reading(value)+units+" · gradient "+reading(slope)+
    (tank?" for S/π":"")+" · "+extreme+" "+reading(best)+units+" at x = "+reading(bestX)+length+limits;
  return {k,m,c,cap,view,lo,hi,solid,flat,turn,tray,tank,fence,trim,profit,unit,x,y,other,objective,derivative,allowed,
    bestTick,bestX,best,value,slope,title,figure,caption,measure,constraint,formula,domain,guide,proof,report};
}
const position:Limit=["Position",1,11,1],view:Limit=["View",0,2,1],turn:Limit=["Turn steps",0,11,1];
export const amPracticalOptimisationLabs:Record<AmPracticalOptimisationModel,Activity>={
  amFenceBudget:{
    title:"Keep three lengths fixed in total",fields:[position,["Quarter of fence length",3,10,1],view],
    guide:["Identify the three paid edges.","Trade depth for length along the wall.",
      "Check the area either side of the best depth. Change the fence budget and compare."],
    result:v=>designTrial("amFenceBudget",v).report
  },
  amTrimBudget:{
    title:"Minimise the price of trim",fields:[["Position",2,12,1],["Square root of area",2,8,1],["Price setting",1,2,1],view],
    guide:["Keep the panel area fixed.","Compare the cheapest width with the square panel.",
      "Charge four times as much for each horizontal edge. What changes?"],
    result:v=>designTrial("amTrimBudget",v).report
  },
  amFoldTray:{
    title:"Test an open tray",fields:[position,["Sixth of sheet side",2,6,1],turn,["Net view",0,1,1],view],
    guide:["Check the four cut corners on the net.","Fold it, then turn it to compare height and base side.",
      "Test the best volume. Explain why the larger root of the first derivative is outside the physical domain."],
    result:v=>designTrial("amFoldTray",v).report
  },
  amSealedTank:{
    title:"Balance wall and lid area",fields:[["Position",2,10,1],["Volume scale",2,6,1],turn,view],
    guide:["Read the fixed capacity. Include both circular ends.","Change radius, then turn the view.",
      "Compare the best diameter and height. Increase the volume scale and repeat."],
    result:v=>designTrial("amSealedTank",v).report
  },
  amOutputLimit:{
    title:"Apply a production limit",fields:[["Tonnes",0,12,1],["Half the linear coefficient",1,10,1],["Upper limit",4,12,1],view],
    guide:["Identify the shaded interval.","Locate the unrestricted turning point.",
      "Reduce the upper limit. Compare the permitted endpoint values with any interior candidates."],
    result:v=>designTrial("amOutputLimit",v).report
  }
};
export const isAmPracticalOptimisationModel=(key:string):key is AmPracticalOptimisationModel=>Object.hasOwn(amPracticalOptimisationLabs,key);
