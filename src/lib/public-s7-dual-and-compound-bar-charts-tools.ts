import type {Activity} from "./public-activities";

type Survey={unit:string;keys:[string,string];pairs:[number,number][];compare?:boolean};
export const surveyBars:Survey[]=[
  {unit:"Discs",keys:["Red","Blue"],pairs:[[12,8],[6,14],[10,16]]},
  {unit:"Matches",keys:["Won","Lost"],pairs:[[9,3],[7,5],[6,6]]},
  {unit:"Temperature (°C)",keys:["Morning","Noon"],pairs:[[8,15],[11,16],[10,19]],compare:true},
  {unit:"Pupils",keys:["Walk","Ride"],pairs:[[12,18],[16,14],[14,10]]},
  {unit:"Volume (mL)",keys:["Juice","Water"],pairs:[[150,100],[80,120],[120,180]]},
  {unit:"Hours",keys:["Read","Sport"],pairs:[[4,3],[2,6],[5,2]]},
  {unit:"Marks",keys:["Test","Task"],pairs:[[18,7],[14,12],[20,4]]},
  {unit:"Holidays",keys:["Local","Away"],pairs:[[18,12],[15,20],[22,8]]},
  {unit:"Results",keys:["Pass","Retry"],pairs:[[21,9],[16,4],[17,8]]},
  {unit:"Cakes",keys:["Fruit","Plain"],pairs:[[16,9],[12,18],[20,10]]}
];

export function readBars([sample,stack,row,edit]:number[]){
  const source=surveyBars[sample-1];
  const pairs=source.pairs.map(([a,b],i)=>[a,b+(i===row-1?edit:0)]);
  const compound=!source.compare&&!!stack;
  const peak=Math.max(...pairs.map(([a,b])=>compound?a+b:Math.max(a,b)));
  const tick=[1,2,3,4,5,6,8,10,20,25,40,50,60,80].find(v=>v*6>=peak)??100;
  const [first,second]=pairs[row-1];
  return {source,compound,pairs,tick,first,second};
}
export type PairedChartsModel="s7SurveyBars";
export const pairedChartsLabs:Record<PairedChartsModel,Activity>={
  s7SurveyBars:{title:"Compare pairs and stack parts",
    fields:[["Data set",1,10,1],["Dual or compound",0,1,1],["Group · A, B or C",1,3,1],["Add to second value of selected group",0,10,1],["Show table",0,1,1]],
    guide:["Read the unit and the key. In each group the first value is solid. The second has stripes. Use the dots on the scale to estimate values and check them in the table.",
      "Switch from paired to stacked bars. In a stack, subtract the join from the top to find the striped amount. The temperature set stays paired because adding the readings would have no useful meaning.",
      "Select a group and increase its second value. Which comparisons change? Look again at the vertical scale before reading new heights."],
    result:v=>{const r=readBars(v);return "ABC"[v[2]-1]+" · "+r.first+" and "+r.second+" · "+(r.source.compare?"difference "+Math.abs(r.second-r.first):"total "+(r.first+r.second));}
  }
};
export const isPairedChartsModel=(m:string):m is PairedChartsModel=>Object.hasOwn(pairedChartsLabs,m);
