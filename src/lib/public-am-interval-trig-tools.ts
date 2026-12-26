import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {intersections,trigNames} from "./public-trig-graphs-tools";
import {waveAngle} from "./public-am-amplitude-period-tools";
import {exactOrRounded} from "./public-am-trig-identities-tools";

export type AmIntervalTrigModel="amSinePartner"|"amCosineWindow"|"amTangentTurns"|"amInverseCut"|"amAngleWindow";
const halfRoot=Math.sqrt(3)/2,thirdRoot=1/Math.sqrt(3);
const heights=[-1,-halfRoot,-Math.SQRT1_2,-.5,0,.5,.6,Math.SQRT1_2,halfRoot,1];
const ratios=[-Math.sqrt(3),-1,-.75,-thirdRoot,0,thirdRoot,1,4/3,Math.sqrt(3)];
const inverse=[-2,-1,-.5,0,.5,1,2,1.25];
const levels=["−1","−√3/2","−√2/2","−1/2","0","1/2","0.6","√2/2","√3/2","1"];
const slopes=["−√3","−1","−3/4","−1/√3","0","1/√3","1","4/3","√3"];
const fractions=["−2","−1","−1/2","0","1/2","1","2","5/4"];
const flipped=["−1/2","−1","−2","","2","1","1/2","4/5"];
const spans=[[0,360],[-180,180],[-90,270],[0,180],[-360,360]];
const tidy=(n:number)=>Math.round(n*1e9)/1e9||0;

// Work in degrees internally. Copy a complete turn before trimming at either boundary.
export function intervalRoots(fn:number,level:number,lo:number,hi:number,left=true,right=true){
  const roots=new Set<number>();
  for(const a of intersections(fn,level)){
    for(let n=Math.floor(lo/360)-1;n<=Math.floor(hi/360);n++){
      const t=tidy(a+360*n);
      if((t>lo||left&&t===lo)&&(t<hi||right&&t===hi))roots.add(t);
    }
  }
  return [...roots].sort((x,y)=>x-y);
}
export const rootLabel=(x:number,rad:boolean)=>Math.abs(12*x-Math.round(12*x))<1e-7?
  waveAngle(Math.round(x*12)/12,rad):exactOrRounded(x,rad);
export function snapCut(y:number,tan:boolean,circle:boolean){
  const target=circle?(172-y)/109:(176-y)*(tan?2.5:1.25)/110;
  const values=tan?ratios:heights;
  return values.reduce((a,t,i)=>Math.abs(target-t)<Math.abs(target-values[a])?i:a,0);
}

export function intervalTrial(model:AmIntervalTrigModel,v:number[]){
  const circle=model==="amSinePartner",cos=model==="amCosineWindow",tan=model==="amTangentTurns";
  const reciprocal=model==="amInverseCut",transform=model==="amAngleWindow",rad=v.at(-2)===1;
  const card=circle||cos||tan?v[0]:v[1],ratio=v[0];
  const zero=reciprocal&&inverse[card]===0;
  // cot x = 0 has a solution even though tan x has no value there.
  const impossible=zero&&ratio!==2;
  const fn=circle?0:cos||zero&&ratio===2?1:tan?2:ratio;
  const level=reciprocal?zero?0:1/inverse[card]:tan?ratios[card]:heights[card];
  const label=reciprocal?zero?"0":flipped[card]:tan?slopes[card]:levels[card];
  const [lo,hi]=spans[circle||reciprocal?0:transform?3:v[1]];
  const left=!cos||v[2]%2===0,right=cos?v[2]<2:tan?Boolean(v[2]):transform?Boolean(v[4]):!circle;
  const k=transform?v[2]:1,shift=transform?v[3]*30:0;
  const lower=k*lo+shift,upper=k*hi+shift,angle=(x:number)=>waveAngle(x,rad);
  const input=transform?k+"x"+(shift?(shift>0?" + ":" − ")+angle(Math.abs(shift)):""):"x";
  const bounds=(a:number,b:number,name:string)=>angle(a)+(left?" ≤ ":" < ")+name+(right?" ≤ ":" < ")+angle(b);
  const header=reciprocal?["cosec","sec","cot"][ratio]+" x = "+fractions[card]:
    trigNames[fn]+" "+(transform?"("+input+")":"x")+" = "+label;
  const graph=impossible?"No reciprocal can equal zero":trigNames[fn]+" "+(transform?"u":"x")+" = "+label;
  const roots=impossible?[]:intervalRoots(fn,level,lower,upper,left,right);
  const closed=impossible?[]:intervalRoots(fn,level,lower,upper);
  const x=roots.map(u=>tidy((u-shift)/k));
  const show=(list:number[])=>list.map(a=>rootLabel(a,rad)).join(", ");
  const list=show(x);
  const count=x.length+" solution"+(x.length===1?"":"s");
  const note=transform?bounds(lower,upper,"u"):reciprocal?impossible?graph:"Plot · "+graph:bounds(lo,hi,"x");
  const prompt=circle?"Count angles in one turn":tan?"How far apart are the roots?":transform?"Map each u back to x":"Which points count?";
  const report=header+". "+bounds(lo,hi,"x")+". "+(reciprocal?graph+". ":"")+
    (transform?"u = "+input+". "+note+". "+(roots.length?"u values "+show(roots)+". ":""):"")+
    count+(x.length?(list.includes("≈")?" · x values ":" · x = ")+list:"")+".";
  const reason=circle?rad?"\\sin(\\pi-x)=\\sin x":"\\sin(180^\\circ-x)=\\sin x":cos?"\\cos(-x)=\\cos x":tan?rad?"\\tan(x+\\pi)=\\tan x":"\\tan(x+180^\\circ)=\\tan x":
    transform?"u=kx+h,\\quad x=\\frac{u-h}{k}":
    ["\\operatorname{cosec}x=\\frac1{\\sin x}","\\sec x=\\frac1{\\cos x}","\\cot x=\\frac{\\cos x}{\\sin x}"][ratio];
  const explain=circle?"Two points at one height have opposite horizontal coordinates. At the top or bottom they coincide.":
    cos?"Reflect one angle in zero and add or subtract whole turns. A hollow point marks a rejected end.":
    tan?"Move by half a turn each time. At each vertical dashed line, tangent has no value.":
    transform?"Solve on the u axis. Subtract the shift before dividing by the multiplier.":
    impossible?"The numerator is 1. Choose another target to plot a cut.":
    zero?"Set cosine to zero and check that sine is non-zero. Taking a reciprocal here would miss both roots.":
    "Take reciprocals first. The plot shows the equivalent equation. Check that the original denominator is non-zero.";
  return {circle,cos,tan,reciprocal,transform,rad,impossible,fn,level,lower,upper,left,right,closed,roots,x,header,note,prompt,count,report,reason,explain,graph};
}
const field=(title:string,lo:number,hi:number):Limit=>[title,lo,hi,1];
const cut=field("Height card",0,9),span=field("Domain card",0,4),unit=field("Radian display",0,1),view=field("View",0,2);
const right=field("Include right end",0,1);
export const amIntervalTrigLabs:Record<AmIntervalTrigModel,Activity>={
  amSinePartner:{
    title:"One height, two angles",fields:[cut,unit,view],
    guide:["Drag the horizontal line through the circle or use the height control. Start on the positive horizontal axis and turn anticlockwise.",
      "Read the angles in one turn, excluding the final endpoint. Compare a negative height with a positive one.",
      "Try the highest and lowest points. Switch units to compare exact values with calculator readings."],
    result:v=>intervalTrial("amSinePartner",v).report
  },
  amCosineWindow:{
    title:"Move the interval",fields:[cut,span,field("Open ends card",0,3),unit,view],
    guide:["Drag the cut across a cosine graph. Change the domain and track which contacts stay inside.",
      "Use the two endpoint buttons independently. A filled dot counts. A hollow dot at the cut does not.",
      "Compare the tallest peaks on a full turn with both ends included, then with one end excluded."],
    result:v=>intervalTrial("amCosineWindow",v).report
  },
  amTangentTurns:{
    title:"Repeat by half a turn",fields:[field("Slope card",0,8),span,right,unit,view],
    guide:["Move the cut on a tangent graph. A dashed vertical line marks a break in the curve.",
      "Follow the intercepts into a negative interval or a second turn. Try a cut through zero.",
      "Switch units to measure the spacing. Values with ≈ are rounded to two decimal places in degrees or three significant figures in radians."],
    result:v=>intervalTrial("amTangentTurns",v).report
  },
  amInverseCut:{
    title:"Turn the equation over",fields:[field("Reciprocal function",0,2),field("Target card",0,7),unit,view],
    guide:["Work on a closed full turn. The upper equation sets the target. The graph uses the equivalent basic ratio.",
      "Change the target to a fraction with magnitude less than one. Test which ratios allow this.",
      "Set the original target to zero. Compare cotangent with secant and cosecant."],
    result:v=>intervalTrial("amInverseCut",v).report
  },
  amAngleWindow:{
    title:"Stretch and shift the input",fields:[field("Sine or cosine",0,1),cut,field("Multiplier",2,3),field("Shift in twelfths of a turn",-1,1),right,unit,view],
    guide:["Let x run from zero to a half-turn. Change the multiplier and shift and watch the new bounds for u.",
      "Drag the horizontal line. Count solutions on the u axis before undoing the change of variable.",
      "Check the x values and compare with the original interval. Try excluding the last endpoint."],
    result:v=>intervalTrial("amAngleWindow",v).report
  }
};
export const isAmIntervalTrigModel=(key:string):key is AmIntervalTrigModel=>Object.hasOwn(amIntervalTrigLabs,key);
