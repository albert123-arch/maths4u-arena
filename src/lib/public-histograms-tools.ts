import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type HistogramsModel="hgBars"|"hgBuild"|"hgWindow"|"hgRound"|"hgArea";
export const surveys=[
  {name:"Queue time (min)",edges:[0,5,10,15,20],counts:[10,20,15,5]},
  {name:"Parcel mass (g)",edges:[9.5,14.5,19.5,24.5,29.5],counts:[5,15,20,10]},
  {name:"Call length (min)",edges:[0,3,6,9,12],counts:[9,18,15,6]},
  {name:"Ribbon length (cm)",edges:[90,95,100,105,110],counts:[4,16,24,6]},
  {name:"Repair time (min)",edges:[0,4,12,24,40],counts:[16,24,24,8]},
  {name:"Cycling distance (km)",edges:[0,5,15,20,40],counts:[20,30,25,20]},
  {name:"Reading time (min)",edges:[0,4,10,18,30],counts:[8,18,16,18]},
  {name:"Rainfall (mm)",edges:[0,2,5,10,20],counts:[12,12,20,16]}
];
export const tidy=(n:number)=>Number(n.toFixed(4));
export function histogram(id:number){
  const {name,counts,edges}=surveys[id-1];
  const rows=counts.map((f,i)=>{
    const a=edges[i],b=edges[i+1],width=b-a;
    return {a,b,width,f,d:f/width,mid:(a+b)/2};
  });
  const total=counts.reduce((s,x)=>s+x,0);
  return {name,rows,total,mean:rows.reduce((s,r)=>s+r.mid*r.f,0)/total,edges};
}
export function portion([id,p,q]:number[]){
  const {rows,edges}=histogram(id),base=edges[0],span=edges[4]-base;
  const left=base+span*Math.min(p,q)/100,right=base+span*Math.max(p,q)/100;
  const slices=rows.map(r=>{
    const from=Math.max(r.a,left),to=Math.min(r.b,right);
    return {from,to,count:r.d*Math.max(0,to-from)};
  });
  return {left,right,slices,count:slices.reduce((s,r)=>s+r.count,0)};
}
export function boundaries([first,n,k]:number[]){
  const step=[0.1,1,5][k-1],last=first+(n-1)*step;
  return {left:tidy(first-step/2),right:tidy(last+step/2),last:tidy(last),step,width:tidy(n*step)};
}
const survey:Limit=["Survey",1,surveys.length,1],bar:Limit=["Bar number",1,4,1];
export const histogramsLabs:Record<HistogramsModel,Activity>={
  hgBars:{
    title:"Read a histogram by area",fields:[survey,bar,["Use counts as heights",0,1,1],["Complete table",0,1,1]],
    guide:["Each bar spans a class. The total area represents the number of readings when the vertical scale is frequency density.","Pick a bar. Try using counts as heights, then go back to density. Compare relative areas as you change between equal and unequal class widths.","Why can two bars have the same number of observations and different heights?"],
    result:([id,i,trap])=>{const {rows,total}=histogram(id),r=rows[i-1];return (trap?"Trial area "+r.width*r.f+" · ":"")+"Density "+tidy(r.d)+" · count "+r.f+" · total "+total;}
  },
  hgBuild:{
    title:"Rebuild one bar",fields:[survey,bar,["Trial density",0,8,0.1],["Reveal target",0,1,1]],
    guide:["One density is missing. The empty or highlighted bar belongs to the selected interval.","Tap or drag inside the plot to change the trial height, or use the density slider. Match width times height to the count in the table.","Can a narrow bar be the tallest even when another class contains more readings?"],
    result:([id,i,h])=>{const r=histogram(id).rows[i-1];return "Area "+tidy(h*r.width)+" · target "+r.f+(Math.abs(h-r.d)<1e-8?" · match":" · adjust height");}
  },
  hgWindow:{
    title:"Estimate part of a class",fields:[survey,["First marker (%)",0,100,0.25],["Second marker (%)",0,100,0.25],["Show contributions",0,1,1]],
    guide:["Markers are measured as percentages of the full horizontal span. The actual class values appear above the graph.","Slide either marker. Add the areas inside the highlighted window. Using only part of a class assumes observations are spread evenly within it.","When does the shaded area give an exact count without that assumption?"],
    result:v=>{const w=portion(v);return "From "+tidy(w.left)+" to "+tidy(w.right)+" · area "+tidy(w.count);}
  },
  hgRound:{
    title:"Find the real class boundaries",fields:[["First recorded value",0,120,1],["Number of recorded values",1,10,1],["Step code",1,3,1],["Show limits",0,1,1]],
    guide:["Readings are rounded to the nearest step with ties rounded up. Codes 1, 2 and 3 mean steps of 0.1, 1 and 5. The first label sets the grid origin.","The first and last recorded values sit half a step inside the boundaries. Reveal the limits and change the number of recorded values.","Why does subtracting the first recorded value from the last leave out one step?"],
    result:v=>{const {left,right,width}=boundaries(v);return left+" ≤ x < "+right+" · width "+width;}
  },
  hgArea:{
    title:"Keep the frequency fixed",fields:[["Frequency",4,60,1],["First width",2,20,1],["Second width",2,20,1]],
    guide:["Both bars represent the same count. The axes use the same scale throughout each comparison.","Change a width and compare the heights. Double a width while keeping the frequency fixed.","Which quantity is conserved when the class width changes?"],
    result:([f,a,b])=>"Heights "+tidy(f/a)+" and "+tidy(f/b)+" · area "+f+" each"
  }
};
export const isHistogramsModel=(m:string):m is HistogramsModel=>Object.hasOwn(histogramsLabs,m);
