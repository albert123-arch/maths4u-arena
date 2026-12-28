import type {Activity} from "./public-activities";

export type S1HistogramsModel="s1RoundClass"|"s1StretchBar"|"s1PaperBar"|"s1AreaCut"|"s1GroupMean";
const frequencies=[[12,24,12,8],[8,12,30,16],[24,18,12,32]];
export const histLabel=(v:number)=>String(+v.toFixed(3));
export function histogramTrial(model:S1HistogramsModel,[step,k,c,view]:number[]){
  const round=model==="s1RoundClass",stretch=model==="s1StretchBar",scale=model==="s1PaperBar",
    cut=model==="s1AreaCut",mean=model==="s1GroupMean";
  const unit=[1,.1,.5][k-1],precision=(x:number)=>+x.toFixed(4),f=histLabel;
  const first=10,last=precision(first+(c-1)*unit),lo=precision(first-unit/2),hi=precision(last+unit/2);
  const actual=precision(lo+(step-1)*unit/2),stored=precision(first+Math.floor((step-1)/2)*unit);
  const inside=actual>=lo&&actual<hi;
  const cmWidth=c,cmHeight=step,width=2*cmWidth,height=k*cmHeight,count=width*height;
  const edges=stretch?[0,4,4+step,20]:[0,4,10,16,24];
  const freq=stretch?[16,c+4*k,16]:frequencies[k-1];
  const bars=freq.map((n,i)=>{
    const a=edges[i],b=edges[i+1],w=b-a,d=n/w,m=(a+b)/2;
    const actual=a+w*step/10;
    const used=Math.max(0,Math.min(w,step-a));
    return {a,b,w,n,d,m,actual,used,part:used*d};
  });
  const max=Math.max(...bars.map(b=>b.d)),cap=2*Math.ceil(max/2);
  const sum=(fn:(b:typeof bars[number])=>number)=>bars.reduce((s,b)=>s+fn(b),0);
  const total=sum(b=>b.n),left=sum(b=>b.part),area=c===0?left:total-left;
  const moment=(useRaw:boolean)=>{
    const x=(b:typeof bars[number])=>useRaw?b.actual:b.m;
    const sumX=sum(b=>x(b)*b.n),squares=sum(b=>x(b)**2*b.n),avg=sumX/total;
    const sd=Math.sqrt(squares/total-avg**2);
    return {sumX,squares,avg,sd};
  };
  const midpoint=moment(false),raw=moment(true),stat=c?"SD":"Mean";
  const measure=(data:typeof raw)=>c?data.sd:data.avg;
  const title=round?"From records to boundaries":stretch?"Change a class width":scale?"Read the printed scales":
    cut?"Estimate from partial bars":"Move the unknown observations";
  const caption=round?"True value · "+f(actual):stretch?"Middle width · "+step+" s":
    scale?"Printed height · "+step+" cm":cut?"Cut · "+step+" s":"Position · "+step*10+"% across";
  const report=round?"Class "+f(lo)+" ≤ x < "+f(hi)+". Recorded "+f(stored)+". "+(inside?"Inside.":"Outside."):
    stretch?"Width "+step+" s. Frequency "+bars[1].n+". Density ≈ "+f(bars[1].d)+" per second.":
    scale?"Width "+width+" s. Density "+height+" per second. Frequency "+count+".":
    cut?(c?"At least ":"Below ")+step+" s. "+(edges.includes(step)?"Count ":"Estimated count ")+f(area)+" of "+total+".":
    stat+" in seconds. Midpoints ≈ "+f(measure(midpoint))+". Actual ≈ "+f(measure(raw))+".";
  const formula=round?f(lo)+"\\le x<"+f(hi):
    stretch?"d=\\frac{"+bars[1].n+"}{"+step+"}\\approx "+f(bars[1].d):
    scale?"f=("+cmWidth+"\\times2)("+cmHeight+"\\times"+k+")="+count:
    cut?"\\frac{"+f(area)+"}{"+total+"}\\approx "+f(100*area/total)+"\\%":
    c?"\\sqrt{\\frac{"+midpoint.squares+"}{"+total+"}-\\left(\\frac{"+midpoint.sumX+"}{"+total+"}\\right)^2}":
    "\\bar x\\approx\\frac{"+midpoint.sumX+"}{"+total+"}";
  const hint=round?"Move halfway to the adjacent recorded values. Halfway ties round upwards.":
    stretch?"The middle bar keeps its frequency when only the width changes. Compare its area with both neighbours.":
    scale?"Each horizontal centimetre means 2 seconds. Each vertical centimetre represents "+k+" density units.":
    cut?"Use whole bars first. For a partial bar, suppose the observations are evenly distributed within that class.":
    "Every observation in one class is placed at the same fraction across it. Moving all groups leaves the histogram unchanged.";
  return {round,stretch,scale,cut,mean,step,k,c,view,unit,first,last,lo,hi,actual,stored,inside,cmWidth,cmHeight,width,height,count,
    edges,bars,cap,total,left,area,raw,midpoint,stat,measure,title,caption,report,formula,hint};
}
function lab(title:string,model:S1HistogramsModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>histogramTrial(model,v).report};
}
export const s1HistogramsLabs:Record<S1HistogramsModel,Activity>={
  s1RoundClass:lab("Locate true class boundaries","s1RoundClass",[["Probe",0,22,1],["Precision case",1,3,1],["Recorded values",4,10,1]],[
    "Read the measurement step.","Move across each class boundary.","Check which class gets an exact halfway reading."
  ]),
  s1StretchBar:lab("Hold the middle area fixed","s1StretchBar",[["Width",2,10,1],["Batch",1,3,1],["Extra readings",4,12,1]],[
    "Read the three frequencies.","Stretch the middle bar and see the two densities change.","Compare the tallest bar with the one containing the most readings."
  ]),
  s1PaperBar:lab("Calibrate a printed bar","s1PaperBar",[["Height in cm",1,6,1],["Density per cm",1,3,1],["Width in cm",1,6,1]],[
    "Read the horizontal and vertical scales.","Change the printed dimensions.","Change only the vertical scale and predict the new frequency."
  ]),
  s1AreaCut:lab("Shade a fraction of the data","s1AreaCut",[["Cut",0,24,1],["Sample",1,3,1],["Right side",0,1,1]],[
    "Start at a class boundary.","Move into a bar and estimate the shaded count.","Swap sides to check the two parts make the sample."
  ]),
  s1GroupMean:lab("Test a midpoint estimate","s1GroupMean",[["Tenths across",1,9,1],["Sample",1,3,1],["Use SD",0,1,1]],[
    "Observe one possible set of values inside the bars.","Move all the values within their own classes.","Compare midpoint and actual measures at the halfway position."
  ])
};
export const isS1HistogramsModel=(key:string):key is S1HistogramsModel=>Object.hasOwn(s1HistogramsLabs,key);
