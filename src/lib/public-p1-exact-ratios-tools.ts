import type {Activity} from "./public-activities";
import {toDegrees,toRadians} from "./public-am-radians-tools";
import {exactMarks,exactUnitValues,positiveTurn} from "./public-am-unit-circle-tools";
import {exactPi} from "./public-p1-radians-tools";
import {ratio} from "./public-p1-straights-tools";

export type P1ExactRatiosModel="p1TriangleProof"|"p1ExactDirection"|"p1PointRatios"|"p1PrincipalValue"|"p1FoldTurns";
const names=["sin","cos","tan"],keys=["sin⁻¹","cos⁻¹","tan⁻¹"];
const inverse=[Math.asin,Math.acos,Math.atan];
const ranges=["[−90°, 90°]","[0°, 180°]","(−90°, 90°)"];
const radRanges=["[−π/2, π/2]","[0, π]","(−π/2, π/2)"];
const levels=[0,.5,Math.sqrt(3)/3,Math.SQRT1_2,Math.sqrt(3)/2,1,Math.sqrt(3)];
const labels=["0","1/2","√3/3","√2/2","√3/2","1","√3"];
const angleName=(deg:number,rad:boolean)=>rad?exactPi(deg,180).text+" rad":deg+"°";
const rootLabel=(n:number)=>Number.isInteger(Math.sqrt(n))?String(Math.sqrt(n)):"√"+n;
const frac=(t:number,n:number)=>!t?"0":Number.isInteger(Math.sqrt(n))?ratio(t,Math.sqrt(n)):t+"/√"+n;
const multiple=(n:number,b:number)=>n===1?"√"+b:n+"√"+b;

export function exactTrial(model:P1ExactRatiosModel,[step,i,j,view]:number[]){
  const proof=model==="p1TriangleProof",direction=model==="p1ExactDirection",point=model==="p1PointRatios";
  const principal=model==="p1PrincipalValue",fold=model==="p1FoldTurns";
  const degrees=proof?[30,45,60][i]:direction?exactMarks[step]+360*i:fold?step*(j?45:30):0;
  const norm=positiveTurn(degrees),theta=toRadians(degrees),ref=Math.min(norm,Math.abs(180-norm),360-norm);
  const x=point?step:norm%180===90?0:Math.cos(theta);
  const y=point?i:norm%180===0?0:Math.sin(theta);
  const n=x*x+y*y;
  const ratios=exactUnitValues(degrees).slice(0,3);
  const square=proof&&i===1,legs=[String(step),square?String(step):multiple(step,3)],hyp=square?multiple(step,2):String(2*step);
  const input=principal?Math.sign(step)*levels[Math.abs(step)]:fold?(i===0?y:i===1?x:x?y/x:null):null;
  const valid=point?!!n:principal||fold?input!==null&&(i===2||Math.abs(input)<=1):true;
  const result=(principal||fold)&&valid&&input!==null?inverse[i](input):null;
  const rad=principal&&j===1;
  let title="",caption="",tex="",hint="",report="";
  if(proof){
    title=j?square?"Start from a square":"Bisect an equilateral triangle":"Compare the side ratios";
    caption=degrees+"° · "+angleName(degrees,true)+" · base "+step;
    hint="Read the marked angle first. Its opposite and adjacent sides swap when you change the acute corner. Try changing the scale.";
    const opposite=i===2?legs[1]:legs[0],adjacent=i===2?legs[0]:legs[1];
    tex="\\sin "+degrees+"^\\circ=\\frac{"+opposite.replace(/√(\d)/,"\\sqrt{$1}")+"}{"+hyp.replace(/√(\d)/,"\\sqrt{$1}")+"}";
    report="Opposite "+opposite+". Adjacent "+adjacent+". Hypotenuse "+hyp+". Sine "+ratios[0]+". Cosine "+ratios[1]+". Tangent "+ratios[2]+".";
  }else if(direction){
    title="Project a rotating radius";
    caption=degrees+"° = "+angleName(degrees,true);
    const where=norm%90?"Quadrant "+["I","II","III","IV"][Math.floor(norm/90)]:["Positive x-axis","Positive y-axis","Negative x-axis","Negative y-axis"][norm/90];
    hint="Read cosine horizontally and sine vertically. Compare signs before and after a full turn. The tangent needs a non-zero horizontal coordinate.";
    tex="P=(\\cos\\theta,\\sin\\theta)";
    report=where+". Angle to the x-axis "+ref+"°. Cosine "+ratios[1]+". Sine "+ratios[0]+". Tangent "+ratios[2]+".";
  }else if(point){
    title=j?"Project onto the unit circle":"A point determines a direction";
    caption="P = ("+x+", "+y+")";
    hint="Divide the two coordinates by the positive distance OP to reach the unit circle. The slope can be found without normalising.";
    tex=n?"OP=\\sqrt{("+x+")^2+("+y+")^2}":"OP=0";
    report=n?"OP = "+rootLabel(n)+". Sine "+frac(y,n)+". Cosine "+frac(x,n)+". Tangent "+(x?ratio(y,x):"not defined")+".":
      "No direction. A ray needs a point distinct from O.";
  }else{
    const source=principal?(step<0?"−":"")+labels[Math.abs(step)]:ratios[i];
    title=principal?"Read a principal angle":"Which angle comes back?";
    caption=principal?keys[i]+"("+source+")":keys[i]+"("+names[i]+" "+degrees+"°)";
    hint="The highlighted semicircle gives the allowed outputs. "+(i===2?"The vertical endpoints are excluded.":
      "Use the "+(i?"horizontal":"vertical")+" coordinate to locate the matching point on it.");
    const range=(rad?radRanges:ranges)[i];
    tex=principal?"\\theta=\\"+names[i]+"^{-1}t":"\\theta=\\"+names[i]+"^{-1}(\\"+names[i]+" "+degrees+"^\\circ)";
    let answer="";
    if(result===null)answer=fold?"Tangent is not defined here.":"No real angle for this input.";
    else{
      const d=toDegrees(result),nearest=Math.round(d);
      const display=Math.abs(d-nearest)<1e-8?"= "+angleName(nearest,rad):"≈ "+(rad?result.toFixed(4)+" rad":d.toFixed(3)+"°");
      answer="Principal angle "+display+".";
    }
    report=(fold?"Inner value "+source+". ":"")+answer+" Range "+range+".";
  }
  return {step,i,j,view,proof,direction,point,principal,fold,degrees,norm,theta,ref,x,y,n,ratios,square,legs,hyp,
    input,valid,result,title,caption,hint,tex,report};
}

function lab(model:P1ExactRatiosModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>exactTrial(model,v).report};
}
export const p1ExactRatiosLabs:Record<P1ExactRatiosModel,Activity>={
  p1TriangleProof:lab("p1TriangleProof","Derive the exact ratios",[["Base",1,6,1],["Angle choice",0,2,1],["Whole shape",0,1,1]],[
    "Complete the square or equilateral triangle.","Find its missing length by Pythagoras.","Scale all sides. Which ratios stay fixed?"
  ]),
  p1ExactDirection:lab("p1ExactDirection","Read signed projections",[["Marked direction",0,15,1],["Full turns",-2,2,1],["Guides",0,1,1]],[
    "Choose a marked direction on the circle.","Use the projections to predict both signs.","Change the number of full turns without moving the endpoint."
  ]),
  p1PointRatios:lab("p1PointRatios","Convert a point into ratios",[["x coordinate",-12,12,1],["y coordinate",-8,8,1],["Unit circle",0,1,1]],[
    "Set the coordinates and find the distance to O.","Reduce the length of the radius vector to one.","Compare the vertical line with the origin."
  ]),
  p1PrincipalValue:lab("p1PrincipalValue","Choose the principal branch",[["Input card",-6,6,1],["Inverse choice",0,2,1],["Radians",0,1,1]],[
    "Move through the labelled input values.","Change the inverse function for the same input.","Identify invalid inputs and the endpoints of each output range."
  ]),
  p1FoldTurns:lab("p1FoldTurns","Follow a ratio back to an angle",[["Angle steps",-12,12,1],["Function",0,2,1],["Steps of 45°",0,1,1]],[
    "Choose an angle outside the highlighted branch.","Compare the original ray and the principal ray.","Switch to tangent and test a vertical ray."
  ])
};
export const isP1ExactRatiosModel=(key:string):key is P1ExactRatiosModel=>Object.hasOwn(p1ExactRatiosLabs,key);
