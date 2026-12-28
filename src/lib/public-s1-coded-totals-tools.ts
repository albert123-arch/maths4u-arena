import type {Activity} from "./public-activities";
import {moments,codeLabel as f} from "./public-s1-coding-tools";

export type S1CodedTotalsModel="s1OffsetSquares"|"s1SignedStretch"|"s1SecondOrigin"|"s1CrossTerm"|"s1CalibrationLines";
const samples=[[-2,0,2,4],[-5,-1,1,1],[0,0,4,4]];
export function codedTotalsTrial(model:S1CodedTotalsModel,[step,k,c,view]:number[]){
  const offset=model==="s1OffsetSquares",stretch=model==="s1SignedStretch",shift=model==="s1SecondOrigin",
    expand=model==="s1CrossTerm",lines=model==="s1CalibrationLines";
  const initial=samples[k-1],base=moments(initial);
  const raw=initial.map(x=>x+10),original=moments(raw);
  const origin=offset?step:shift?10+step:10;
  const u=offset||shift?raw.map(x=>x-origin):lines?initial.map(x=>x+5):initial;
  const codes=moments(u),b=stretch||lines?(c?-step:step):expand?[1,-2,3][c-1]:1;
  const a=expand?step:stretch?20:lines?18-b*codes.mean:origin;
  const x=u.map(value=>a+b*value),restored=moments(x);
  const constant=codes.n*a*a,cross=2*a*b*codes.sum,last=b*b*codes.squares;
  const span=(arr:number[])=>Math.max(...arr)-Math.min(...arr);
  const D=codes.sum,E=codes.squares,h=origin-10;
  const totalAt=(z:number)=>base.squares-2*z*base.sum+base.n*z**2;
  const slope=(v:number,sign:number)=>18+sign*step*(v-codes.mean);
  const title=offset?"Where is zero?":stretch?"Stretch and reverse":shift?"Two origins for one sample":
    expand?"Rebuild the square-sum":"Two possible calibrations";
  const caption=offset?"Origin · "+origin:stretch?"Scale magnitude · "+step:shift?"Shift · "+f(h):
    expand?"Constant added · "+a:"Slope magnitude · "+step;
  const report=offset?"Coded sum "+f(D)+". Square-sum "+E+". Variance "+codes.variance+".":
    stretch?"Multiplier "+f(b)+". Mean "+f(restored.mean)+". SD ≈ "+f(restored.sd)+".":
    shift?"Origin "+origin+". New sum "+f(D)+". New square-sum "+E+".":
    expand?"Cross term "+f(cross)+". Sum "+f(restored.sum)+". Square-sum "+restored.squares+".":
    "Slope "+f(b)+". Intercept "+f(a)+". Output SD ≈ "+f(restored.sd)+".";
  const formula=offset?"\\frac{"+E+"}{4}-\\left(\\frac{"+D+"}{4}\\right)^2="+codes.variance:
    stretch?"\\sigma_x=|"+b+"|\\sqrt{"+codes.variance+"}":
    shift?"E_{"+origin+"}="+base.squares+"-2("+h+")("+base.sum+")+4("+h+")^2":
    expand?constant+"+("+cross+")+"+last+"="+restored.squares:
    "y=18+("+b+")(u-"+codes.mean+")";
  const hint=offset?"Moving the origin changes the mean square. Subtract the square of the coded mean to recover the same variance.":
    stretch?"Follow the smallest code. A negative multiplier sends it to the largest restored value. Distances scale by the magnitude.":
    shift?"Subtract the shift from each old code. In a squared code the middle term is minus twice the shift times the old code.":
    expand?"The middle contribution has a sign. Check its effect by adding the three terms and comparing with the squares of the restored values.":
    "Both lines pass through the mean pair. The SD ratio fixes the absolute slope. A value away from the centre can decide its sign.";
  return {step,k,c,view,offset,stretch,shift,expand,lines,initial,base,raw,original,origin,u,codes,b,a,x,restored,constant,cross,last,
    uRange:span(u),xRange:span(x),D,E,h,totalAt,slope,title,caption,report,formula,hint};
}
function lab(title:string,model:S1CodedTotalsModel,main:Activity["fields"][number],control:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[main,["Sample",1,3,1],control,["View",0,2,1]],guide,result:v=>codedTotalsTrial(model,v).report};
}
export const s1CodedTotalsLabs:Record<S1CodedTotalsModel,Activity>={
  s1OffsetSquares:lab("Move the origin","s1OffsetSquares",["Origin",4,16,1],["Squares",0,1,1],[
    "Set the origin below all readings.","Move it to the mean.","Compare the mean square with the variance."
  ]),
  s1SignedStretch:lab("Decode both directions","s1SignedStretch",["Magnitude",1,5,1],["Negative",0,1,1],[
    "Find the smallest code.","Reverse the sign and follow its image.","Double the magnitude and compare the ranges."
  ]),
  s1SecondOrigin:lab("Shift a coded total","s1SecondOrigin",["Shift",-6,6,1],["Show sum",0,1,1],[
    "Begin at the original zero.","Move to a new origin and find the least square-sum.","Switch to the signed total and compare the two graphs."
  ]),
  s1CrossTerm:lab("Watch the middle term","s1CrossTerm",["Offset",0,12,1],["Scale choice",1,3,1],[
    "Change the offset and read all three contributions.","Choose a negative scale.","Find when the cross term vanishes."
  ]),
  s1CalibrationLines:lab("Resolve the sign","s1CalibrationLines",["Magnitude",1,5,1],["Negative",0,1,1],[
    "Find where the lines cross.","Compare both possible intercepts.","Use an input above the mean to distinguish the slopes."
  ])
};
export const isS1CodedTotalsModel=(key:string):key is S1CodedTotalsModel=>Object.hasOwn(s1CodedTotalsLabs,key);
