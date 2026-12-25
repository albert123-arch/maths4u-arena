import type {Activity} from "./public-activities";
import type {GraphData9,GraphSeries9} from "./public-s9-travel-graphs-tools";

// These are invented year-end values. Joins show the order of the observations.
export function priceReview9([first,last,a,b]:number[]){
  const values=[200,240,a,b,270],change=values[last]-values[first],years=last-first;
  const lines:GraphSeries9=values.map((y,x)=>[x,y]);
  const graph:GraphData9={name:"House price observations",x:"Year",y:"Value (thousands of dollars)",max:4,high:350,step:1,labels:["Price"],lines:[lines]};
  const report=years<=0?"Choose a later end year":"Change "+change+" thousand · mean rate "+Number((change/years).toFixed(3))+" thousand per year · "+Number((100*change/values[first]).toFixed(2))+"%";
  return {graph,report,values};
}
export type SectionThree9Model="s9HousePrices";
export const sectionThree9Labs:Record<SectionThree9Model,Activity>={
  s9HousePrices:{
    title:"Choose the comparison interval",
    fields:[["Start year",0,3,1],["End year",1,4,1],["Year 2 price in thousands",100,330,1],["Year 3 price in thousands",100,330,1],["Check change",0,1,1]],
    guide:["The labels show thousands of dollars. Pick two years in time order. The vertical guide marks the end year.",
      "Calculate the signed change, divide by elapsed years for a mean rate or by the starting value for a relative change. Percentages are shown to at most two decimal places.",
      "Vary the intermediate prices. Does the overall change depend on every observation? The joining segments are guides, not extra measurements."],
    result:v=>priceReview9(v).report
  }
};
export const isSectionThree9Model=(m:string):m is SectionThree9Model=>Object.hasOwn(sectionThree9Labs,m);
