import {jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

const X=(z:number)=>220+54*z;
const Y=(z:number)=>237-166*Math.exp(-z*z/2);
function arc(l:number,r:number){
  const n=Math.max(2,Math.ceil((r-l)*20));
  return Array.from({length:n+1},(_,i)=>{
    const z=l+(r-l)*i/n;
    return (i?"L":"M")+X(z).toFixed(2)+" "+Y(z).toFixed(2);
  }).join("");
}
const outline=arc(-3.6,3.6);

export function NormalCurve({boundaries,spans,mean,sd=1}:{boundaries:number[];spans:number[][];mean?:number;sd?:number}){
  return <>
    <path d="M220 64V237" className={s.guide}/>
    {spans.map(([l,r],i)=>{
      const low=Math.max(-3.6,l),high=Math.min(3.6,r);
      return high>low?<path key={i} data-area fill={jade} opacity=".4"
        d={arc(low,high)+"V237H"+X(low)+"Z"}/>:null;
    })}
    <path d={outline} className={s.line}/>
    <path d="M22 237H418" className={s.axis}/>
    {[-3,-2,-1,0,1,2,3].map(z=><g key={z}>
      <path d={"M"+X(z)+" 237v6"} className={s.axis}/>
      <text x={X(z)} y="265">{z}</text>
      {mean!==undefined&&z%2===0&&<text x={X(z)} y="299">{Number((mean+z*sd).toFixed(2))}</text>}
    </g>)}
    {Array.from(new Set(boundaries)).map(z=><g key={z} data-cut={z}>
      <path d={"M"+X(z)+" 237V"+Y(z)} className={s.other}/>
      <circle className={s.point} cx={X(z)} cy={Y(z)} r="5"/>
      <path d={"M"+(X(z)-5)+" 228l5 9 5 -9Z"} fill="var(--copper)"/>
    </g>)}
    <text x="411" y="265">z</text>
    {mean!==undefined&&<text x="411" y="299">x</text>}
  </>;
}
