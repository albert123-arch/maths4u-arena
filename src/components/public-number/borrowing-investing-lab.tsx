import type {ActivityProps} from "@/lib/public-activities";
import {simpleCents,instalments,growth,concise,type BorrowingModel} from "@/lib/public-borrowing-investing-tools";
import {dollars} from "@/lib/public-earning-money-tools";
import s from "./borrowing-investing-lab.module.css";

type Props=ActivityProps<BorrowingModel>;
function Toggle({values,change,children}:Props&{children:string}){
  const i=values.length-1;
  return <button type="button" aria-pressed={!!values[i]} onClick={()=>change(i,1-values[i])}>{children}</button>;
}
function Simple(props:Props){
  const {values:v,change}=props,[principal,rate,n,compare]=v;
  const i=simpleCents(v),year=simpleCents([principal,rate,12]),k=355/Math.max(1,n,compare?12:0);
  return <>
    <p>Simple rate {rate}% per year on {dollars(100*principal)}</p>
    <svg viewBox={"0 0 410 "+(compare?156:85)} role="img" aria-label={"Term "+n+" months, earning "+dollars(i)+(compare?". One year earns "+dollars(year):"")}>
      {(compare?[n,12]:[n]).map((m,j)=><g key={j} transform={"translate(22 "+j*72+")"}>
        <text x="0" y="27">{m} months · {dollars(j?year:i)} interest</text>
        <rect x="0" y="39" height="24" width={k*m} className={j?s.warm:s.cool}/>
        {Array.from({length:Math.ceil(m/12)},(_,a)=><line key={a} x1={k*12*a} y1="36" x2={k*12*a} y2="66" className={s.axis}/>)}
      </g>)}
    </svg>
    {[6,12,18].map(m=><button type="button" key={m} onClick={()=>change(2,m)}>{m} months</button>)}
    <Toggle {...props}>Compare one year</Toggle>
  </>;
}
function Hire(props:Props){
  const {values:v,change}=props,p=instalments(v),k=372/Math.max(p.cash,p.total);
  return <>
    <svg viewBox="0 0 410 170" role="img" aria-label={"Cash "+dollars(p.cash)+". Deposit "+dollars(p.upfront)+", payments "+dollars(p.paid)+", fee "+dollars(p.final)}>
      <text x="18" y="30">Cash {dollars(p.cash)}</text>
      <rect x="18" y="43" width={p.cash*k} height="27" fill="currentColor"/>
      <text x="18" y="109">Plan · {v[2]} × {dollars(v[3])} + deposit + fee</text>
      <g transform="translate(18 123)">
        <rect width={p.upfront*k} height="27" className={s.warm}/>
        <rect x={p.upfront*k} width={p.paid*k} height="27" className={s.cool}/>
        {Array.from({length:v[2]-1},(_,i)=><path key={i} className={s.divider} d={"M"+(p.upfront+(i+1)*v[3])*k+" 0v27"}/>)}
        <rect x={(p.upfront+p.paid)*k} width={p.final*k} height="27" fill="currentColor"/>
      </g>
    </svg>
    <button type="button" onClick={()=>change(2,v[2]+1)} disabled={v[2]===60}>One more payment</button>
    <Toggle {...props}>Itemise</Toggle>
    {!!v[5]&&<table><caption>Payment plan</caption><tbody>
      {([["Deposit",p.upfront],["Instalments",p.paid],["Final fee",p.final],["Total",p.total]] as const).map(([key,val])=>
        <tr key={key}><th scope="row">{key}</th><td>{dollars(val)}</td></tr>)}
    </tbody></table>}
  </>;
}
function Curve(props:Props){
  const {values:v,model,change}=props,double=model==="fiDouble",[start,rate,period,show]=v;
  const {at,value,previous}=growth(v,double),end=Math.min(12,Math.max(5,period+2));
  const max=Math.max(start,at(end)),X=(n:number)=>106+309*n/end,Y=(n:number)=>222-176*at(n)/max;
  const points=Array.from({length:end*20+1},(_,i)=>X(i/20)+","+Y(i/20)).join(" ");
  const x=X(period),y=Y(period);
  return <>
    <p>Start {start} · {double?"double every "+rate+" steps":rate+"% per period"}</p>
    <svg viewBox="0 0 445 272" role="img" aria-label={"Starting value "+start+". At step "+period+" the value is about "+concise(value)+". Step numbers run from zero to "+end+"."}>
      {[0,1,2,3,4].map(i=><g key={i}>
        <path className={s.grid} d={"M106 "+(222-i*44)+"H415"}/>
        <text x="97" y={228-i*44} textAnchor="end">{Number((max*i/4).toPrecision(4))}</text>
      </g>)}
      <path className={s.axis} d="M106 32V222H425"/>
      <polyline points={points} className={s.curve}/>
      {Array.from({length:end+1},(_,j)=><g key={j}>
        {(!double||!!show&&j%rate===0)&&<circle cx={X(j)} cy={Y(j)} r={double?5:3} className={s.cool}/>}
        {(end<=9||j%2===0||j===end)&&<text x={X(j)} y="248" textAnchor="middle">{j}</text>}
      </g>)}
      {!!show&&<path className={s.guide} d={"M106 "+y+"H"+x+"V222"}/>}
      <circle cx={x} cy={y} r="6" className={s.warm}/>
      <text x="106" y="20">Value</text><text x="420" y="269" textAnchor="end">Step</text>
    </svg>
    <button type="button" onClick={()=>change(2,period-1)} disabled={!period}>Step back</button>
    <button type="button" onClick={()=>change(2,period+1)} disabled={period===12}>Step forward</button>
    <Toggle {...props}>{double?"Mark doublings":"Read the curve"}</Toggle>
    {!!show&&<p aria-live="polite">{period>0?"Previous ≈ "+concise(previous)+" · ":""}Step {period} ≈ {concise(value)}</p>}
  </>;
}

export default function BorrowingLab(props:Props){
  const View=props.model==="fiSimple"?Simple:props.model==="fiHire"?Hire:Curve;
  return <div className={s.lab}><View {...props}/></div>;
}
