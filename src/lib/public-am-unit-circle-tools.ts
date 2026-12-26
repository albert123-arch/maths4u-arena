import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {piMultiple,toDegrees,toRadians} from "./public-am-radians-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type AmUnitCircleModel="amDirectedRotation"|"amSpecialTriangle"|"amQuadrantSigns"|"amExactAngle"|"amSixRatios";
export const exactMarks=[0,30,45,60,90,120,135,150,180,210,225,240,270,300,315,330];
export const ratioNames=["sin","cos","tan","cosec","sec","cot"];
export const ratioSides=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[1,0,1]];
const field=(s:string,lo:number,hi:number,step=1):Limit=>[s,lo,hi,step];
const view=field("View",0,2),radians=field("Radian display",0,1);
export const positiveTurn=(n:number)=>((n%360)+360)%360;
export const radianLabel=(deg:number)=>(deg<0?"−":"")+piMultiple(Math.abs(deg)).label;
export function angleFromDrag(x:number,y:number){
  return positiveTurn(Math.round(toDegrees(Math.atan2(y,x))/5)*5);
}
export function nearestMark(deg:number){
  const distances=exactMarks.map(a=>Math.abs(positiveTurn(deg-a+180)-180));
  return distances.indexOf(Math.min(...distances));
}
export function nearbyTurn(deg:number,current:number){
  const candidates=[-2,-1,0,1,2].map(n=>deg+360*n).filter(n=>Math.abs(n)<=720);
  return candidates.reduce((best,x)=>Math.abs(x-current)<Math.abs(best-current)?x:best);
}
export function unitSigns(x:number,y:number){
  const sign=(a:number,b:number)=>b===0?"not defined":a===0?"0":a*b>0?"+":"−";
  return [sign(y,1),sign(x,1),sign(y,x),sign(1,y),sign(1,x),sign(x,y)];
}
const exactMagnitudes:Record<number,string[]>={
  0:["0","1","0","not defined","1","not defined"],
  30:["1/2","√3/2","√3/3","2","2√3/3","√3"],
  45:["√2/2","√2/2","1","√2","√2","1"],
  60:["√3/2","1/2","√3","2√3/3","2","√3/3"],
  90:["1","0","not defined","1","not defined","0"]
};
export function exactUnitValues(deg:number){
  const a=positiveTurn(deg),ref=Math.min(a,Math.abs(180-a),360-a);
  if(!exactMarks.includes(a))throw new RangeError("Choose one of the marked directions");
  const signs=unitSigns(a===90||a===270?0:a>90&&a<270?-1:1,a%180===0?0:a<180?1:-1);
  return exactMagnitudes[ref].map((value,i)=>(signs[i]==="−"?"−":"")+value);
}
function rayValues(x:number,y:number,r:number){
  const q=(u:number,v:number)=>v?ratioLabel(u,v):"not defined";
  return [q(y,r),q(x,r),q(y,x),q(r,y),q(r,x),q(x,y)];
}

export function unitTrial(model:AmUnitCircleModel,values:number[]){
  const rotation=model==="amDirectedRotation",triangle=model==="amSpecialTriangle",signs=model==="amQuadrantSigns";
  const marked=model==="amExactAngle",ray=model==="amSixRatios";
  const [i,j,h]=values,mode=values.at(-1)!;
  const rad=marked?h===1:rotation&&j===1;
  const [leg,other,r]=ray?ratioSides[i-1]:[0,0,1];
  const X=(ray&&h===1?other:leg)*(j===2||j===3?-1:1);
  const Y=(ray&&h===1?leg:other)*(j>=3?-1:1);
  const degrees=ray?positiveTurn(toDegrees(Math.atan2(Y,X))):marked?exactMarks[i]+360*j:triangle?[30,45,60][i-1]:i;
  const a=positiveTurn(degrees),ref=Math.min(a,Math.abs(180-a),360-a);
  const x=ray?X/r:a===90||a===270?0:Math.cos(toRadians(a));
  const y=ray?Y/r:a%180===0?0:Math.sin(toRadians(a));
  const where=!y?x>0?"Positive x-axis":"Negative x-axis":!x?y>0?"Positive y-axis":"Negative y-axis":
    "Quadrant "+(x>0?y>0?"I":"IV":y>0?"II":"III");
  const entries=ray?rayValues(X,Y,r):signs||rotation?unitSigns(x,y):exactUnitValues(degrees);
  const angle=rad?radianLabel(degrees)+" rad":degrees+"°";
  const header=ray?"P ("+X+", "+Y+") · OP = "+r:triangle?"Build "+angle:angle+" from the positive x-axis";
  const note=rotation?"Drag to turn · steps of 5°":triangle?i===2?"Half a square":"Half an equilateral triangle":
    signs?"Read both coordinate signs":marked?"Select a marked direction":"Divide each coordinate by OP";
  const prompt=rotation?"Which direction is reached?":triangle?"Which leg is opposite?":
    signs?"Which functions are positive?":marked?"Read cosine, then sine":"Which ratios are defined?";
  const summary=rotation?"Direction "+a+"° · "+where:signs?where:
    "cos = "+entries[1]+" · sin = "+entries[0];
  const report=rotation?"Direction "+a+"°. "+where+". Rotation "+radianLabel(degrees)+" rad.":
    entries.map((v,n)=>ratioNames[n]+" "+v).join(", ")+". "+where+".";
  const reason:string[]=[];
  if(rotation){
    reason.push("\\theta="+a+"^\\circ+("+((degrees-a)/360)+")360^\\circ");
    reason.push("\\theta="+(degrees<0?"-":"")+piMultiple(Math.abs(degrees)).tex+"\\text{ rad}");
  }else if(triangle){
    reason.push(i===2?"h^2=1^2+1^2=2":"h^2=2^2-1^2=3");
    reason.push("\\sin\\theta=\\frac{\\text{opposite}}{\\text{hypotenuse}}");
  }else if(ray){
    reason.push("OP^2=("+X+")^2+("+Y+")^2="+r*r);
    reason.push("\\cos\\theta=\\frac{x}{OP},\\quad\\sin\\theta=\\frac{y}{OP}");
  }else{
    if(x&&y)reason.push("\\text{Reference angle }="+ref+"^\\circ");
    reason.push("P=(\\cos\\theta,\\sin\\theta)");
  }
  return {rotation,triangle,signs,marked,ray,mode,rad,i,j,h,degrees,a,ref,x,y,X,Y,r,where,entries,
    header,note,prompt,summary,report,reason};
}

export const amUnitCircleLabs:Record<AmUnitCircleModel,Activity>={
  amDirectedRotation:{
    title:"Turn either way",fields:[field("Degrees",-720,720,5),radians,view],
    guide:["Drag the point round the circle. Arrows show the direction of travel. A complete inner loop is one full turn.",
      "Switch to radians or add a complete turn. Compare the terminal point with the starting point.",
      "How can a positive and a negative rotation give exactly the same coordinates?"],
    result:v=>unitTrial("amDirectedRotation",v).report
  },
  amSpecialTriangle:{
    title:"Build the special triangles",fields:[field("Angle card",1,3),field("Show whole shape",0,1),view],
    guide:["Compare the highlighted right triangle with the whole equilateral triangle or square. Side lengths are shown before scaling to radius one.",
      "The angle arc starts on the horizontal. Name the side opposite it and the side adjacent to it.",
      "Which two ratios exchange values when you change from 30° to 60°?"],
    result:v=>unitTrial("amSpecialTriangle",v).report
  },
  amQuadrantSigns:{
    title:"Reflect a point across an axis",fields:[field("Direction in degrees",0,355,5),view],
    guide:["The dashed vertical projects the point onto the horizontal axis. Use the nearer half of that axis for the reference angle.",
      "Try both reflections. Keep track of the horizontal and vertical coordinate signs separately.",
      "Test a point on an axis. Which ratios vanish and which become undefined?"],
    result:v=>unitTrial("amQuadrantSigns",v).report
  },
  amExactAngle:{
    title:"Read exact coordinates",fields:[field("Direction mark",0,15),field("Extra turns",-2,2),radians,view],
    guide:["Touch a marked direction. Its horizontal coordinate gives cosine and its vertical coordinate gives sine.",
      "Reflect the point or add a whole turn. Use an exact triangle before choosing the signs.",
      "At a quarter turn, why is cotangent defined even though tangent is undefined?"],
    result:v=>unitTrial("amExactAngle",v).report
  },
  amSixRatios:{
    title:"From a ray to six ratios",fields:[field("Side card",1,ratioSides.length),field("Sign pattern",1,4),field("Swap legs",0,1),view],
    guide:["The point on the unit circle is on the ray from O through P. It has coordinates (x/OP, y/OP).",
      "Swap the legs or change the sign pattern. Compare the ratios that are reciprocals where both exist.",
      "Use card 5 and swap the legs. What is the difference between zero and undefined?"],
    result:v=>unitTrial("amSixRatios",v).report
  }
};
export const isAmUnitCircleModel=(key:string):key is AmUnitCircleModel=>Object.hasOwn(amUnitCircleLabs,key);
