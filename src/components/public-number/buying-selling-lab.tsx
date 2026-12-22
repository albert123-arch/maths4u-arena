import type {ActivityProps} from "@/lib/public-activities";
import {batch,rateLabel,till,type BuyingModel} from "@/lib/public-buying-selling-tools";
import {dollars} from "@/lib/public-earning-money-tools";
import s from "./borrowing-investing-lab.module.css";

type Props=ActivityProps<BuyingModel>;
function Toggle({values,change,children}:Props&{children:string}){
  const i=values.length-1;
  return <button type="button" aria-pressed={!!values[i]} onClick={()=>change(i,1-values[i])}>{children}</button>;
}
function Trade(props:Props){
  const {values:[cost,sale,mode],change}=props,base=mode?sale:cost,scale=350/Math.max(cost,sale);
  const gap=sale-cost,kind=gap<0?"Loss":gap>0?"Profit":"No change";
  return <>
    <svg viewBox="0 0 400 172" role="img" aria-label={"Cost $"+cost+", sale $"+sale+". "+kind+" $"+Math.abs(gap)}>
      <g transform="translate(20 0)">
        <text y="24">Cost {"$"+cost}</text>
        <rect y="35" width={cost*scale} height="32" fill="currentColor"/>
        <text y="111">Sale {"$"+sale}</text>
        <rect y="122" width={sale*scale} height="32" className={s.cool}/>
        {gap!==0&&<rect x={Math.min(cost,sale)*scale} y={gap<0?35:122} width={Math.abs(gap)*scale} height="32" className={s.warm}/>}
        <path d={"M"+(base*scale)+" 29v134"} className={s.guide}/>
      </g>
    </svg>
    <button type="button" onClick={()=>change(1,cost)}>Break even</button>
    <Toggle {...props}>Use sale as base</Toggle>
    <p aria-live="polite">{kind} {"$"+Math.abs(gap)} · {rateLabel(gap,base)} of {mode?"sale":"cost"}</p>
  </>;
}
function Batch(props:Props){
  const {values:v}=props,{cost,sale,changes}=batch(v),k=132/Math.max(1,...changes.map(Math.abs));
  const labels=changes.map((g,i)=>"ABC"[i]+" "+(g<0?"−":g>0?"+":"")+"$"+Math.abs(g));
  return <>
    <svg viewBox="0 0 400 196" role="img" aria-label={"Changes from cost. "+labels.join(", ")}>
      <text x="20" y="22">Loss</text><text x="200" y="22" textAnchor="middle">0</text><text x="380" y="22" textAnchor="end">Profit</text>
      <path d="M200 30V188" stroke="currentColor" strokeWidth="2"/>
      {changes.map((g,i)=><g key={i} transform={"translate(200 "+(56+51*i)+")"}>
        <rect x={Math.min(0,g*k)} y="-14" width={Math.abs(g*k)} height="28" className={g<0?s.warm:s.cool}/>
        <text x={g<0?14:-14} y="6" textAnchor={g<0?"start":"end"}>{labels[i]}</text>
      </g>)}
    </svg>
    <Toggle {...props}>Show totals</Toggle>
    {!!v[6]&&<p aria-live="polite">Cost {"$"+cost} · receipts {"$"+sale}</p>}
  </>;
}
function Till(props:Props){
  const {values:v,change}=props,p=till(v),after=Number((p.intermediate/100).toFixed(5));
  const rows=[["Label",p.cents],["After "+v[1]+"% off",p.intermediate],["Bill",p.final]] as const;
  const amounts=[dollars(p.cents),"$"+after,dollars(p.final)];
  return <>
    <svg viewBox="0 0 400 206" role="img" aria-label={"Label "+amounts[0]+", first price "+amounts[1]+", bill "+amounts[2]}>
      {rows.map(([label,cents],i)=><g key={label} transform={"translate(18 "+i*67+")"}>
        <text y="22">{label}</text><text x="362" y="22" textAnchor="end">{amounts[i]}</text>
        <rect y="33" height="25" width="362" fill="currentColor" opacity=".15"/>
        <rect y="33" height="25" width={362*cents/p.cents} fill="currentColor" className={i?s.cool:undefined}/>
      </g>)}
    </svg>
    <button type="button" onClick={()=>change(2,0)}>Remove second cut</button>
    <Toggle {...props}>Show receipt</Toggle>
    {!!v[3]&&<table><caption>Rounded at checkout</caption><tbody>
      <tr><th scope="row">Label</th><td>{amounts[0]}</td></tr>
      <tr><th scope="row">Saving</th><td>{dollars(p.saved)}</td></tr>
      <tr><th scope="row">Pay</th><td>{amounts[2]}</td></tr>
    </tbody></table>}
  </>;
}
export default function BuyingLab(props:Props){
  const View=props.model==="bsTrade"?Trade:props.model==="bsBatch"?Batch:Till;
  return <div className={s.lab}><View {...props}/></div>;
}
