import {jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Props={
  bars:number[];compare:number[];heading:string;detail:string;status:string;
  ticks:[string,string,string];
};
export function SampleHistogram({bars,compare,heading,detail,status,ticks}:Props){
  const top=Math.ceil(100*Math.max(.01,...bars,...compare))/100;
  const y=(v:number)=>249-140*v/top;
  return <g data-histogram="means">
    <text x="220" y="52">{heading}</text>
    <text x="220" y="80">{detail}</text>
    <path className={s.axis} d="M52 109V249H409"/>
    <path className={s.grid} d="M52 109H409M52 179H409"/>
    <text x="25" y="115">{Number(top.toFixed(2))}</text><text x="25" y="255">0</text>
    {bars.map((v,k)=><g key={k}>
      <rect x={53+17*k} width="15" y={y(v)} height={249-y(v)} fill={jade} opacity=".72">
        <title>{"Observed "+v.toFixed(4)+", normal "+compare[k].toFixed(4)}</title>
      </rect>
      <path d={"M"+(53+k*17)+" "+y(compare[k])+"h15"} stroke={copper} strokeWidth="3.5"/>
    </g>)}
    {ticks.map((tick,k)=><text key={k} x={60.5+170*k} y="275">{tick}</text>)}
    <text x="220" y="312">{status}</text>
  </g>;
}
