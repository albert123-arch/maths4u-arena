import type {Activity} from "./public-activities";
import {ratio} from "./public-p1-straights-tools";
import {toDegrees,toRadians} from "./public-am-radians-tools";

export type P1RadiansModel="p1RadianRatio"|"p1TurnSlices"|"p1DegreeScale"|"p1AngleUnits"|"p1SameRay";
const units=[5,10,15,18],divisors=[1,2,4,10];
export function exactPi(n:number,d:number){
  const value=ratio(n,d),[a,b]=ratio(Math.abs(n),d).split("/");
  const sign=n<0?"-":"",term=a==="1"?"":a;
  const text=n?sign+term+"π"+(b?"/"+b:""):"0";
  const tex=n?sign+(b?"\\frac{"+term+"\\pi}{"+b+"}":term+"\\pi"):"0";
  return {value,text,tex};
}
const wrap=(v:number,d:number)=>(v%d+d)%d;
export function radianTrial(model:P1RadiansModel,[step,i,j,view]:number[]){
  const bend=model==="p1RadianRatio",slices=model==="p1TurnSlices",dial=model==="p1DegreeScale";
  const compare=model==="p1AngleUnits",same=model==="p1SameRay";
  const scale=dial?units[i-1]:1;
  const numerator=slices?(j?-2:2)*step:step*scale,denominator=dial?180:i;
  const pi=exactPi(numerator,denominator);
  const reduced=wrap(numerator,2*denominator);
  const representative=same&&j&&reduced>denominator?reduced-2*denominator:reduced;
  const principal=exactPi(representative,denominator);
  const value=compare?step/divisors[i-1]:step/i;
  const theta=bend?value:compare?j?toRadians(value):value:Math.PI*numerator/denominator;
  const degrees=bend||compare?toDegrees(theta):180*numerator/denominator;
  const laps=bend||compare?Math.floor(Math.abs(theta)/(2*Math.PI)):Math.floor(Math.abs(numerator)/(2*denominator));
  const remainder=bend||compare?theta-laps*2*Math.PI:Math.sign(numerator)*(Math.abs(numerator)%(2*denominator))*Math.PI/denominator;
  const base=180*numerator,turns=ratio(numerator,2*denominator),degreeText=ratio(base,denominator);
  let title="",caption="",hint="",tex="",report="";
  if(bend){
    title="Straighten the arc";caption="Arc "+(step*j)+" cm · radius "+(i*j)+" cm";
    hint="Lay a radius along the arc. Each complete radius length marks one radian. Scale both measurements together.";
    tex="\\theta=\\frac{"+step*j+"}{"+i*j+"}="+ratio(step,i);
    report="Angle "+ratio(step,i)+" rad. "+Math.floor(step/i)+" complete radius "+(Math.floor(step/i)===1?"length":"lengths")+" and "+(step%i*j)+" cm left.";
  }else if(slices){
    title="Divide one turn into "+i;caption=step+(step===1?" step ":" steps ")+(j?"clockwise":"anticlockwise");
    hint="Each step is one equal part of a full turn. Count in the chosen direction, even after passing the start.";
    tex="\\theta="+pi.tex+"\\;\\text{rad}";
    report="Signed turns "+turns+". Angle "+pi.text+" rad, "+degreeText+"°.";
  }else if(dial){
    title="Read the same rotation twice";caption=(j?pi.text+" rad":degreeText+"°")+" · step "+scale+"°";
    hint="Use 180 degrees for each π radians. A change of unit must leave the final ray and the rotation unchanged.";
    tex=degreeText+"^\\circ="+pi.tex+"\\;\\text{rad}";
    report="Degrees "+degreeText+ "°. Radians "+pi.text+". Multiplier of π = "+pi.value+".";
  }else if(compare){
    title="One number, two angle units";caption="Input "+value+(j?"°":" rad");
    hint="The dashed arc uses the other unit. One radian is a little less than 60 degrees. Keep π in the calculation until the last step.";
    tex=j?value+"^\\circ="+value+"\\times\\frac{\\pi}{180}\\;\\text{rad}":
      value+"\\;\\text{rad}="+value+"\\times\\frac{180}{\\pi}^\\circ";
    report=j?value+"° is about "+theta.toFixed(5)+" rad.":value+" rad is about "+degrees.toFixed(3)+"°.";
  }else{
    title="Finish on the same ray";caption=pi.text+" rad · "+laps+" complete "+(laps===1?"turn":"turns");
    hint="Remove or add whole turns of 2π until the result is in the requested interval. Decide which endpoint is included.";
    tex=(j?"-\\pi<\\theta\\le\\pi":"0\\le\\theta<2\\pi")+",\\quad\\theta="+principal.tex;
    report="Representative "+principal.text+" rad. Full turns removed = "+((numerator-representative)/(2*denominator))+".";
  }
  return {step,i,j,view,bend,slices,dial,compare,same,theta,degrees,pi,numerator,denominator,turns,representative,principal,
    scale,value,laps,remainder,title,caption,hint,report,tex,other:compare?j?value:toRadians(value):0};
}
function lab(model:P1RadiansModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>radianTrial(model,v).report};
}
export const p1RadiansLabs:Record<P1RadiansModel,Activity>={
  p1RadianRatio:lab("p1RadianRatio","Bend a length around the circle",[["Arc units",0,10,1],["Radius units",2,8,1],["Scale",1,3,1]],[
    "Set the arc equal to the radius.","Extend the arc until it contains two whole radii and part of a third.","Scale both lengths without changing the angle."
  ]),
  p1TurnSlices:lab("p1TurnSlices","Build a rotation from equal steps",[["Steps",0,15,1],["Divisions",3,15,1],["Clockwise",0,1,1]],[
    "Divide a complete turn into equal parts.","Count the steps needed for a half turn, if possible.","Reverse the direction and compare signs."
  ]),
  p1DegreeScale:lab("p1DegreeScale","Change units without moving the ray",[["Increments",-12,24,1],["Step size",1,4,1],["Start in radians",0,1,1]],[
    "Choose a step size and make a rotation.","Predict the equivalent angle in the other unit.","Swap units, then use the same method beyond a full turn."
  ]),
  p1AngleUnits:lab("p1AngleUnits","Compare the two angle settings",[["Numerator",1,16,1],["Divisor",1,4,1],["Degrees",0,1,1]],[
    "Choose a number and predict the larger turn.","Compare the highlighted rotation with the dashed arc for the other unit.","Switch units and check the conversion before rounding."
  ]),
  p1SameRay:lab("p1SameRay","Separate full turns from final direction",[["Numerator",-18,18,1],["Denominator",2,8,1],["Signed interval",0,1,1]],[
    "Rotate beyond one full turn.","Find another angle on the same ray by adding or removing 2π.","Change the interval. Check the included endpoint for a half turn."
  ])
};
export const isP1RadiansModel=(key:string):key is P1RadiansModel=>Object.hasOwn(p1RadiansLabs,key);
