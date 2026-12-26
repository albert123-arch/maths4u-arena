import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {arcPath} from "./public-circles-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type AmRadiansModel="amRadianArc"|"amTurnUnits"|"amAnglePairs"|"amRadianScale"|"amAnglePartition";
const field=(name:string,min:number,max:number,step=1):Limit=>[name,min,max,step];
const view=field("View",0,2),direction=field("Start in radians",0,1);
export const toRadians=(deg:number)=>deg*Math.PI/180;
export const toDegrees=(rad:number)=>rad*180/Math.PI;

// A single SVG arc with coincident endpoints does not draw a full turn.
export function turnArc(degrees:number,radius:number){
  if(degrees===360)return "M"+radius+" 0a"+radius+" "+radius+" 0 1 0 "+(-2*radius)+" 0a"+radius+" "+radius+" 0 1 0 "+(2*radius)+" 0";
  return arcPath(degrees,radius);
}

export function piMultiple(n:number,d=180){
  const coefficient=ratioLabel(n,d);
  const [p,q]=coefficient.split("/");
  const prefix=p==="1"?"":p;
  return {coefficient,label:n===0?"0":prefix+"π"+(q?"/"+q:""),
    tex:n===0?"0":q?"\\frac{"+prefix+"\\pi}{"+q+"}":prefix+"\\pi"};
}

// Each round gives a target turn and four cards in a different order.
export const turnCards=[
  [135,45,120,135,225],[72,72,90,144,36],[315,225,270,45,315],[35,70,35,30,55],
  [120,60,240,120,150],[210,30,210,150,330],[90,90,45,180,270],[300,330,60,150,300],
  [195,195,105,165,15],[270,180,270,90,360],[240,120,300,240,60],[30,60,15,150,30]
];

export function radianExperiment(model:AmRadiansModel,values:number[]){
  const arc=model==="amRadianArc",turn=model==="amTurnUnits",match=model==="amAnglePairs";
  const estimate=model==="amRadianScale",split=model==="amAnglePartition";
  const [u,v,w]=values,mode=values.at(-1)!;
  const [target,...cards]=match?turnCards[u-1]:turnCards[0];
  const reverse=match?w===1:turn&&v===1;
  const deg=arc?toDegrees(v/u):match?target:estimate?toDegrees(u/10):u;
  const rad=arc?v/u:estimate?u/10:toRadians(deg);
  const exact=piMultiple(match?target:u);
  const input=reverse?exact.label+" rad":deg+"°";
  const cardIndex=cards.indexOf(target)+1;
  const trial=match&&v>0?cards[v-1]:estimate?v:null;
  const correct=match?trial===target:estimate&&trial===Math.round(deg);
  const remaining=360-u,each=split?remaining/v:0;
  const share=split?piMultiple(remaining,180*v):exact;
  const answer=arc?ratioLabel(v,u):estimate?String(Math.round(deg)):split?share.label:reverse?String(deg):exact.label;
  const reason:string[]=[];
  let report="";
  if(arc){
    reason.push("\\theta=\\frac{\\text{arc length}}{\\text{radius}}=\\frac{"+v+"}{"+u+"}");
    report="Angle = "+answer+" rad. The arc spans "+Math.floor(rad)+(Math.floor(rad)===1?" whole radius length":" whole radius lengths")+(v%u?" and "+v%u+" cm more.":".");
  }else if(estimate){
    reason.push(rad+"\\times\\frac{180}{\\pi}\\approx "+deg.toFixed(3)+"^\\circ");
    report=rad+" rad ≈ "+deg.toFixed(5)+"°. Nearest degree = "+answer+"°. "+(correct?"Your trial matches.":v<deg?"Raise the trial angle.":"Lower the trial angle.");
  }else if(split){
    reason.push("\\text{Remaining angle}="+remaining+"^\\circ","\\theta=\\frac{"+remaining+"}{"+v+"}\\times\\frac{\\pi}{180}");
    report="Each equal part = "+ratioLabel(remaining,v)+"° = "+share.label+" rad.";
  }else{
    reason.push(reverse?exact.tex+"\\times\\frac{180^\\circ}{\\pi}":deg+"\\times\\frac{\\pi}{180}");
    if(mode===2)reason.push(deg+"^\\circ="+exact.tex+"\\text{ rad}");
    report=(match?"Card "+cardIndex+" matches. ":"")+deg+"° = "+exact.label+" rad.";
  }
  return {arc,turn,match,estimate,split,u,v,w,mode,cards,reverse,deg,rad,exact,input,cardIndex,trial,correct,
    remaining,each,share,answer,reason,report};
}

export const amRadiansLabs:Record<AmRadiansModel,Activity>={
  amRadianArc:{
    title:"Wrap a radius around the rim",fields:[field("Radius in cm",3,8),field("Arc in cm",1,18),view],
    guide:["The curved part is straightened below the circle. Use the tick marks to compare it with a radius.",
      "Make the arc exactly one radius long. Change the radius and match again, then try an arc with a spare piece.",
      "What happens to the angle when both lengths are doubled?"],
    result:v=>radianExperiment("amRadianArc",v).report
  },
  amTurnUnits:{
    title:"One turn in two units",fields:[field("Degrees",0,360,5),direction,view],
    guide:["Move the end of the arc anticlockwise from the right. The dial snaps to multiples of five degrees.",
      "Compare a quarter turn, a half turn and a complete turn. Use the buttons to reach either end of the scale.",
      "Switch the starting unit. Which conversion factor makes a half turn equal to 180 degrees?"],
    result:v=>radianExperiment("amTurnUnits",v).report
  },
  amAnglePairs:{
    title:"Match the angle cards",fields:[field("Round",1,turnCards.length),field("Card or zero to clear",0,4),direction,view],
    guide:["Predict the matching angle in the other unit. Choose a card to compare its arc with the given turn.",
      "Work with a partner. One person makes the conversion and the other checks the fraction of a turn. Swap units and try a new round.",
      "If the two end rays look close, how can you verify the match exactly?"],
    result:v=>radianExperiment("amAnglePairs",v).report
  },
  amRadianScale:{
    title:"Estimate a radian angle",fields:[field("Tenths of a radian",1,62),field("Trial degrees",0,360),view],
    guide:["The outer arc gives the radian angle. Move the inner arc to a whole-degree estimate by touch or with the buttons.",
      "Use a quarter, half or full turn as a reference. Check the nearest whole degree using the full value of pi.",
      "Why can rounding the conversion factor too early change the answer?"],
    result:v=>radianExperiment("amRadianScale",v).report
  },
  amAnglePartition:{
    title:"Share the rest of a turn",fields:[field("Known degrees",15,300,15),field("Equal parts",1,8),view],
    guide:["Set the known sector. The remaining angle is split into the stated number of equal sectors.",
      "Change how many sectors share the remaining turn. Predict the angle of one part before checking.",
      "How can you recover a missing angle or the number of equal parts from a full turn?"],
    result:v=>radianExperiment("amAnglePartition",v).report
  }
};
export const isAmRadiansModel=(key:string):key is AmRadiansModel=>Object.hasOwn(amRadiansLabs,key);
