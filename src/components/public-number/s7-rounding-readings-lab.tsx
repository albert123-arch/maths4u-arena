import type {ActivityProps} from "@/lib/public-activities";
import {halfStep,windowTest,shareCents,money,roundDivision,type RoundingReadingsModel} from "@/lib/public-s7-rounding-readings-tools";
import s from "./curve-plane.module.css";

export default function RoundingReadingsLab({model,values:v,change}:ActivityProps<RoundingReadingsModel>){
  const [a,k,n]=v;
  if(model==="s7Bill"){
    const {amounts,nearest}=shareCents(v),paid=amounts.map(x=>n?x:nearest),total=paid.reduce((x,y)=>x+y);
    return <div className={s.lab}>
      <p>{money(a)} shared by {k} people</p>
      <svg viewBox={"0 0 384 "+(Math.ceil(k/2)*48+63)} role="img" aria-label={"Payments "+paid.map(money).join(", ")+". Total "+money(total)}>
        {paid.map((x,i)=><g key={i} transform={"translate("+(8+188*(i%2))+" "+(9+48*Math.floor(i/2))+")"}>
          <rect width="177" height="39" rx="8" className={x!==nearest?s.span:s.line}/>
          <text x="13" y="26">#{i+1}</text>
          <text x="163" y="26" textAnchor="end">{money(x)}</text>
        </g>)}
        <text x="192" y={Math.ceil(k/2)*48+38} textAnchor="middle">Paid {money(total)} · bill {money(a)}</text>
      </svg>
      <button type="button" onClick={()=>change(2,1-n)}>{n?"Equal rounded amounts":"Split exactly"}</button>
    </div>;
  }
  if(model==="s7Quotient"){
    const {rest,below,roundUp}=roundDivision(v);
    return <div className={s.lab}>
      <p>{a} ÷ {k} · {n} decimal {n===1?"place":"places"}</p>
      <svg viewBox="0 0 400 190" role="img" aria-label={"Keep "+below+" before rounding. Remainder "+rest+" out of "+k+". "+(roundUp?"Increase one unit":"Keep this value")}>
        <text x="200" y="25" textAnchor="middle">Before rounding · {below}</text>
        <text x="200" y="56" textAnchor="middle">Unused part · {rest} out of {k}</text>
        <rect x="30" y="82" width={340*rest/k} height="34" fill="var(--jade)" fillOpacity=".35"/>
        <rect x="30" y="82" width="340" height="34" className={s.axis}/>
        <path d="M200 71V128" className={s.span}/>
        <text x="200" y="150" textAnchor="middle">Halfway</text>
        <text x="200" y="181" textAnchor="middle">{roundUp?"Increase the last place":"Keep the last place"}</text>
      </svg>
      <p>{a} × {10**n} = {Math.floor(a*10**n/k)} × {k} + {rest}</p>
      <button type="button" disabled={!n} onClick={()=>change(2,n-1)}>One place less</button>
      <button type="button" disabled={n===4} onClick={()=>change(2,n+1)}>One place more</button>
    </div>;
  }
  const test=model==="s7WindowTest";
  const h=test?null:halfStep(v),w=test?windowTest(v):null;
  const left=w?.start??h!.left,right=w?.stop??h!.right,mid=w?.label??h!.middle;
  const x=test?210+n*20:110+2*n,input=w?.trial??h!.input;
  return <div className={s.lab}>
    <p>{test?"Target "+mid:"Round to "+k+" d.p."} · test {input}</p>
    <svg viewBox="0 0 420 181" role="img" aria-label={test?"From "+left+" included up to "+right+" excluded, trial "+input:"Endpoints "+left+" and "+right+" with midpoint "+mid+" and trial "+input}>
      <path d="M69 87H351" className={s.axis}/>
      <path d="M110 87H310" className={s.line}/>
      <path d="M110 78V96M210 76V103M310 78V96" className={s.axis}/>
      {test&&<>
        <circle cx="110" cy="87" r="6" fill="currentColor"/>
        <circle cx="310" cy="87" r="6" className={s.axis} style={{fill:"var(--page)"}}/>
      </>}
      <path d={"M"+x+" 70l-9 -17h18Z"} fill="var(--copper)"/>
      <text x={x} y="36" textAnchor="middle">{input}</text>
      <text x="110" y="129" textAnchor="middle">{left}</text>
      <text x="310" y="129" textAnchor="middle">{right}</text>
      <text x="210" y="168" textAnchor="middle">{test?"Target":"Halfway"} · {mid}</text>
    </svg>
    {test?<p>Solid means included. Hollow means excluded.</p>:null}
    {(test?[-5,0,5]:[49,50,51]).map((z,i)=><button type="button" key={z} aria-pressed={z===n} onClick={()=>change(2,z)}>{(test?["Low end","Centre","High end"]:["Just below","Halfway","Just above"])[i]}</button>)}
  </div>;
}
