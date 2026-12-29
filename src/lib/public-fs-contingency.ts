import {show,type GraphTrial} from "./public-fs-graph";
import {frequencyPlot,sum,verdict} from "./public-fs-chi";

export const cellGuide="Bar pairs run across each row in turn, observed then expected. Check values shows both counts and the margins.";
export function transpose(a:number[][]){
  return a[0].map((_,k)=>a.map(row=>row[k]));
}

export function independence(o:number[][],rowNames:string[],colNames:string[],level:1|5|10=5){
  const r=rowNames.length,c=colNames.length;
  if(r<2||c<2||o.length!==r||o.some(row=>row.length!==c||row.some(x=>!Number.isInteger(x)||x<0)))
    throw new RangeError("Supply a rectangular table of counts.");
  const rows=o.map(sum),columns=transpose(o).map(sum),n=sum(rows);
  if(rows.includes(0)||columns.includes(0))throw new RangeError("Each category needs a positive total.");
  const e=rows.map(a=>columns.map(b=>a*b/n));
  const terms=o.map((row,i)=>row.map((x,j)=>(x-e[i][j])**2/e[i][j]));
  const stat=sum(terms.flat()),df=(r-1)*(c-1),small=e.flat().filter(x=>x<5).length;
  const result=small?"Expected cells below 5 = "+small+". Combine whole categories before testing.":verdict(stat,df,level);
  const {chart}=frequencyPlot(o.flat(),e.flat());
  const table:GraphTrial["table"]={
    caption:"Observed / expected counts and totals",
    head:["Group",...colNames,"Total"],
    rows:[...o.map((row,i)=>[rowNames[i],...row.map((v,j)=>v+" / "+show(e[i][j],3)),String(rows[i])]),
      ["Total",...columns.map(String),String(n)]]
  };
  return {o,e,rows,columns,n,terms,stat,df,small,result,plot:{chart,table}};
}
