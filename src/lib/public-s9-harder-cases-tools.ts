import type {Activity} from "./public-activities";
export function supplyRows9([x,y,a,b,c,d,kind]:number[]){
  const units=["cm","dollars","squares"][kind],labels=[["length","width"],["wrap","juice"],["long tile","short tile"]][kind];
  const rows=[[a,b],[c,d]],totals=rows.map(([m,n])=>m*x+n*y);
  return {rows,totals,labels,units,report:"Totals "+totals.join(" and ")+" "+units};
}
export type ScaledRows9Model="s9SupplyRows";
export const scaledRows9Labs:Record<ScaledRows9Model,Activity>={
  s9SupplyRows:{
    title:"Build two measurements",
    fields:[["Value of x",1,20,1],["Value of y",1,20,1],["First x count",0,8,1],["First y count",0,8,1],["Second x count",0,8,1],["Second y count",0,8,1],["Rectangle, café or tiling",0,2,1],["Show totals",0,1,1]],
    guide:["Each outlined bar is a quantity made of copies of x and y. The two bars share a scale. A change to one value affects both totals.",
      "Find values that make the first total correct. Then try to match the second at the same time. Each tick ends one item.",
      "Change one row to twice the other and explain why the second measurement can then fail to identify a unique pair."],
    result:v=>supplyRows9(v).report
  }
};
export const isScaledRows9Model=(m:string):m is ScaledRows9Model=>Object.hasOwn(scaledRows9Labs,m);
