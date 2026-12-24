import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {type PercentChanges8Model,compareBase,stagesOfChange,compareCharges,changeBy,tidyPercent} from "@/lib/public-s8-percentage-increases-and-decreases-tools";

function Bars({rows}:{rows:[string,number,number?][]}){
  const values=rows.flatMap(([,x,y])=>[x,y??0]),lo=Math.min(0,...values),hi=Math.max(1,...values);
  const unit=392/(hi-lo),x=(n:number)=>24+(n-lo)*unit;
  return <svg viewBox={"0 0 440 "+(76*rows.length+14)} role="img" aria-label={rows.map(([t,n])=>t+" "+tidyPercent(n)).join(". ")}>
    {rows.map(([label,num,split],i)=><g key={i} transform={"translate(0 "+76*i+")"}>
      <text x="24" y="26">{label} · {tidyPercent(num)}</text>
      <rect x={x(Math.min(0,num))} y="38" width={Math.abs(num)*unit} height="24" fill={num<0?"var(--copper)":"var(--jade)"}/>
      {split!==undefined&&<rect x={x(Math.min(split,num))} y="38" width={Math.abs(num-split)*unit} height="24" fill="var(--copper)" fillOpacity={split>num ? .38 : 1} stroke="currentColor" strokeDasharray={split>num?"3 3":"none"}/>}
      <path d={"M"+x(0)+" 32v36"} className={s.axis}/>
    </g>)}
  </svg>;
}

export default function PercentChanges8Lab({model,values:v,change}:ActivityProps<PercentChanges8Model>){
  const [a,p,q,r,k]=v;
  if(model==="s8ZoomPercent")return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 206" aria-label={p+" hundredths of one per cent selected. The whole is "+a}>
      <text x="220" y="23" textAnchor="middle">100% · {a}</text>
      <rect x="20" y="36" width="400" height="34" className={s.line}/>
      <rect x="416" y="36" width="4" height="34" fill="var(--copper)"/>
      {q===1&&<>
        <path d="M416 70L20 118M420 70V118" className={s.guide}/>
        <rect x="20" y="118" width={4*p} height="34" fill="var(--copper)"/>
        <rect x="20" y="118" width="400" height="34" className={s.axis}/>
        {Array.from({length:9},(_,i)=><path key={i} d={"M"+(60+40*i)+" 118v34"} className={s.axis}/>)}
      </>}
      <text x="220" y="187" textAnchor="middle">{p}/100 of 1% = {p/100}%</text>
    </svg>
    <button type="button" onClick={()=>change(2,1-q)}>{q?"Reduce view":"Magnify 1%"}</button>
  </div>;
  if(model==="s8ChooseBase"){
    const {first,last,diff}=compareBase(v);
    return <div className={s.lab}>
      <Bars rows={[[first?"Reference (100%)":"Reference (zero)",first],["Compared amount",last],["Signed change",diff]]}/>
      <button type="button" aria-pressed={!!q} onClick={()=>change(2,1-q)}>Reverse comparison</button>
    </div>;
  }
  if(model==="s8ChangeStrip"){
    const end=changeBy(a,p);
    return <div className={s.lab}>
      <Bars rows={[["Original",a],["New amount",end,q&&end>=0?a:undefined],["Change in units",end-a]]}/>
      <p>{100+p}% of the starting amount{p< -100?" · impossible for a mass":""}</p>
      <button type="button" aria-pressed={!!q} onClick={()=>change(2,1-q)}>Mark added or removed part</button>
      <button type="button" onClick={()=>change(1,-100)}>Reduce to zero</button>
    </div>;
  }
  if(model==="s8CompareCharges"){
    const {first,second}=compareCharges(v);
    return <div className={s.lab}>
      <Bars rows={[["List price",a],["A including fee",first,first-q],["B including fee",second,second-k]]}/>
      <p>The end sections show the fixed fees.</p>
      <button type="button" onClick={()=>change(0,Math.max(1,a-10))} disabled={a===1}>Decrease by up to 10</button>
      <button type="button" onClick={()=>change(0,Math.min(10000,a+10))} disabled={a===10000}>Increase by up to 10</button>
    </div>;
  }
  const {middle,end,added}=stagesOfChange(v);
  const rows:[string,number][]=[["Start",a],["After "+(r?q:p)+"%",middle],["Then "+(r?p:q)+"%",end]];
  if(k)rows.push(["Using the sum of the rates",added]);
  return <div className={s.lab}>
    <Bars rows={rows}/>
    <button type="button" aria-pressed={!!r} onClick={()=>change(3,1-r)}>Swap changes</button>
    <button type="button" aria-pressed={!!k} onClick={()=>change(4,1-k)}>Compare with adding rates</button>
  </div>;
}
