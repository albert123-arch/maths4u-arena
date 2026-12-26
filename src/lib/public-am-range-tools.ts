import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {turningData} from "./public-am-turning-tools";

export type AmRangeModel="amSketch"|"amRange"|"amStops";
const graph:Limit[]=[
  ["Vertex x",-3,3,0.5],["Vertex y",-9,9,0.5],["Stretch",1,3,1],["Open downwards",0,1,1]
];

const interval=(l:number,r:number,lo:boolean,ro:boolean)=>(lo?"(":"[")+l+", "+r+(ro?")":"]");
const approx=(z:number)=>Math.round(z*1000)/1000;
export function sketchData(values:number[]){
  const {h,k,a,f,equation}=turningData("amPair",[...values.slice(0,4),1]);
  const d=-k/a;
  const roots=d<0?[]:d===0?[h]:[h-Math.sqrt(d),h+Math.sqrt(d)];
  const intercepts=roots.length===0?"No x-intercept":roots.length===1?"Touches at x = "+h:
    "Crosses at x "+(roots.every(x=>x===approx(x))?"= ":"≈ ")+roots.map(approx).join(" and ");
  const report="Vertex ("+h+", "+k+"). "+intercepts+". The y-intercept is "+f(0)+". Range y "+(a>0?"≥ ":"≤ ")+k+".";
  return {h,k,a,f,equation,roots,intercepts,report};
}

export function rangeData(values:number[]){
  const {h,k,a,f,equation,left,right,low,high}=turningData("amBounds",values);
  const openLeft=!!values[6],openRight=!!values[7];
  // Excluding one input need not exclude its height. The opposite end may attain it too.
  const attained=(y:number)=>(!openLeft&&f(left)===y)||(!openRight&&f(right)===y)||(left<h&&h<right&&y===k);
  const openLow=!attained(low),openHigh=!attained(high);
  const domain=interval(left,right,openLeft,openRight),range=interval(low,high,openLow,openHigh);
  const report="Domain "+domain+" gives range "+range+". "+low+(openLow?" < ":" ≤ ")+"y"+(openHigh?" < ":" ≤ ")+high+".";
  return {h,k,a,f,equation,left,right,low,high,openLeft,openRight,openLow,openHigh,domain,range,report};
}

export function stopData(values:number[]){
  const arc=rangeData([...values.slice(0,6),0,0]);
  const inputs=Array.from({length:arc.right-arc.left+1},(_,i)=>arc.left+i);
  const outputs=[...new Set(inputs.map(arc.f))].sort((a,b)=>a-b);
  const report=values[6]?"Integer inputs from "+arc.left+" to "+arc.right+" give {"+outputs.join(", ")+"}.":arc.report;
  return {...arc,inputs,outputs,report};
}

export const amRangeLabs:Record<AmRangeModel,Activity>={
  amSketch:{
    title:"Match the sketch",
    fields:[...graph,["Mark intercepts",0,1,1]],
    guide:["Mark the vertex and the line of symmetry on your own sketch. Predict the intercepts.",
      "Reveal the intercepts. Move the vertex past the x-axis and compare the possible numbers of crossings.",
      "Which feature fixes the range for all real inputs? Explain what the stretch can change."],
    result:v=>sketchData(v).report
  },
  amRange:{
    title:"From inputs to heights",
    fields:[...graph,["Interval centre",-2.5,2.5,0.5],["Half-width",0.5,2.5,0.5],["Exclude left",0,1,1],["Exclude right",0,1,1]],
    guide:["Predict the heights traced by the solid curve. A hollow circle marks an excluded point.",
      "Move the interval across the vertex. Open one end, then the other. Follow the heights on the bar at the right.",
      "Can a hollow endpoint have a height that still belongs to the range? Find a second input at that height."],
    result:v=>rangeData(v).report
  },
  amStops:{
    title:"Continuous or stepped?",
    fields:[...graph,["Interval centre",-2,2,1],["Half-width",1,2,1],["Integers only",0,1,1]],
    guide:["Predict which heights disappear if a dial can stop only at integer inputs.",
      "Switch between a continuous interval and integer stops. Read the marked heights on the right.",
      "Why can the number of different outputs be smaller than the number of input settings?"],
    result:v=>stopData(v).report
  }
};
export const isAmRangeModel=(key:string):key is AmRangeModel=>Object.hasOwn(amRangeLabs,key);
