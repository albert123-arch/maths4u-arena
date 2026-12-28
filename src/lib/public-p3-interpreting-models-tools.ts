import type {Activity} from "./public-activities";

export type P3ModelMeaningModel="p3DELimit"|"p3DEHalving"|"p3DESignedRate"|"p3DEDryPoint"|"p3DEForecast";
export const meaningText=(n:number)=>String(Number(n.toFixed(4)));

export function meaningTrial(model:P3ModelMeaningModel,values:number[]){
  const [time,i,j,view]=values,limit=model==="p3DELimit",target=model==="p3DEHalving",
    speed=model==="p3DESignedRate",dry=model==="p3DEDryPoint",window=model==="p3DEForecast";
  const period=speed?(j?2:4):j?1:2,level=limit?40:speed?60:target?(i?10:20):window?(i?80:60):0;
  const start=limit?40+(i?-30:30):speed?60+(i?40:-40):0;
  const threshold=target?(i?3:2)*period:0,observed=j?4:2;
  const end=dry?(i?6:4):window?(level-10)/10:8;
  const f=(t:number)=>limit||speed?level+(start-level)*Math.exp(-t/period):
    target?80*2**(-t/period):dry?(j?4*Math.sqrt(end-t):2*(end-t)):10+10*t;
  const inside=time<=end,y=inside?f(time):null;
  const rate=y===null||dry&&j&&time===end?null:limit||speed?(level-y)/period:target?-Math.LN2*y/period:dry?(j?-8/y:-2):10;
  const status=!inside?"Outside the model":dry?time===end?"Empty":"Draining":
    window?time===end?"At capacity":time<=observed?"Observed interval":"Extrapolation":
    target?time===threshold?"At target":time<threshold?"Above target":"Below target":
    start>level?"Approaching from above":"Approaching from below";
  const title=limit?"Follow the limiting level":target?"Find the first threshold":speed?"Read a signed flow":
    dry?"Stop at the empty tank":"Distinguish a forecast";
  const formula=limit||speed?(limit?"T":"V")+"="+level+(start>level?"+":"-")+Math.abs(start-level)+
    "\\mathrm e^{"+(period===1?"-t":"-t/"+period)+"}":target?"Q=80\\cdot2^{"+(period===1?"-t":"-t/2")+"}":
    dry?(j?"V=4\\sqrt{"+end+"-t}":"V=2("+end+"-t)"):"V=10+10t";
  const axis=limit?"Temperature (°C)":target?"Mass (g)":"Volume (L)";
  const unit=limit?"°C":target?"g":"L",clock=target?"h":"min",max=dry?12:speed?100:80;
  const note=limit?"The dashed line shows the room temperature. Compare both starting temperatures.":
    target?"The dashed line marks "+level+" g. Drag to the time when the mass first reaches it.":
    speed?"The dashed line marks the balance. The short straight guide is tangent to the volume curve.":
    dry?"The model stops at empty. A final volume can make sense even if the rate formula no longer applies.":
    "The shaded interval covers the first "+observed+" minutes of observations. The tank holds "+level+" litres.";
  const hint=limit?"A positive exponential factor never becomes zero at a finite time.":
    target?"Count halvings from 80 grams, then multiply by the duration of each halving.":
    speed?"Use the difference between 60 and the current volume. Check the sign before naming an inflow or a loss.":
    dry?"Test the volume and its derivative separately at the boundary. Once the tank is empty, stop.":
    "Compare the requested time with both the last measurement and the time at which the tank fills.";
  const detail=target?"Target time = "+threshold+" h. ":dry?"Empty at "+end+" min. ":window?"Capacity reached at "+end+" min. ":"Limit = "+level+" "+unit+". ";
  const caption="t = "+time+" "+clock+(y===null?" · model stopped":" · "+meaningText(y)+" "+unit);
  const report=detail+status+". "+(y===null?"No prediction.":rate===null?"No finite rate at this endpoint.":
    ((dry||window)&&time===end?"Rate just before the endpoint = ":"Rate = ")+meaningText(rate)+" "+unit+"/"+clock+".");
  return {time,i,j,view,limit,target,speed,dry,window,period,level,start,threshold,observed,end,f,inside,y,rate,status,title,
    formula,axis,unit,clock,max,note,hint,caption,report};
}
function lab(model:P3ModelMeaningModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Time",0,8,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,
    result:v=>meaningTrial(model,v).report};
}
export const p3ModelMeaningLabs:Record<P3ModelMeaningModel,Activity>={
  p3DELimit:lab("p3DELimit","Interpret a limit","Start below","Faster approach",[
    "Read the limiting level.","Change the starting side.","Explain whether equality occurs at a finite time."
  ]),
  p3DEHalving:lab("p3DEHalving","Find a threshold","Target 10 g","Halve each hour",[
    "Check the initial mass.","Drag to the target.","Change the half-life and test the time again."
  ]),
  p3DESignedRate:lab("p3DESignedRate","Compare volume and rate","Start above","Faster adjustment",[
    "Check the tangent direction.","Increase the initial volume.","Compare the rates at time zero and later."
  ]),
  p3DEDryPoint:lab("p3DEDryPoint","Check an endpoint","Empty at 6","Root law",[
    "Find the last physical time.","Check the rate at empty.","Change the law and compare the endpoint behaviour."
  ]),
  p3DEForecast:lab("p3DEForecast","Test the prediction window","Larger tank","Longer observations",[
    "Identify the observed interval.","Move into the forecast region.","Determine when capacity invalidates a later prediction."
  ])
};
export const isP3ModelMeaningModel=(key:string):key is P3ModelMeaningModel=>Object.hasOwn(p3ModelMeaningLabs,key);
