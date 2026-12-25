import type {ActivityProps} from "@/lib/public-activities";
import {tokenTree9,splitTree9,wheels9,type Combined9Model} from "@/lib/public-s9-independent-and-combined-events-tools";
import {value} from "@/lib/public-fractions-tools";
import s from "./curve-plane.module.css";

function Wheel({marked,total,landed}:{marked:number;total:number;landed:number}){
  const at=(i:number,r:number)=>[r*Math.sin(2*Math.PI*i/total),-r*Math.cos(2*Math.PI*i/total)];
  return <>
    {Array.from({length:total},(_,i)=><g key={i}>
      <path d={"M0 0L"+at(i,83)+"A83 83 0 0 1 "+at(i+1,83)+"Z"} stroke="currentColor" fill={i<marked?"var(--jade)":"none"} fillOpacity=".24"/>
      {i<marked&&<circle cx={at(i+.5,67)[0]} cy={at(i+.5,67)[1]} r="4" fill="currentColor"/>}
    </g>)}
    {landed>=0&&<path className={s.span} d={"M0 0L"+at(landed+.5,55)}/>}
    <circle r="5" className={s.point}/>
    <text textAnchor="middle" y="106">{marked} of {total} marked</text>
  </>;
}
export default function Combined9Lab({model,values:v,change}:ActivityProps<Combined9Model>){
  if(model==="s9TwinSpins"){
    const [a,b,c,d,t]=v,{i,j,report}=wheels9(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 416 216" role="img" aria-label={"Marked sectors "+a+" of "+(a+b)+" and "+c+" of "+(c+d)+(t?". Last pair "+(i<a?"marked":"plain")+" and "+(j<c?"marked":"plain"):"")}>
        <g transform="translate(104 94)"><Wheel marked={a} total={a+b} landed={t?i:-1}/></g>
        <g transform="translate(312 94)"><Wheel marked={c} total={c+d} landed={t?j:-1}/></g>
      </svg>
      <button type="button" disabled={t===500} onClick={()=>change(4,t+1)}>Spin once</button>
      <button type="button" disabled={t===500} onClick={()=>change(4,Math.min(t+50,500))}>Add 50 trials</button>
      <button type="button" onClick={()=>change(4,0)}>Clear trials</button>
      <p>{t?report:"Predict the chance of exactly one marked sector."}</p>
    </div>;
  }
  const bag=model==="s9TokenTree",sample=bag?tokenTree9(v):null,split=bag?null:splitTree9(v);
  const branches=sample?.counts.length??2,step=branches===3?49:69,H=step*branches**2;
  const y=(i:number)=>step*(i+.5),mid=(i:number)=>step*branches*(i+.5);
  const field=bag?6:4,shown=!!v[field];
  const leaves=sample?.paths??split!.weights.map((w,k)=>{
    const p=k<2?v[1]:v[2];
    return {i:Math.floor(k/2),j:k%2,first:(k<2?v[0]:100-v[0])+"%",second:(k%2?100-p:p)+"%",prob:value(w,10000),
      chosen:(v[3]<=4?k===v[3]-1:v[3]===5?k%2===0:v[3]===6?k===1||k===2:k!==3),word:split!.names[k]};
  });
  const active=leaves.filter(p=>p.chosen),describe=(p:typeof leaves[number])=>p.word+" · "+p.first+" × "+p.second+(shown?" = "+p.prob:"");
  const report=sample?.report??split!.report;
  return <div className={s.lab}>
    <p>{sample?(v[3]?"With replacement":"Without replacement")+" · "+sample.label:split!.event}</p>
    <svg viewBox={"0 0 444 "+H} role="img" aria-label={active.map(describe).join(". ")}>
      {Array.from({length:branches},(_,i)=><g key={i}>
        <path d={"M8 "+H/2+"L90 "+mid(i)} className={active.some(p=>p.i===i)?s.line:s.grid}/>
        <text x="95" y={mid(i)+5}>{bag?"ABC"[i]:i?"No A":"A"} {leaves[i*branches].first}</text>
      </g>)}
      {leaves.map((p,k)=><g key={k}>
        <path d={"M190 "+mid(p.i)+"L268 "+y(k)} className={p.chosen?s.span:s.grid}/>
        <text x="274" y={y(k)+5}>{bag?"ABC"[p.j]:p.j?"No B":"B"} {p.second}</text>
        {shown&&<text textAnchor="end" x="438" y={y(k)+5}>{p.prob}</text>}
      </g>)}
    </svg>
    {sample?<><button type="button" onClick={()=>change(3,1-v[3])}>{v[3]?"Keep first item":"Return first item"}</button>
      <button type="button" onClick={()=>change(4,(v[4]+1)%6)}>Next event</button>
      <p>Available choices · first {sample.n} · second {sample.next}</p></>:<button type="button" onClick={()=>change(2,v[1])}>Link second chances</button>}
    <button type="button" aria-pressed={shown} onClick={()=>change(field,1-v[field])}>Show products</button>
    {active.map(p=><p key={p.word}>{describe(p)}</p>)}
    {shown&&<p>{report}</p>}
  </div>;
}
