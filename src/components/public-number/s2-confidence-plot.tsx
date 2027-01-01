import {jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Props={
  heading:string;detail:string;status:string;
  intervals:{centre:number;left:number;right:number}[];
  from:number;to:number;target?:number;index:number;
};
export function ConfidencePlot({heading,detail,status,intervals,from,to,target,index}:Props){
  const X=(v:number)=>58+324*(v-from)/(to-from);
  const label=(v:number)=>String(Number(v.toFixed(3)));
  const many=intervals.length>1;
  return <g data-intervals={intervals.length}>
    <text x="220" y="52">{heading}</text>
    <text x="220" y="79">{detail}</text>
    <path className={s.axis} d="M53 253H387"/>
    {target!==undefined&&<path d={"M"+X(target)+" 94V253"} stroke="currentColor" strokeDasharray="4 3" strokeWidth="2"/>}
    {intervals.map(({centre,left,right},k)=>{
      const y=many?100+k*9:176;
      const hit=target===undefined||left<=target&&target<=right;
      const colour=hit?jade:copper,w=many?3:11;
      return <g key={k} data-covers={hit}>
        <title>{label(left)+" to "+label(right)+(target===undefined?"":hit?" · covers":" · misses")}</title>
        <path d={"M"+X(left)+" "+y+"H"+X(right)+"M"+X(left)+" "+(y-w)+"v"+2*w+"M"+X(right)+" "+(y-w)+"v"+2*w}
          fill="none" stroke={colour} strokeWidth={many?index===k?4:2:4}/>
        <circle cx={X(centre)} cy={y} r={many?index===k?4:2:6} fill={colour}/>
        {many&&k===index&&<path fill="currentColor" d={"M31 "+(y-6)+"l11 6 -11 6Z"}/>}
        {!many&&<g>
          <text x="220" y="126">{"Centre "+label(centre)}</text>
          <text x="220" y="222">{label(left)+" to "+label(right)}</text>
        </g>}
      </g>;
    })}
    {[from,(from+to)/2,to].map(v=><text key={v} x={X(v)} y="279">{label(v)}</text>)}
    <text x="220" y="313">{status}</text>
  </g>;
}
