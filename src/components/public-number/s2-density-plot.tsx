import {jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Props={
  from:number;to:number;value:(x:number)=>number;
  windows:[number,number][];heading:string;detail:string;foot:string;
  start?:number;end?:number;top?:number;marker?:number;second?:number;tail?:boolean;
};

export function DensityPlot({from,to,value,windows,heading,detail,foot,start=from,end=to,top,marker,second,tail}:Props){
  const points=Array.from({length:101},(_,i)=>value(from+(to-from)*i/100));
  const bottom=Math.min(0,...points),peak=Math.max(.001,top??0,...points);
  const X=(x:number)=>74+320*(x-start)/(end-start);
  const Y=(v:number)=>250-142*(v-bottom)/(peak-bottom);
  const path=(a:number,b:number)=>Array.from({length:101},(_,i)=>{
    const x=a+(b-a)*i/100;
    return (i?"L":"M")+X(x).toFixed(2)+" "+Y(value(x)).toFixed(2);
  }).join("");
  const label=(x:number)=>String(Number(x.toFixed(3)));
  const baseline=Y(0);
  return <g data-density="curve">
    <text x="220" y="51">{heading}</text>
    <text x="220" y="79">{detail}</text>
    <path className={s.grid} d="M74 108H394M74 250H394"/>
    {windows.map(([l,r],k)=>{
      const a=Math.max(l,from),b=Math.min(r,to);
      return a<b?<path key={k} data-window={k}
        d={path(a,b)+"V"+baseline+"H"+X(a)+"Z"} fill={k%2?copper:jade} fillOpacity=".36"/>:null;
    })}
    <path d={"M74 104V250M74 "+baseline+"H404"} className={s.axis}/>
    <path d={path(from,to)} stroke={copper} strokeWidth="3" fill="none"/>
    {[from,...(tail?[]:[to])].map(v=>
      <path key={v} className={s.guide} d={"M"+X(v)+" "+baseline+"V"+Y(value(v))}/>)}
    {[marker,second].map((v,k)=>v!==undefined&&v>=start&&v<=end?
      <path data-cut={k} key={k} d={"M"+X(v)+" 103V250"} stroke={k?copper:jade} strokeDasharray={k?"3 4":"8 4"} strokeWidth="2.5"/>:null)}
    {tail&&<path d={"M396 "+Y(value(to))+"h18l-6 -5m6 5l-6 5"} fill="none" stroke={copper} strokeWidth="2"/>}
    <text x="33" y="114">{label(peak)}</text>
    <text x="33" y="254">{label(bottom)}</text>
    {[start,(start+end)/2,end].map(v=><text key={v} x={X(v)} y="275">{label(v)}</text>)}
    <text x="220" y="313">{foot}</text>
  </g>;
}
