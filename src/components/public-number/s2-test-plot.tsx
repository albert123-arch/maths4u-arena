import type {TestTail} from "@/lib/public-s2-normal-test";
import {jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Props={
  tail:TestTail;cut:number;score:number;heading:string;detail:string;status:string;
  showP?:boolean;accept?:boolean;shift?:number;labels?:[string,string,string];
};
export function TestPlot({tail,cut,score,heading,detail,status,showP,accept,shift=0,labels}:Props){
  const radius=Math.max(3.6,Math.abs(shift)+3.3,Math.abs(score)+.45,cut+.55);
  const X=(x:number)=>220+185*x/radius,Y=(x:number)=>247-139*Math.exp(-((x-shift)**2)/2);
  const path=(a:number,b:number)=>Array.from({length:121},(_,k)=>{
    const x=a+(b-a)*k/120;
    return (k?"L":"M")+X(x).toFixed(2)+" "+Y(x).toFixed(2);
  }).join("");
  const bound=showP?Math.abs(score):cut;
  const low=tail==="upper"?-radius:tail==="two"?-bound:showP?score:-cut;
  const high=tail==="lower"?radius:tail==="two"?bound:showP?score:cut;
  const areas=accept?[[low,high]]:[[-radius,low],[high,radius]];
  return <g data-test-tail={tail}>
    <text x="220" y="51">{heading}</text><text x="220" y="80">{detail}</text>
    {areas.map(([a,b],k)=>a<b?<path key={k} d={path(a,b)+"V247H"+X(a)+"Z"} fill={jade} fillOpacity=".55"/>:null)}
    <path d={path(-radius,radius)} fill="none" stroke="currentColor" strokeWidth="2.6"/>
    <path d="M30 247H410" className={s.axis}/>
    {[low,high].map((v,k)=>Math.abs(v)<radius?
      <path key={k} d={"M"+X(v)+" 107V247"} stroke={jade} strokeDasharray="5 4" strokeWidth="2.5"/>:null)}
    <path d={"M"+X(score)+" 104V247"} stroke={copper} strokeWidth="2.5"/>
    <circle cx={X(score)} cy={Y(score)} r="5" fill={copper}/>
    {[-2,0,2].map((v,k)=><text key={k} x={X(v)} y="274">{labels?.[k]??v}</text>)}
    <text x="220" y="311">{status}</text>
  </g>;
}
