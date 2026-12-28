import type {Activity} from "./public-activities";
import {polyTerms} from "./public-p3-polynomial-division-tools";

export type P3NaturalLogsModel="p3InverseLogs"|"p3ExpRate"|"p3LogBoundary"|"p3ExpBoundary"|"p3ExpClock";
const logCases=[[1,1,0],[2,-1,1],[-1,2,0],[1,-1,-1],[-2,2,1],[1,0,1]];
const expCases=[[1,0,1],[-1,1,0],[2,-1,1],[-2,0,1],[1,1,0],[-1,0,-1]];
const rates=[0.1,0.12,0.2,-0.1,-0.15,-0.2];
const fixed=(x:number)=>String(Number(x.toFixed(4)));
const sign=["=","<","\\le ",">","\\ge "];

export function naturalLogsTrial(model:P3NaturalLogsModel,values:number[]){
  const inverse=model==="p3InverseLogs",rate=model==="p3ExpRate",log=model==="p3LogBoundary",exp=model==="p3ExpBoundary",
    clock=model==="p3ExpClock";
  const [probe,k,option]=values,view=values.at(-1)!,op=log||exp?option:0;
  const [m,b,h]=(log?logCases:expCases)[log||exp?k:0],slope=rate?k/2:clock?rates[k]:1;
  const x=clock?probe:rate||inverse?probe/4:probe/2;
  const t=clock?option:1,target=clock?t*(slope>0?2:0.5):log?h:Math.exp(h);
  const edge=-b/m,crossing=clock?Math.log(target/t)/slope:log?(Math.exp(h)-b)/m:(h-b)/m;
  const curve=(z:number)=>clock||rate?t*Math.exp(slope*z):log?m*z+b>0?Math.log(m*z+b):null:
    exp?Math.exp(m*z+b):Math.exp(z);
  const y=curve(x),valid=y!==null,delta=m*(x-crossing);
  const accepted=valid&&[delta===0,delta<0,delta<=0,delta>0,delta>=0][op];
  const leftHalf=m>0?op===1||op===2:op===3||op===4;
  const comparison=op===0?"=":leftHalf?op%2?"<":"≤":op%2?">":"≥";
  const argument=polyTerms([m,b]);
  const expression=inverse?"y=e^x,\\quad y=\\ln x":rate?"y=e^{"+polyTerms([slope,0])+"}":
    clock?"Q="+t+"e^{"+slope+"t}":log?"\\ln("+argument+")"+sign[op]+h:
    "e^{"+argument+"}"+sign[op]+(h===0?"1":h===1?"e":"e^{-1}");
  const formula=inverse?"\\ln(e^x)=x,\\quad e^{\\ln x}=x\\ (x>0)":rate?"y(0)=1,\\quad k="+slope:
    clock?"t=\\frac{\\ln("+target+"/"+t+")}{"+slope+"}":log?argument+">0,\\quad "+argument+sign[op]+"e^{"+h+"}":
    argument+sign[op]+h;
  const title=inverse?"Reflect across the diagonal":rate?"Change the sign of k":log?"Restrict the log argument":
    exp?"Compare exponential heights":"Track doubling or halving";
  const caption=inverse?"Probe exponent "+x:clock?"Time = "+x:"Probe x = "+x;
  const read=y===null?"Outside domain":fixed(y);
  const condition=log?(m>0?"x > ":"x < ")+fixed(edge):"all real x";
  const comesFirst=clock&&slope>0;
  const answer="x "+comparison+" "+fixed(crossing);
  const report=inverse?"Exponential point ("+x+", "+read+"). Log point ("+read+", "+x+").":
    rate?"k = "+slope+". "+(slope>0?"Increasing":slope<0?"Decreasing":"Constant")+". Height "+read+".":
    clock?(comesFirst?"Double":"Half")+" at t ≈ "+fixed(crossing)+". Amount "+read+".":
    "Domain · "+condition+". "+(log&&h!==0?"Rounded comparison":"Comparison")+" · "+answer+". "+(!valid?"Outside domain.":accepted?"True.":"False.");
  const hint=inverse?"The inverse interchanges the coordinates. The exponential gives a positive output, so its inverse needs a positive input.":
    rate?"Changing k to its negative reflects the graph across the vertical axis. Each curve passes through the same point at x = 0.":
    log?"First keep the positive-argument domain. Then compare the argument with the exponential of the target. Intersect both conditions.":
    exp?"The exponential function is increasing. Compare the exponents and then check the sign of the coefficient of x.":
    "Divide the target by the initial amount, take the natural logarithm, then divide by the rate. Scaling both amounts leaves this time unchanged.";
  return {inverse,rate,log,exp,clock,probe,k,option,view,op,m,b,h,slope,x,t,target,edge,crossing,curve,y,valid,accepted,leftHalf,
    expression,formula,title,caption,read,condition,report,hint};
}

function lab(model:P3NaturalLogsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>naturalLogsTrial(model,v).report};
}
export const p3NaturalLogsLabs:Record<P3NaturalLogsModel,Activity>={
  p3InverseLogs:lab("p3InverseLogs","Swap coordinates",[["Quarter steps",-4,4,1],["Start on log",0,1,1]],[
    "Follow an exponential point.","Locate its reflection on the logarithm.","Compare the intercepts and the domains."
  ]),
  p3ExpRate:lab("p3ExpRate","Vary the rate",[["Quarter steps",-4,4,1],["Twice k",-3,3,1]],[
    "Compare the two heights at zero.","Move to a positive input.","Reverse the sign of the rate and check the reflection."
  ]),
  p3LogBoundary:lab("p3LogBoundary","Keep the domain restriction",[["Half steps",-6,6,1],["Example",0,5,1],["Comparison",0,4,1]],[
    "Find the vertical asymptote.","Locate the crossing with the target.","Intersect the comparison with the positive-argument interval."
  ]),
  p3ExpBoundary:lab("p3ExpBoundary","Read the side of a crossing",[["Half steps",-6,6,1],["Example",0,5,1],["Comparison",0,4,1]],[
    "Read the target height.","Compare exponents at the crossing.","Switch between strict and inclusive boundaries."
  ]),
  p3ExpClock:lab("p3ExpClock","Measure a doubling or halving time",[["Time",0,10,1],["Rate index",0,5,1],["Initial amount",20,100,20]],[
    "Read the initial amount and target.","Find the first complete time step past the target.","Change the initial amount and compare the crossing time."
  ])
};
export const isP3NaturalLogsModel=(key:string):key is P3NaturalLogsModel=>Object.hasOwn(p3NaturalLogsLabs,key);
