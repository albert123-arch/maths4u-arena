import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type ChartsModel="chartIcons"|"chartPoll"|"chartBars"|"chartAxis"|"chartPie"|"chartTurn"|"chartShares"|"chartTime"|"chartScores";
export const showNumber=(x:number)=>Number(x.toFixed(2));
export const sumCounts=(ns:number[])=>ns.reduce((s,n)=>s+n,0);
export const sectors=(ns:number[])=>ns.map(n=>360*n/sumCounts(ns));
export const pollNames=["Bus","Walk","Cycle"];
export const modes=["Upright","Horizontal","Paired","Stacked"];
export const displays=["Symbols","Bars","Sectors"];
export const scoreHeights=[1,3,6,4,2];
export const scoreCounts=(step:number)=>scoreHeights.map(h=>h*step);
export const readings=[12,18,15,15,24,21];
export const weekDays=["Mon","Tue","Wed","Thu","Fri","Sat"];
export const visits=[[12,8],[8,16],[20,12]];
export function series(start:number,end:number){
  const a=Math.min(start,end)-1,b=Math.max(start,end)-1;
  return {a,b,delta:readings[b]-readings[a],intervals:b-a};
}
export function scaleBars([x,y,start]:number[]){
  return {heights:[x-start,y-start],difference:y-x,ratio:(y-start)/(x-start)};
}
export function iconCounts([key,a,b,c]:number[]){
  return [a,b,c].map(q=>key*q/4);
}
export function piePoint(angle:number,r:number,x=0,y=0){
  const theta=angle*Math.PI/180;
  return [x+r*Math.sin(theta),y-r*Math.cos(theta)];
}
export function wedge(start:number,angle:number,r:number){
  const [x,y]=piePoint(start,r),[u,v]=piePoint(start+angle,r);
  return "M0 0 L"+x+" "+y+" A"+r+" "+r+" 0 "+(angle>180?1:0)+" 1 "+u+" "+v+"Z";
}
const pct=(n:number)=>n+"%";
const multiplier=(x:number)=>showNumber(x)+"×";
const quarters=(name:string):Limit=>[name+" quarters",0,24,1];
function result(model:ChartsModel,v:number[]){
  const [a,b,c,d]=v;
  switch(model){
    case "chartScores":{
      const counts=scoreCounts(a);
      return "Score "+b+" · frequency "+counts[b]+" · total players "+sumCounts(counts);
    }
    case "chartIcons":{
      const ns=iconCounts(v);
      return "Counts "+ns.join(", ")+" · total "+sumCounts(ns);
    }
    case "chartPoll":{
      const ns=[a,b,c];
      return "Total "+sumCounts(ns)+" · symbols "+ns.map(n=>n/4).join(", ")+" · angles in degrees (up to 2 d.p.) "+sectors(ns).map(showNumber).join(", ");
    }
    case "chartBars":{
      const pairs=visits[b-1];
      return weekDays[b-1]+" · morning "+pairs[0]+" · afternoon "+pairs[1]+" · total "+sumCounts(pairs);
    }
    case "chartAxis":{
      const {ratio,difference}=scaleBars(v);
      return "Change "+difference+" · second count "+multiplier(b/a)+" the first · visible height "+multiplier(ratio)+" the first (up to 2 d.p.)";
    }
    case "chartPie":return "Total "+sumCounts(v)+" · angles in degrees (up to 2 d.p.) "+sectors(v).map(showNumber).join(", ");
    case "chartTurn":{
      const gap=360*a/b-c;
      return "Target "+showNumber(360*a/b)+"° (up to 2 d.p.) · "+(Math.abs(gap)<1e-8?"exact":(gap>0?"increase":"decrease")+" the angle by about "+showNumber(Math.abs(gap))+"°");
    }
    case "chartShares":return "Selected in A "+a*b/100+" of "+a+" ("+pct(b)+") · in B "+c*d/100+" of "+c+" ("+pct(d)+")";
    case "chartTime":{
      const {a:i,b:j,delta,intervals}=series(a,b);
      return weekDays[i]+" to "+weekDays[j]+" · net change "+delta+" · "+intervals+" daily intervals"+(intervals?" · mean change per day "+showNumber(delta/intervals)+" (up to 2 d.p.)":"");
    }
  }
}
function lab(model:ChartsModel,title:string,fields:Limit[],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>result(model,v)};
}
export const chartsLabs:Record<ChartsModel,Activity>={
  chartScores:lab("chartScores","Rebuild the frequency scale",[["Players per step",1,8,1],["Score",0,4,1]],
    ["What does the height count?","All five bars have fixed heights in grid steps. Adjust the number of players per step to fit the given total. Select a score and check its frequency.","How can the most frequent score be different from the highest score?"]),
  chartIcons:lab("chartIcons","Build a pictogram",[["Key",4,40,4],quarters("A"),quarters("B"),quarters("C")],
    ["How much is one strip worth?","Build rows using quarters of a square. Change the key and keep the shapes fixed. Read each row again.","Why does halving both dimensions of a square give a quarter of a symbol?"]),
  chartPoll:lab("chartPoll","One travel survey, three displays",[["Bus",1,24,1],["Walk",1,24,1],["Cycle",1,24,1],["Display",1,3,1]],
    ["Which quantity stays fixed as you change charts?","Record the travel counts, then switch between symbols, bars and sectors. Compare a single category across the three.","If one frequency doubles, must its sector angle double too?"]),
  chartBars:lab("chartBars","Build the visitor chart",[["Display",1,4,1],["Day",1,3,1],["Scale step",4,8,4]],
    ["What should be read from the end of the upper segment?","Show mornings alone, turn the bars, then add afternoons as paired or stacked bars. Select a day and read its values.","Which chart makes it easier to compare afternoons? What about totals?"]),
  chartAxis:lab("chartAxis","Test a shortened scale",[["First count",41,60,1],["Second count",41,60,1],["Start at",0,40,10]],
    ["Do the counts change when the bars look different?","Lift the bottom of the axis and compare the visible heights. Restore zero and compare the ratios again.","Why should a bar chart showing counts usually start at zero?"]),
  chartPie:lab("chartPie","Divide the full turn",[["A",1,120,1],["B",1,120,1],["C",1,120,1]],
    ["Which slice should be largest?","Edit the frequencies. Compare each share with a quarter turn and check the three angles. Keep exact fractions until the final rounding.","Why can rounded angles sum to slightly more or less than a full turn?"]),
  chartTurn:lab("chartTurn","Make a sector",[["Selected",1,12,1],["Total",12,120,1],["Angle",0,360,1],["Start ray",0,330,30]],
    ["How far should the second ray turn?","Start at the solid ray. Turn clockwise with the angle control. Each large tick represents 30°. Check your estimate and rotate the start ray.","Does the frequency change when you rotate both rays together?"]),
  chartShares:lab("chartShares","Compare two samples",[["Size A",20,400,20],["Share A (%)",5,95,5],["Size B",20,400,20],["Share B (%)",5,95,5]],
    ["Which survey contains more selected responses?","Change the sample sizes while keeping each percentage fixed. Compare counts using each sample’s own total.","How can a narrower sector represent more people?"]),
  chartTime:lab("chartTime","Inspect a time interval",[["Day 1",1,6,1],["Day 2",1,6,1],["Join points",0,1,1]],
    ["What happens between two recorded days?","Choose two days and compare the earlier and later readings. Switch the connecting segments off, then on.","Does drawing a line give you a measured value between observations?"])
};
export const isChartsModel=(m:string):m is ChartsModel=>Object.hasOwn(chartsLabs,m);
