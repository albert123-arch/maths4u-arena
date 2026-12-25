import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {houseFrame,type GraphReview8Model} from "@/lib/public-s8-graphs-review-tools";

export default function GraphReview8Lab({values:v,change}:ActivityProps<GraphReview8Model>){
  const [x,k,highlight,graph]=v,{base,side,rise,perimeter}=houseFrame(v);
  const u=Math.min(240/base,210/(x+rise)),l=220-base*u/2,r=220+base*u/2,y=254-x*u,top=y-rise*u;
  const X=(n:number)=>50+21*n,Y=(n:number)=>267-2.6*n;
  return <div className={s.lab}>
    {graph?<svg viewBox="0 0 440 330" role="img" aria-label={"Perimeter in cm against wall length. Selected point ("+x+", "+perimeter+")."}>
      <text x="220" y="24" textAnchor="middle">Perimeter (cm)</text>
      {[0,16,32,48,64,80].map(n=><g key={n}>
        <path d={"M50 "+Y(n)+"H386"} className={s.grid}/>
        <text x="43" y={Y(n)+6} textAnchor="end">{n}</text>
      </g>)}
      {[0,4,8,12,16].map(n=><g key={n}>
        <path d={"M"+X(n)+" 56V267"} className={s.grid}/>
        <text x={X(n)} y="290" textAnchor="middle">{n}</text>
      </g>)}
      <path d="M50 43V267H401" className={s.axis}/>
      <line x1={X(0)} y1={Y(16*k)} x2={X(16)} y2={Y(16*k+32)} className={s.line}/>
      <circle cx={X(0)} cy={Y(16*k)} r="5" fill="var(--page)" stroke="currentColor" strokeWidth="2"/>
      <path d={"M50 "+Y(perimeter)+"H"+X(x)+"V267"} className={s.guide}/>
      <circle cx={X(x)} cy={Y(perimeter)} r="7" className={s.point}/>
      <text x="220" y="320" textAnchor="middle">Wall length (cm)</text>
    </svg>:<svg viewBox="0 0 440 306" role="img" aria-label={"Two walls "+x+" cm each, two roof edges "+side+" cm each, base "+base+" cm."}>
      <path d={"M"+l+" "+y+"L220 "+top+"L"+r+" "+y+"M"+l+" 254H"+r} className={s.line}/>
      <path d={"M"+l+" "+y+"V254M"+r+" "+y+"V254"} className={highlight?s.span:s.line}/>
      <text x="220" y="281" textAnchor="middle">{base} cm</text>
      <text x={l-10} y={(y+254)/2+6} textAnchor="end">{x} cm</text>
      <text x={r+10} y={(y+254)/2+6}>{x} cm</text>
      <text x={(l+220)/2-12} y={(top+y)/2-4} textAnchor="end">{side} cm</text>
      <text x={(r+220)/2+12} y={(top+y)/2-4}>{side} cm</text>
    </svg>}
    <p>{graph?"The open point is a limiting value. Each wall must have positive length.":"Only the walls change as x moves."}</p>
    {graph===0&&<button type="button" aria-pressed={!!highlight} onClick={()=>change(2,1-highlight)}>Highlight walls</button>}
    <button type="button" onClick={()=>change(3,1-graph)}>{graph?"View frame":"View graph"}</button>
  </div>;
}
