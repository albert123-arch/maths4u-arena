import type {Activity} from "./public-activities";

export type InterpretGraphs8Model="s8RaceTrace"|"s8RoadReturn"|"s8StoryPair"|"s8OfferLines";
export type TwinSeries={horizontal:string;vertical:string;step:number;tick:number;first:number[];second:number[]};
export function series8(model:InterpretGraphs8Model,v:number[]):TwinSeries{
  if(model==="s8RaceTrace")return {horizontal:"Minutes",vertical:"Race distance (m)",step:1,tick:100,first:[0,150,270,v[1],420,600,600],second:[0,90,210,390,480,540,600]};
  if(model==="s8RoadReturn")return {horizontal:"Minutes",vertical:"Position along path (m)",step:5,tick:200,first:[0,400,400,800,600,300,0],second:[600,500,400,300,300,300,300]};
  if(model==="s8OfferLines"){
    const [,a,b,c,d]=v,quotes=(rate:number,fee:number)=>Array.from({length:7},(_,i)=>rate*i+fee);
    return {horizontal:"Hours",vertical:"Total (credits)",step:1,tick:Math.ceil(Math.max(6*a+b,6*c+d)/6),first:quotes(a,b),second:quotes(c,d)};
  }
  if(v[1]===1)return {horizontal:"Minutes",vertical:"Water (L)",step:1,tick:20,first:[10,30,50,70,90,90,90],second:[100,90,80,70,60,50,40]};
  if(v[1]===2)return {horizontal:"Minutes",vertical:"Temperature (°C)",step:1,tick:6,first:[10,14,18,22,26,30,34],second:[30,29,28,27,26,25,24]};
  return {horizontal:"Hours",vertical:"Charge (%)",step:1,tick:20,first:[20,35,50,65,80,95,100],second:[80,75,70,65,60,55,50]};
}
export function along8(list:number[],t:number){
  const i=Math.min(list.length-2,Math.floor(t));
  return list[i]+(list[i+1]-list[i])*(t-i);
}
export function readings8(model:InterpretGraphs8Model,v:number[]){
  const {step,first,second}=series8(model,v),t=v[0]/step;
  const A=along8(first,t),B=along8(second,t);
  return {A,B,gap:Math.abs(A-B)};
}
const report=(m:InterpretGraphs8Model,v:number[])=>{
  const {A,B,gap}=readings8(m,v);
  return "A "+A+" · B "+B+" · absolute gap "+gap;
};
const table=():[string,number,number,number]=>["Show the data table",0,1,1];
export const interpretGraphs8Labs:Record<InterpretGraphs8Model,Activity>={
  s8RaceTrace:{
    title:"Call a 600 m race",
    fields:[["Minutes",0,6,.5],["A at minute 3 (m)",270,420,15],table()],
    guide:["Trace each runner from the start. Predict where the lead changes. Each runner waits at the finish after completing 600 m.",
      "Move the time marker between whole minutes. Change A’s three-minute position, keeping all the other readings fixed.",
      "Explain why the runner ahead at four minutes might lose. What can the graph tell you about speed, and what does it leave unknown?"],
    result:v=>report("s8RaceTrace",v)
  },
  s8RoadReturn:{
    title:"Out, back and waiting",
    fields:[["Elapsed minutes",0,30,.5],table()],
    guide:["The vertical coordinate gives the position measured from the gate along one straight path. Identify pauses and changes of direction.",
      "Move the marker. Find the two times when A and B meet. Compare their directions at each meeting.",
      "Explain why a falling part of this graph does not mean that distance already walked has been lost."],
    result:v=>report("s8RoadReturn",v)
  },
  s8StoryPair:{
    title:"Compare two readings in context",
    fields:[["Time",0,6,.5],["Story (1 water, 2 temperature, 3 charge)",1,3,1],table()],
    guide:["Choose a story. Read both axis labels and units aloud. Describe the first reading and each change in slope.",
      "Find a time with equal readings. Compare the rates immediately before that time and identify the larger reading afterwards.",
      "Explain what the crossing means in each story. Does it prove the two objects are together?"],
    result:v=>report("s8StoryPair",v)
  },
  s8OfferLines:{
    title:"When do two charges agree?",
    fields:[["Hours",0,6,.5],["A hourly rate",1,12,1],["A fixed fee",0,36,1],["B hourly rate",1,12,1],["B fixed fee",0,36,1],table()],
    guide:["Both suppliers allow fractions of an hour. Decide which offer looks cheaper for a short booking.",
      "Move the time marker to search for a tie. Compare the costs on each side. Change one fixed fee and try again.",
      "How can you tell whether a crossing lies beyond the six-hour window? Explain what happens for equal hourly rates."],
    result:v=>report("s8OfferLines",v)
  }
};
export const isInterpretGraphs8Model=(m:string):m is InterpretGraphs8Model=>Object.hasOwn(interpretGraphs8Labs,m);
