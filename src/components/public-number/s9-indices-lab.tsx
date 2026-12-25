import type {ActivityProps} from "@/lib/public-activities";
import {exactPower9,powerBox9,signedLaw9,type StageNineIndicesModel} from "@/lib/public-s9-indices-tools";
import {boxMesh} from "@/lib/public-solid-view";
import {SolidTurn} from "./solid-turn";
import s from "./curve-plane.module.css";

export default function StageNineIndicesLab({model,values:v,change}:ActivityProps<StageNineIndicesModel>){
  const [b,m,n,op,show,turn]=v;
  if(model==="s9PowerBox"){
    const {size:[w,d,h]}=powerBox9(v),k=Math.min(315/w,178/d);
    const label="Width "+exactPower9(b,m)+" · depth "+exactPower9(b,n)+(show?" · height "+exactPower9(b,op):"");
    return <div className={s.lab}>
      <p>{label}</p>
      {show?<SolidTurn mesh={boxMesh(w,h,d)} turn={turn} rotate={a=>change(5,a)} label={"Cuboid · "+label}/>
        :<svg role="img" viewBox="0 0 440 220" aria-label={"Rectangle · "+label}>
          <rect x={220-k*w/2} width={k*w} y={110-k*d/2} height={k*d} fill="var(--jade)" fillOpacity=".32" stroke="currentColor" strokeWidth="2"/>
        </svg>}
      <button type="button" onClick={()=>change(4,1-show)}>{show?"Show base":"Show cuboid"}</button>
    </div>;
  }
  if(model==="s9PowerTrail"){
    const rows=Array.from({length:5},(_,i)=>m-2+i);
    const y=(e:number)=>204-165*b**(e-m-2);
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 450 268" aria-label={"Five powers of "+b+" centred on index "+m}>
        {n?<><path d="M103 30V204H425" className={s.axis}/>
          <text x="95" y="44" textAnchor="end" style={{fontSize:14}}>{exactPower9(b,m+2)}</text>
          <text x="94" y="210" textAnchor="end">0</text>
          <path d="M103 39H420" className={s.grid}/>
          {rows.map((e,i)=><g key={e}><circle cx={121+73*i} cy={y(e)} r="6" className={i===2?s.point:s.partner}/>
            <text x={121+i*73} y="231" textAnchor="middle">{e}</text></g>)}
          <text x="260" y="258" textAnchor="middle">Index</text></>
          :rows.map((e,i)=><g key={e} transform={"translate(10 "+(30+i*51)+")"}>
            {i===2&&<rect x="0" y="-22" width="425" height="42" fill="var(--jade)" fillOpacity=".2"/>}
            <text x="28" y="6">{b}<tspan dy="-9" style={{fontSize:13}}>{e}</tspan></text>
            <text x="400" y="6" textAnchor="end">{i===2&&!op?"?":exactPower9(b,e)}</text>
            {i<4&&<text x="134" y="29">↓ ×{b} · ↑ ÷{b}</text>}
          </g>)}
      </svg>
      <button type="button" onClick={()=>change(1,m-1)} disabled={m===-5}>Step back</button>
      <button type="button" onClick={()=>change(1,m+1)} disabled={m===5}>Step forward</button>
      <button type="button" aria-pressed={!!n} onClick={()=>change(2,1-n)}>Plot powers</button>
      <button type="button" onClick={()=>change(3,1-op)}>{op?"Cover value":"Reveal value"}</button>
      {!!op&&<p>{b}<sup>{m}</sup> = {exactPower9(b,m)}</p>}
    </div>;
  }
  const split=model==="s9SplitPower",start=split?n:m,other=split?(op?n-m:m-n):n;
  const {index,value}=signedLaw9([b,start,other,op]);
  const extent=Math.max(5,Math.abs(start),Math.abs(index)),x=(i:number)=>225+182*i/extent;
  return <div className={s.lab}>
    <p>{op===2?"(":""}{b}<sup>{start}</sup>
      {op===2?<>)<sup>{other}</sup></>:<>{op?" ÷ ":" × "}{b}<sup>{split&&!show?"?":other}</sup></>}
      {" = "}{b}<sup>{split||show?index:"?"}</sup>
    </p>
    <svg role="img" viewBox="0 0 450 180" aria-label={"Index scale, starting at "+start+(show||split?", ending at "+index:"")}>
      <path d="M30 98H420" className={s.axis}/>
      {[-extent,0,extent].map(i=><g key={i}>
        <path d={"M"+x(i)+" 93v11"} className={s.axis}/>
        <text x={x(i)} y="165" textAnchor="middle">{i}</text>
      </g>)}
      <circle cx={x(start)} cy="98" r="7" className={s.partner}/>
      <text x={x(start)} y="75" textAnchor="middle">{start}</text>
      {(!!show||split)&&<>
        <line x1={x(start)} x2={x(index)} y1="98" y2="98" className={s.span}/>
        <circle cx={x(index)} cy="98" r="5" className={s.point}/>
        <text x={x(index)} y="128" textAnchor="middle">{index}</text>
      </>}
      <text x="225" y="28" textAnchor="middle">{op===2?"Multiply the indices":op?"Subtract the second index":"Add the indices"}</text>
    </svg>
    <button type="button" onClick={()=>change(3,(op+1)%(split?2:3))}>Change operation</button>
    <button type="button" aria-pressed={!!show} onClick={()=>change(4,1-show)}>Reveal match</button>
    {!!show&&<p>Value {value}</p>}
  </div>;
}
