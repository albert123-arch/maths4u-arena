import type {Activity} from "./public-activities";

export type Investigation9Model="s9PilotProject";
export const projects9=[
  {title:"Words in print",unit:"letters",names:["Captions","Articles"],rows:[[3,5,4,4,6,2],[5,8,5,7,6,5]]},
  {title:"Unclaimed items",unit:"items",names:["Before","After"],rows:[[6,3,8,5,4,4],[4,1,5,3,3,2]]},
  {title:"Paper sliders",unit:"cm",names:["Wide","Narrow"],rows:[[19,24,22,20,21,26],[21,18,20,17,19,19]]},
  {title:"Leaf lengths",unit:"mm",names:["Shade","Sun"],rows:[[33,36,28,39,34,40],[25,48,20,37,40,40]]},
  {title:"Journey times",unit:"min",names:["West","East"],rows:[[10,12,13,15,18,22],[8,10,12,14,16,30]]}
];
export const measures9=["Mean","Median","Range"];
export function projectTrial9([project,size,start,measure]:number[]){
  const spec=projects9[project-1];
  const samples=spec.rows.map(row=>{
    const data=Array.from({length:size},(_,i)=>row[(start+i-1)%row.length]);
    const order=[...data].sort((a,b)=>a-b);
    const median=(order[Math.floor((size-1)/2)]+order[Math.floor(size/2)])/2;
    const mean=data.reduce((a,b)=>a+b)/size,range=order[size-1]-order[0];
    return {data,mean,median,range,value:Number([mean,median,range][measure-1].toFixed(2))};
  });
  return {spec,samples};
}
export const investigation9Labs:Record<Investigation9Model,Activity>={
  s9PilotProject:{
    title:"Choose one pilot investigation",
    fields:[["Investigation",1,5,1],["Records per group",2,6,1],["Starting record",1,6,1],["Measure",1,3,1],["Show comparison",0,1,1]],
    guide:["These are simulated pilots. Choose one question and predict which group has the greater typical value. Define the unit of observation and make a recording table on paper.",
      "Start with two records per group. Shift the starting record, wrapping from six to one, and check whether a different pair supports the same prediction. Then collect all six per group.",
      "Compare the means, medians and ranges. Explain a limitation of the pilot and how you would collect a larger, more representative sample."],
    result:v=>{const {spec,samples}=projectTrial9(v);return measures9[v[3]-1]+" · "+samples.map((x,i)=>spec.names[i]+" "+x.value).join(" · ")+" "+spec.unit}
  }
};
export const isInvestigation9Model=(m:string):m is Investigation9Model=>Object.hasOwn(investigation9Labs,m);
