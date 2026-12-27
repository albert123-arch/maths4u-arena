import type {Activity} from "./public-activities";
import {waveAngle,waveNumber,waveRates,waveTrace,tangentCuts,type WavePoint} from "./public-am-amplitude-period-tools";
import {period,trigNames,trigValue} from "./public-trig-graphs-tools";
import {toRadians} from "./public-am-radians-tools";

export type P1TrigGraphsModel="p1CircleTrace"|"p1GraphHeight"|"p1GraphRate"|"p1GraphPhaseShift"|"p1TangentGap"|"p1DailyCycle";
const coeff=(a:number)=>a===1?"":a===-1?"−":waveNumber(a);
const sign=(n:number)=>n===0?"":(n<0?" − ":" + ")+Math.abs(n);
export function shiftedCurve(fn:number,a:number,b:number,c:number,d:number,lo:number,hi:number,limit:number){
  const move=-c/b;
  const lines:WavePoint[][]=waveTrace(fn,a,b,d,lo-move,hi-move,limit)
    .map(line=>line.map(([x,y]):WavePoint=>[x+move,y]));
  const poles=fn===2?tangentCuts(b,lo-move,hi-move).map(x=>x+move):[];
  return {lines,poles};
}
export function graphTrial(model:P1TrigGraphsModel,[step,i,j,view]:number[]){
  const trace=model==="p1CircleTrace",height=model==="p1GraphHeight",rate=model==="p1GraphRate";
  const phase=model==="p1GraphPhaseShift",gap=model==="p1TangentGap",daily=model==="p1DailyCycle";
  const fn=trace||rate?i:gap?2:daily?1:j;
  const rad=!!(trace||rate)&&j===1;
  const a=height?step:daily?-i:1,b=rate?waveRates[step-1]:phase||gap?i:daily?j:1;
  const c=phase?step*15:gap?[0,45,-45][j]:0,d=height?i:daily?7:0;
  const lo=gap||phase?-180:0,hi=gap||phase?180:360;
  const limit=fn===2?4:height?7:daily?12:1.4;
  const {lines,poles}=shiftedCurve(fn,a,b,c,d,lo,hi,limit);
  const T=period(fn,b),shift=-c/b||0,magnitude=Math.abs(a),min=d-magnitude,max=d+magnitude;
  const probe=trace||daily||gap?15*step:phase?shift:0;
  const inside=b*probe+c,y=trigValue(fn,inside),value=y===null?null:a*y+d;
  const cycle=waveAngle(T,rad),start=waveAngle(probe,rad);
  const name=trigNames[fn],input=b===.5?"x/2":coeff(b)+"x";
  const argument=input+sign(c)+(c?"°":"");
  const formula=a?"y = "+coeff(a)+name+"("+argument+")"+sign(d):"y = "+d;
  let title="",caption="",tex="",hint="",report="";
  if(trace){
    title=fn?"Follow the horizontal coordinate":"Follow the vertical coordinate";
    caption="Angle "+start+" · "+name+" = "+waveNumber(value!);
    hint=fn?"Read the signed horizontal projection. Transfer that number to the height of the graph.":"Track the height of the moving point. It becomes the vertical coordinate of the graph.";
    tex="P=(\\cos x,\\sin x)";
    report="Angle "+start+". Cosine ≈ "+waveNumber(Math.cos(toRadians(probe)))+". Sine ≈ "+waveNumber(Math.sin(toRadians(probe)))+".";
  }else if(height){
    title="Move the midline and the peaks";caption=formula;
    hint="Predict both extreme heights from the vertical shift and the size of the multiplier. Compare opposite signs of the multiplier.";
    tex="y_{\\min}=d-|a|,\\quad y_{\\max}=d+|a|";
    report="Midline "+d+". Amplitude "+magnitude+". Range ["+min+", "+max+"]. "+(a?"Period 360°.":"Constant graph. No least positive period.");
  }else if(rate){
    title="Compare the length of a cycle";caption=formula;
    hint="Watch the inside angle. One cycle takes a change of 180° for tangent and 360° for sine or cosine. The highlighted span shows one period when it fits.";
    tex="T=\\frac{"+(rad?fn===2?"\\pi":"2\\pi":fn===2?"180^\\circ":"360^\\circ")+"}{|b|}";
    report="Period "+cycle+". Cycles in one full turn of x = "+waveNumber(360/T)+".";
  }else if(phase){
    title="Follow the zero input";caption=formula;
    hint="The marked point has inside angle zero. Compare it with the corresponding point on the dashed curve. Divide the added angle by the input multiplier.";
    tex="bx+c=0\\quad\\Rightarrow\\quad x=-c/b";
    report="Shift "+(shift?Math.abs(shift)+"° "+(shift<0?"left.":"right."):"0°.")+" Period "+cycle+". Marked x = "+waveNumber(shift)+"°.";
  }else if(gap){
    title="Keep tangent branches separate";caption=formula;
    hint="At a vertical asymptote the cosine of the inside angle is zero. The two sides belong to different branches.";
    tex="\\tan u=\\frac{\\sin u}{\\cos u}";
    report="Period "+cycle+". At x = "+start+", "+(value===null?"tangent is not defined.":("y ≈ "+waveNumber(value)+"."))+
      " Asymptotes in view at "+poles.map(p=>waveAngle(p,false)).join(", ")+".";
  }else{
    title="A repeating water level";caption="Time "+step+" h · depth ≈ "+waveNumber(value!)+" m";
    hint="The tank starts at its lowest level. Read the midline and compare two consecutive peaks. Adjust the number of complete cycles per day.";
    tex="h=7-"+(i===1?"":i)+"\\cos\\left(\\frac{"+(j===1?"":j)+"\\pi t}{12}\\right)";
    report="Depth from "+min+" to "+max+" m. Period "+24/j+" h. First peak at "+12/j+" h. At "+step+" h, depth ≈ "+waveNumber(value!)+" m.";
  }
  return {step,i,j,view,trace,height,rate,phase,gap,daily,fn,rad,a,b,c,d,lo,hi,limit,lines,poles,T,shift,magnitude,min,max,
    probe,inside,value,formula,title,caption,tex,hint,report};
}

function lab(model:P1TrigGraphsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>graphTrial(model,v).report};
}
export const p1TrigGraphsLabs:Record<P1TrigGraphsModel,Activity>={
  p1CircleTrace:lab("p1CircleTrace","Turn a circle into a graph",[["Steps of 15°",0,24,1],["Cosine",0,1,1],["Radians",0,1,1]],[
    "Sweep the radius once round the circle.","Pause at each quarter turn and read the selected coordinate.","Switch to radians and trace the other coordinate."
  ]),
  p1GraphHeight:lab("p1GraphHeight","Separate height from vertical shift",[["Multiplier",-4,4,1],["Midline",-3,3,1],["Cosine",0,1,1]],[
    "Set the midline and predict the maximum.","Reverse the sign of the multiplier.","Try a zero multiplier. What happens to the period?"
  ]),
  p1GraphRate:lab("p1GraphRate","Measure a period",[["Rate choice",1,6,1],["Function",0,2,1],["Radians",0,1,1]],[
    "Change the input multiplier, keeping the same horizontal scale.","Compare sine and tangent at the same rate.","Read the period in both angle units."
  ]),
  p1GraphPhaseShift:lab("p1GraphPhaseShift","Move a wave sideways",[["Added steps of 15°",-6,6,1],["Input multiplier",1,3,1],["Cosine",0,1,1]],[
    "Start with the unshifted dashed graph.","Find where the new inside angle is zero.","Change the multiplier and compare the horizontal moves."
  ]),
  p1TangentGap:lab("p1TangentGap","Probe tangent near a gap",[["Steps of 15°",-12,12,1],["Input multiplier",1,3,1],["Offset choice",0,2,1]],[
    "Move the probe onto a dashed line.","Compare heights on opposite sides of a gap.","Add an offset and locate all the new gaps."
  ]),
  p1DailyCycle:lab("p1DailyCycle","Match a repeating depth graph",[["Time in hours",0,24,1],["Amplitude",1,5,1],["Cycles per day",1,4,1]],[
    "Read the minimum and maximum depths.","Match the time between consecutive peaks.","Predict the depth after a quarter cycle and check it."
  ])
};
export const isP1TrigGraphsModel=(key:string):key is P1TrigGraphsModel=>Object.hasOwn(p1TrigGraphsLabs,key);
