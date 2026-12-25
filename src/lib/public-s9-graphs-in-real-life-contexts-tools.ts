import type {Activity} from "./public-activities";
import {readTrace9,type GraphData9,type GraphSeries9} from "./public-s9-travel-graphs-tools";

export const contexts9:GraphData9[]=[
  {name:"Hire costs",x:"Hours",y:"Cost ($)",max:12,high:50,step:2,labels:["A","B"],lines:[[[0,6],[12,42]],[[0,18],[12,30]]]},
  {name:"Equipment values",x:"Years",y:"Value ($)",max:6,high:2500,step:1,labels:["X","Y"],lines:[[[0,2400],[6,600]],[[0,2000],[6,800]]]},
  {name:"Pool level",x:"Minutes",y:"Depth (cm)",max:20,high:100,step:4,labels:["Pool"],lines:[[[0,20],[8,80],[12,80],[20,40]]]},
  {name:"Water columns",x:"Minutes",y:"Height (cm)",max:12,high:100,step:2,labels:["P","Q"],lines:[[[0,12],[12,84]],[[0,72],[12,24]]]},
  {name:"Exchange",x:"Dollars",y:"Tokens",max:120,high:200,step:20,labels:["Desk A","Desk B"],lines:[[[0,0],[120,150]],[[0,0],[120,180]]]}
];
export function readings9(data:GraphData9,t:number){
  return data.labels.map((name,j)=>name+" "+readTrace9(data.lines[j],t)[0]).join(" · ");
}
export function fanGraphs9([minute,ramp,fast]:number[]){
  const speed:GraphSeries9=[[0,0],[ramp,150],[12,150],[12+ramp,300],[24,300],[24+ramp,fast],[36,fast]];
  const rpm:GraphData9={name:"Fan programme",x:"Minutes",y:"Speed (rev/min)",max:36,high:600,step:6,labels:["Fan"],lines:[speed]};
  const temp:GraphData9={name:"Two possible cooling models",x:"Minutes",y:"Fluid temperature (°C)",max:36,high:40,step:6,labels:["Steady","Staged"],lines:[[[0,36],[36,24]],[[0,36],[12,34],[24,30],[36,24]]]};
  return {rpm,temp,report:readings9(rpm,minute)+" rev/min · "+readings9(temp,minute)+" °C"};
}
export type RealGraphs9Model="s9ContextPlot"|"s9Cooling";
export const realGraphs9Labs:Record<RealGraphs9Model,Activity>={
  s9ContextPlot:{
    title:"Read the axes before comparing",
    fields:[["Context",0,4,1],["Cursor (sixtieths of axis)",0,60,1],["Show values",0,1,1]],
    guide:["Choose costs, equipment, a pool, two columns or an exchange. Read the units and predict each starting value.",
      "Move to a shared input. Compare the heights and the rates of change. On a straight segment divide the change in height by the change in input.",
      "Look for a crossing. Which quantity is equal there? Decide whether continuing a line beyond its plotted domain would make sense."],
    result:([i,t])=>readings9(contexts9[i],t*contexts9[i].max/60)
  },
  s9Cooling:{
    title:"Programme a fan and compare hypotheses",
    fields:[["Elapsed minutes",0,36,1],["Minutes per ramp",1,8,1],["Highest speed in rev/min",350,600,10],["Show temperature models",0,1,1],["Show readings",0,1,1]],
    guide:["The fan reaches a new target after a linear ramp at the start of each 12-minute stage. Change the ramp time or highest setting. Compare the gradients.",
      "Only the fluid temperatures at 0 and 36 minutes are given. The two example cooling curves are alternative predictions for the original experiment, not measured data.",
      "Change the fan programme. The comparison curves stay fixed as references. What additional measurements would you need to choose or revise a model?"],
    result:v=>fanGraphs9(v).report
  }
};
export const isRealGraphs9Model=(m:string):m is RealGraphs9Model=>Object.hasOwn(realGraphs9Labs,m);
