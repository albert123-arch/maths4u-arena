import {copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Props={
  n:number;series:number[];other?:number[];target?:number;
  ticks:[string,string,string];heading:string;sub:string;foot:string;
  lo?:number;hi?:number;
};

export function ParameterPlot({n,series,other,target,ticks,heading,sub,foot,lo,hi}:Props){
  const vals=[...series,...(other??[]),target??0];
  const low=lo??Math.min(0,...vals),high=hi??Math.max(...vals);
  const x=(k:number)=>71+320*k/(series.length-1);
  const y=(a:number)=>245-139*(a-low)/(high-low||1);
  const digits=(z:number)=>String(Number(z.toFixed(2)));
  const curve=(v:number[],colour:string,dash?:string)=><g>
    <polyline points={v.map((value,k)=>x(k)+","+y(value)).join(" ")} fill="none" stroke={colour} strokeWidth="3" strokeDasharray={dash}/>
    <circle cx={x(n)} cy={y(v[n])} r={dash?4:6} fill={colour} stroke={paper} strokeWidth="1.5"/>
  </g>;
  return <g data-parameter={n}>
    <text x="220" y="52">{heading}</text>
    <text x="220" y="80">{sub}</text>
    <path className={s.axis} d="M71 106V245H391"/>
    <text x="33" y="111">{digits(high)}</text><text x="33" y="249">{digits(low)}</text>
    <path className={s.grid} d="M71 106H391M71 175H391"/>
    {target!==undefined&&<path data-target={target} className={s.guide} d={"M71 "+y(target)+"H391"}/>}
    <path className={s.guide} d={"M"+x(n)+" 106V245"}/>
    {curve(series,jade)}
    {other&&curve(other,copper,"7 4")}
    {ticks.map((v,i)=><text key={i} x={71+160*i} y="271">{v}</text>)}
    <text x="220" y="312">{foot}</text>
  </g>;
}
