import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";
import {waveAngle} from "./public-am-amplitude-period-tools";

export type AmChallengingFunctionsModel="amRadicalInputs"|"amShiftLogReturn"|"amPowerBranch"|"amSineBranch"|"amFractionCycle";
const num=(x:number)=>String(x).replace("-","−");
const shift=(x:number)=>x?(x<0?" − ":" + ")+Math.abs(x):"";
const ratio=(n:number,d:number)=>ratioLabel(n,d).replace("-","−");
const interval=(l:number,r:number)=>"["+num(l)+", "+num(r)+"]";
const result=(ok:boolean)=>ok?"Both identities hold":"Fails as an inverse";
const missing="no value";
const field=(title:string,lo:number,hi:number):Limit=>[title,lo,hi,1];
const view=field("View",0,2),order=field("Start with g",0,1),side=field("Branch of f",0,1),guess=field("Branch of g",0,1);
const horizontal=field("Horizontal shift",-1,1),vertical=field("Vertical shift",-2,2);
export function challengeSnap(x:number,lo:number,hi:number){
  return Math.max(lo,Math.min(hi,Math.round(lo+(hi-lo)*(x-50)/340)));
}

export function challengeTrial(model:AmChallengingFunctionsModel,v:number[]){
  const [i,j,k,m,p]=v,view=v.at(-1)!,reverse=!!v.at(-2);
  const operations=reverse?["g","f"]:["f","g"];
  if(model==="amRadicalInputs"){
    const h=i,r=j,inside=!!k,x=m;
    const square=h?"(x"+shift(-h)+")²":"x²";
    const header="y = √("+(inside?r*r+" − "+square:square+" − "+r*r)+")";
    const left=h-r,right=h+r;
    const rad=(t:number)=>(inside?-1:1)*((t-h)**2-r*r);
    const y=rad(x)<0?null:Math.sqrt(rad(x));
    const domain=inside?interval(left,right):"x ≤ "+num(left)+" or x ≥ "+num(right);
    const note="x = "+num(x)+" · y "+(y===null?"excluded":"= "+(Number.isInteger(y)?num(y):"√"+rad(x)));
    const detail="Domain "+domain;
    const explain=inside?"The distance from the centre is at most "+r+". The endpoints give zero, and the maximum height is "+r+".":
      "The distance from the centre must be at least "+r+". Either outer branch can be kept to obtain an inverse. Keeping both repeats every height.";
    return {kind:"curve" as const,view,lo:-5,hi:5,probe:x,inside,x,y,h,r,left,right,rad,header,domain,note,detail,explain,report:header+". "+detail+". "+note+"."};
  }
  if(model==="amShiftLogReturn"){
    const base=i,h=j,offset=m,x=p,log=base===2?"log₂":"log₃";
    const header="f(x) = "+base+"^(x"+shift(-h)+")"+shift(k),second="g(x) = "+log+"(x"+shift(-k)+")"+shift(offset);
    const valid=!reverse||x>k;
    const n=reverse?offset-h:x-h,factor=base**Math.max(n,0),divisor=base**Math.max(-n,0);
    const power=valid&&reverse?Math.log(x-k)/Math.log(base):0;
    const logText=Math.abs(Math.round(power)-power)<1e-9?num(Math.round(power)+offset):log+"("+(x-k)+")"+shift(offset);
    const middle=!valid?missing:reverse?logText:ratio(factor+k*divisor,divisor);
    const end=!valid?missing:reverse?ratio(factor*(x-k)+k*divisor,divisor):num(x-h+offset);
    const values=[num(x),middle,end];
    const note=valid?(reverse?"fg":"gf")+"("+num(x)+") = "+end:"Outside the domain of g";
    const detail=result(offset===h);
    const explain="The exponent shifts the input by "+num(-h)+". The logarithm undoes the power only after the vertical shift is removed. Its input must exceed "+num(k)+". The last addition must restore "+num(h)+".";
    const report=header+". "+second+". "+note+". "+detail+".";
    return {kind:"log" as const,view,lo:-2,hi:4,probe:x,base,h,k,offset,valid,values,operations,header,second,note,detail,explain,report};
  }
  if(model==="amPowerBranch"){
    const h=i,left=!!j,chosen=!!k,distance=m;
    const heights=[0,.5,1,2,4,16],y=reverse?heights[p]:2**(distance**2);
    const valid=y>=1;
    const u=valid?Math.sqrt(Math.log2(y)):0;
    const original=h+(left?-u:u),trial=h+(chosen?-u:u);
    const permitted=valid&&(left===chosen||u===0);
    const originalText=num(h+(left?-distance:distance)),height=y===.5?"1/2":num(y);
    const offset=Number.isInteger(u)?num(trial):(h?num(h)+(chosen?" − ":" + "):chosen?"−":"")+"√2";
    const values=reverse?[height,valid?offset:missing,permitted?height:missing]:
      [originalText,height,offset];
    const header="f(x) = 2^((x"+shift(-h)+")²), x "+(left?"≤ ":"≥ ")+num(h);
    const second="g(x) = "+num(h)+(chosen?" − ":" + ")+"√(log₂ x)";
    const note=!valid?"Need x ≥ 1":reverse&&!permitted?"Outside the domain of f":
      !permitted?"Wrong original branch":left===chosen?"Input recovered":"Only the vertex agrees";
    const detail=result(left===chosen);
    const explain="The logarithm gives a square, so the inverse accepts inputs at least 1. Choose the sign that returns values to the original side of "+num(h)+". Testing at 1 alone hides the sign error.";
    const report=header+". "+second+". "+values.join(" → ")+". "+note+". "+detail+".";
    return {kind:"power" as const,view,lo:0,hi:reverse?5:2,probe:reverse?p:m,h,reverse,left,chosen,original,trial,valid,permitted,values,operations,header,second,note,detail,explain,report};
  }
  if(model==="amSineBranch"){
    const a=i,left=!!j,chosen=!!k,step=m,rad=!!p;
    const principal=-90+30*step,original=left?180-principal:principal,trial=chosen?180-principal:principal;
    const valid=original===trial;
    const f=(x:number)=>1+a*Math.sin(x*Math.PI/180);
    const y=f(principal),mid=step===1||step===5?"1"+(step===1?" − ":" + ")+"√3"+(a===1?"/2":""):ratio(Math.round(2*y),2);
    const angle=(x:number)=>waveAngle(x,rad),range=(fall:boolean)=>"["+angle(fall?90:-90)+", "+angle(fall?270:90)+"]";
    const header="f(x) = 1 + "+(a===1?"":"2")+"sin x";
    const second="g returns angles in "+range(chosen);
    const values=reverse?[mid,angle(trial),valid?mid:missing]:[angle(original),mid,angle(trial)];
    const note="Domain of f "+range(left);
    const detail=result(left===chosen);
    const explain="Equal sine values can come from different angles. After undoing the shift and scale, g must return an angle in the selected interval. The two intervals share only the peak angle.";
    const report=header+". "+note+". "+second+". "+values.join(" → ")+". "+detail+".";
    return {kind:"wave" as const,view,lo:0,hi:6,probe:step,a,left,chosen,f,original,trial,valid,y,values,operations,header,second,note,detail,explain,report};
  }
  const h=i,x=k,ops=["ff","fff","fg","gf","gg","ggg"][j];
  const header="f(x) = "+(h?num(h)+" + ":"")+"1/("+num(h+1)+" − x)";
  const second="g(x) = "+num(h+1)+" − 1/(x"+shift(-h)+")";
  const values=[num(x)];
  let n=x-h,d=1,block=0;
  // Store a reduced-size integer pair for the offset x − h. Never evaluate past a pole.
  for(const op of ops){
    if(!block){
      [n,d]=op==="f"?[d,d-n]:[n-d,n];
      if(!d)block=values.length;
    }
    values.push(block?missing:ratio(n+h*d,d));
  }
  const holes=j===2?[h+1]:j===3?[h]:[h,h+1];
  const name=ops.split("").reverse().join("");
  const note=block?"Blocked at step "+block:name+"("+num(x)+") = "+values.at(-1);
  const detail="Exclude "+holes.map(num).join(" and ");
  const explain="Read the arrows in order. Keep every exclusion, even after a fraction cancels. Two repetitions can match the inverse formula on a smaller domain. Three can return the starting value wherever all steps exist.";
  const report=header+". "+second+". "+values.join(" → ")+". "+note+". "+detail+".";
  return {kind:"cycle" as const,view,lo:-4,hi:4,probe:x,h,block,holes,values,operations:ops.split(""),header,second,note,detail,explain,report};
}
export const amChallengingFunctionsLabs:Record<AmChallengingFunctionsModel,Activity>={
  amRadicalInputs:{
    title:"Separate or join the domain",fields:[horizontal,field("Distance",1,3),field("Reverse difference",0,1),field("Input",-5,5),view],
    guide:["Drag across the input axis. Mark both inputs that produce zero.",
      "Reverse the order of subtraction inside the root. Compare the allowed intervals.",
      "Keep a part of the graph on which a single inverse would exist. Predict its range."],
    result:v=>challengeTrial("amRadicalInputs",v).report
  },
  amShiftLogReturn:{
    title:"Balance exponential and logarithmic shifts",fields:[field("Base",2,3),horizontal,vertical,field("Final shift in g",-1,1),field("Input",-2,4),order,view],
    guide:["Read both rules and predict which constant is needed in g.",
      "Drag the input along the scale. Swap the order and test the excluded boundary.",
      "Check algebraically that the shifts cancel for every input in each domain."],
    result:v=>challengeTrial("amShiftLogReturn",v).report
  },
  amPowerBranch:{
    title:"Undo a power of a square",fields:[horizontal,side,guess,field("Original distance",0,2),field("Inverse input card",0,5),order,view],
    guide:["The original uses a right or left branch. Test the proposed return at the vertex and then away from it.",
      "Swap order to try inverse inputs 0, 1/2, 1, 2, 4 and 16 on the scale.",
      "Change the candidate sign. Which order can fail because the second rule refuses the intermediate value?"],
    result:v=>challengeTrial("amPowerBranch",v).report
  },
  amSineBranch:{
    title:"Choose the returning angle",fields:[field("Sine multiplier",1,2),side,guess,field("Height step",0,6),field("Radians",0,1),order,view],
    guide:["Drag along the scale through seven exact heights. Compare the two angles at the same height.",
      "The solid half-turn is the domain of f. Choose whether g returns to the rising or falling half.",
      "Swap the order. Test the peak and a point below it, then change to radians."],
    result:v=>challengeTrial("amSineBranch",v).report
  },
  amFractionCycle:{
    title:"Keep every missing input",fields:[horizontal,field("Chain card",0,5),field("Input",-4,4),view],
    guide:["Follow the functions from left to right in the diagram. Drag the starting input and watch for the first blocked step.",
      "Compare two uses of f with one use of g. Check the excluded values before declaring equality.",
      "Try three repeats and both inverse orders. Shift the rules and predict where the missing inputs move."],
    result:v=>challengeTrial("amFractionCycle",v).report
  }
};
export const isAmChallengingFunctionsModel=(key:string):key is AmChallengingFunctionsModel=>Object.hasOwn(amChallengingFunctionsLabs,key);
