import type {Chart,Mark} from "./public-fs-graph";

export function interval(centre:number,se:number,cut:number){
  const margin=cut*se,lo=centre-margin,hi=centre+margin;
  return {centre,se,cut,margin,lo,hi,width:2*margin,contains:(x:number)=>lo<=x&&x<=hi};
}
type Interval=ReturnType<typeof interval>;

export function limits({lo,hi}:Interval,places=3){
  return "["+lo.toFixed(places)+", "+hi.toFixed(places)+"]";
}

// Rows run upwards from one. Only the selected interval has a solid line.
// The vertical guide, when present, stays in data units on the same horizontal scale.
export function intervalChart(x:number[],rows:Interval[],selected:number,reference?:number):Chart{
  const top=rows.length+1;
  const marks:Mark[]=rows.map(({centre},i)=>({x:centre,y:i+1,second:i!==selected}));
  if(reference!==undefined)marks.push({x:reference,y:top-.35,project:true,open:true});
  const curves=rows.map(({lo,hi},i)=>({lo,hi,value:()=>i+1,second:i!==selected}));
  const y=Array.from({length:top+1},(_,k)=>k).filter(k=>top<=7||k%2===0||k===top);
  return {x,y,vertical:"row",horizontal:"x",curves,marks};
}
