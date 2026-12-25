import type {Activity} from "./public-activities";
export type GraphSeries9=[number,number][];
export type GraphData9={name:string;x:string;y:string;max:number;high:number;step:number;lines:GraphSeries9[];labels:string[]};
export const trips9:GraphData9[]=[
  {name:"Park trail",x:"Minutes",y:"Distance travelled (m)",max:12,high:900,step:2,lines:[[[0,0],[4,240],[8,720],[10,720],[12,840]]],labels:["Trail"]},
  {name:"Park trail",x:"Minutes",y:"Speed (m/min)",max:12,high:150,step:2,lines:[[[0,60],[4,60],[4,120],[8,120],[8,0],[10,0],[10,60],[12,60]]],labels:["Trail"]},
  {name:"Road trip",x:"Hours",y:"Distance from home (km)",max:4,high:100,step:1,lines:[[[0,0],[2,80],[3,80],[4,0]]],labels:["Car"]},
  {name:"Shuttle",x:"Seconds",y:"Speed (m/s)",max:60,high:15,step:10,lines:[[[0,0],[10,12],[40,12],[60,0]]],labels:["Shuttle"]},
  {name:"Two runners",x:"Seconds",y:"Distance travelled (m)",max:60,high:250,step:10,lines:[[[0,0],[60,240]],[[0,0],[10,0],[60,250]]],labels:["Aria","Bo"]},
  {name:"Two walkers",x:"Minutes",y:"Distance travelled (m)",max:12,high:750,step:2,lines:[[[0,0],[6,480],[9,480],[12,720]],[[0,0],[12,720]]],labels:["Uma","Vic"]},
  {name:"Track test",x:"Seconds",y:"Distance travelled (m)",max:10,high:100,step:2,lines:[Array.from({length:101},(_,i):[number,number]=>[i/10,i*i/100])],labels:["Cart"]}
];
export function readTrace9(line:GraphSeries9,t:number){
  const values:number[]=[];
  for(let i=1;i<line.length;i++){
    const [x,y]=line[i-1],[u,w]=line[i];
    if(x<=t&&t<=u&&x<u)values.push(y+(w-y)*(t-x)/(u-x));
  }
  return [...new Set(values.map(n=>Number(n.toFixed(4))))];
}
export function travelRead9([i,cursor,tangent]:number[]){
  const data=trips9[i],time=data.max*cursor/60;
  const readings=data.lines.map((l,j)=>data.labels[j]+" "+readTrace9(l,time).join(" → "));
  const slope=i===6&&tangent?" · tangent "+Number((2*time).toFixed(2))+" m/s":"";
  return {data,time,report:data.x+" "+Number(time.toFixed(3))+" · "+readings.join(" · ")+slope};
}
export type Travel9Model="s9Journey";
export const travel9Labs:Record<Travel9Model,Activity>={
  s9Journey:{
    title:"Trace a journey",
    fields:[["Graph",0,6,1],["Time cursor (sixtieths of axis)",0,60,1],["Tangent on track test",0,1,1],["Show readings",0,1,1]],
    guide:["Choose a graph and read both axis labels. The first two graphs show the same trail. Vertical jumps on its speed plot mean an idealised immediate change.",
      "Move the cursor. On a distance graph compare rises and runs. On a speed graph compare the areas underneath. At a jump the readout shows the speeds on either side.",
      "Choose the track test and toggle its tangent. Estimate speed by selecting two points on the tangent, then compare the displayed gradient."],
    result:v=>travelRead9(v).report
  }
};
export const isTravel9Model=(m:string):m is Travel9Model=>Object.hasOwn(travel9Labs,m);
