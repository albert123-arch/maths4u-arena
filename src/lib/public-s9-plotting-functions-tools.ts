import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export function plotTable9([mode,a,b,c,x]:number[]){
  const linear=(u:number)=>(c-a*u)/b;
  const rules=mode===1?[linear]:mode===2?[(u:number)=>u*u+c]:mode===3?[(u:number)=>u*u,(u:number)=>u*u+4,(u:number)=>u*u-3]:[(u:number)=>2*u+2,(u:number)=>4-u,(u:number)=>u-2,(u:number)=>2-2*u];
  const names=mode===1?[a+"x + "+b+"y = "+c]:mode===2?["y = x²"+(c<0?" − "+(-c):c?" + "+c:"")]:mode===3?["y = x²","y = x² + 4","y = x² − 3"]:["y = 2x + 2","y = 4 − x","y = x − 2","y = 2 − 2x"];
  const output=(u:number,i:number)=>mode===1?value(c-a*u,b):String(rules[i](u));
  const report="At x = "+x+" · "+rules.map((_,i)=>output(x,i)).join(", ");
  return {rules,names,output,report};
}
export type PlotLine9Model="s9PlotTable";
export const plotLine9Labs:Record<PlotLine9Model,Activity>={
  s9PlotTable:{
    title:"Table, points and graph",
    fields:[["One line, one curve, three curves or four lines",1,4,1],["Coefficient of x in the total",-8,8,1],["Coefficient of y in the total",1,8,1],["Total or vertical shift",-20,20,1],["Input x",-5,5,1],["Show points and graph",0,2,1],["Show table",0,1,1]],
    guide:["For one line use ax + by = c. For one curve use y = x² + c. The comparison sets use their own fixed equations.",
      "Predict the values before revealing the table. Plot the pairs and check the point marked for the selected input.",
      "Draw a straight line or a smooth curve. In the comparison sets follow the rule labels A to D. Compare intercepts and common points."],
    result:v=>plotTable9(v).report
  }
};
export const isPlotLine9Model=(m:string):m is PlotLine9Model=>Object.hasOwn(plotLine9Labs,m);
