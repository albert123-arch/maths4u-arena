import type {ProofPanel} from "@/lib/public-fp1-proof";
import {valueAt} from "@/lib/public-fp1-roots";
import s from "./curve-plane.module.css";
import {copper} from "./am-vector-plane";

export function RootPlot({p}:{p:Extract<ProofPanel,{kind:"polynomial"}>}){
  const {real,coefficients}=p;
  const roots=Array.from(new Set(real)).sort((a,b)=>a-b);
  const low=Math.min(...roots,0),high=Math.max(...roots,0),span=Math.max(high-low,2);
  const pad=Math.max(.8,span/7),left=low-pad,right=high+pad;
  const X=(t:number)=>42+356*(t-left)/(right-left);
  const samples=Array.from({length:241},(_,k)=>left+(right-left)*k/240);
  const points=[...samples,...roots].sort((a,b)=>a-b).map(x=>[x,valueAt(coefficients,x)]);
  const values=points.map(([,v])=>v),min=Math.min(0,...values),max=Math.max(0,...values);
  const Y=(v:number)=>248-180*(v-min)/(max-min||1);
  return <>
    <path d={"M26 "+Y(0)+"H413M"+X(0)+" 51V264"} className={s.axis}/>
    <text x="421" y={Y(0)+6}>x</text><text x={X(0)} y="46">y</text>
    <polyline points={points.map(([x,y])=>X(x)+","+Y(y)).join(" ")} className={s.line}/>
    {roots.map((r,i)=>{
      const x=X(r),y=Y(0),count=real.filter(v=>v===r).length;
      const label=roots.some((z,h)=>h!==i&&Math.abs(X(z)-x)<42)&&i%2?314:286;
      return <g key={r} data-real-zero={r} data-multiplicity={count}>
        <path d={"M"+x+" "+(y+9)+"V"+(label-18)} className={s.grid}/>
        <circle cx={x} cy={y} r="6" className={s.point}/>
        {count>1&&<circle cx={x} cy={y} r="10" fill="none" stroke={copper} strokeWidth="2"/>}
        <text x={x} y={label}>{r}</text>
      </g>;
    })}
    {!roots.length&&<text x="220" y="301">No real roots</text>}
  </>;
}
