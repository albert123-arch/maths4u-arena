import type {ActivityProps} from "@/lib/public-activities";
import {batches,five,paired,readings,trials,twins,type BoxplotsModel} from "@/lib/public-boxplots-tools";
import s from "./boxplots-lab.module.css";

export default function BoxplotsLab({model,values:[i,j,k],change}:ActivityProps<BoxplotsModel>){
  const build=model==="bpBuild",probe=model==="bpProbe",pair=model==="bpPair",limit=model==="bpStandard",twin=model==="bpTwin";
  const record=readings[probe?i-1:0],both=paired[pair?i-1:0];
  const xs=build?batches[i-1]:limit?trials[j]:twin?twins[i]:[];
  const data=build||twin&&j||limit&&k?xs:[];
  const rows=pair?[both.a,both.b]:[probe?record.box:five(xs)];
  const stage=build?j:3,guides=pair?j:probe||build?k:0;
  const origin=probe?record.start:0,step=probe?record.step:1,divisions=limit?20:30;
  const x=(n:number)=>56+438*(n-origin)/(step*divisions);
  const axis=pair?216:build||data.length?214:128;
  const label=pair?both.label:probe?record.label:build?"Mass (g)":limit?"Job time (min)":"Score (points)";
  const marker=limit?i:origin+j*step;
  const stages=["Raw data","Median","Box","Whiskers"];
  const describe=rows.map((r,index)=>stage===0?"":stage===1?"Median "+r[2]:stage===2?"Quartiles "+r.slice(1,4).join(", "):(pair?(index?"B: ":"A: "):"")+"Five numbers "+r.join(", ")).join(". ");
  const toggle=(n:number,v:number,a:string,b:string)=><button type="button" aria-pressed={!!v} onClick={()=>change(n,1-v)}>{v?b:a}</button>;
  return <div className={s.lab}>
    <p>{label}{build?" · "+stages[stage]:limit?" · limit "+i:probe?" · ruler "+marker:twin?" · sample "+(i+1):""}</p>
    <svg viewBox={"0 0 520 "+(axis+54)} role="img" aria-label={[label,describe,data.length?"Values "+data.join(", "):"",limit||probe?"Marker "+marker:""].filter(Boolean).join(". ")}>
      <path className={s.line} d={"M56 "+axis+"h438"}/>
      {Array.from({length:divisions+1},(_,n)=>{
        const v=origin+n*step,major=n%5===0;
        return <g key={n} transform={"translate("+x(v)+" "+axis+")"}>
          <path className={s.line} d={major?"M0 -6v19":"M0 0v7"}/>
          {major&&<text y="40">{v}</text>}
        </g>;
      })}
      {(probe||limit)&&<path className={s.ruler} d={"M"+x(marker)+" 9V"+axis}/>}
      {rows.map((r,n)=>{
        const [lo,a,m,b,hi]=r.map(x),y=55+92*n;
        return <g key={n}>
          {pair&&<text x="21" y={y+8}>{n?"B":"A"}</text>}
          {!!guides&&r.map((v,p)=>Math.abs(p-2)<stage&&<path key={p} className={s.guide} d={"M"+x(v)+" "+(y+26)+"V"+axis}/>)}
          {stage===3&&<path className={s.line} d={"M"+lo+" "+(y-21)+"v42m0 -21H"+a+" M"+hi+" "+(y-21)+"v42m0 -21H"+b}/>}
          {stage>=2&&<rect x={a} y={y-28} width={b-a} height="56" className={pair&&k?s.emphasis:s.box}/>}
          {stage>=1&&<path className={s.centre} d={"M"+m+" "+(y-28)+"v56"}/>}
        </g>;
      })}
      {data.map((v,p)=><circle key={p} className={limit&&v>i?s.miss:s.dot} cx={x(v)} cy={187-18*data.slice(0,p).filter(t=>t===v).length} r="6.4"/>)}
    </svg>
    {data.length>0&&<p>Values · {data.join(", ")}</p>}
    {build&&<button type="button" onClick={()=>change(1,(j+1)%4)}>{["Add median","Add box","Add whiskers","Start again"][j]}</button>}
    {probe&&<>
      <button type="button" disabled={!j} onClick={()=>change(1,j-1)}>One tick left</button>
      <button type="button" disabled={j===30} onClick={()=>change(1,j+1)}>One tick right</button>
    </>}
    {pair&&toggle(2,k,"Emphasise boxes","Normal boxes")}
    {(probe||build||pair)&&toggle(pair?1:2,guides,"Show guides","Hide guides")}
    {twin&&toggle(0,i,"Sample 2","Sample 1")}
    {limit&&toggle(1,j,"Run 2","Run 1")}
    {(limit||twin)&&toggle(limit?2:1,limit?k:j,"Show data","Hide data")}
    {(probe||build||pair)&&<button type="button" onClick={()=>change(0,i%3+1)}>Next {probe?"plot":build?"batch":"pair"}</button>}
  </div>;
}
