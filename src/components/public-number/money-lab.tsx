import type {ActivityProps} from "@/lib/public-activities";
import {cents,convert,counter,packs,receipt,transfer,type MoneyModel} from "@/lib/public-money-tools";
import s from "./money-lab.module.css";

function Bars({labels,values,cap=0}:{labels:string[];values:number[];cap?:number}){
  const scale=442/Math.max(...values,cap);
  return <svg viewBox="0 0 510 196" role="img" aria-label={labels.map((l,i)=>l+" "+cents(values[i])).join(", ")+(cap?", fee "+cents(cap-values[1]):"")}>
    {values.map((value,i)=><g key={i} transform={"translate(32 "+(i*92)+")"}>
      <text x="0" y="32">{labels[i]}</text>
      <rect width={442} y="46" height="34" className={s.base}/>
      <rect width={scale*value} y="46" height="34" className={i?s.second:s.first}/>
      {i===1&&cap>value&&<rect x={scale*value} width={scale*(cap-value)} y="46" height="34" className={s.fee}/>}
    </g>)}
  </svg>;
}
const quote=(m:number)=>(m/1000).toFixed(3);
export default function MoneyLab({model,values,change}:ActivityProps<MoneyModel>){
  const [a,b,c,d]=values;
  const swap=(k:number,x:string,y:string)=><button type="button" aria-pressed={!!values[k]} onClick={()=>change(k,1-values[k])}>{values[k]?y:x}</button>;
  const pair=(lo:number,hi:number,label:string)=><>
    <button type="button" disabled={a<=lo} onClick={()=>change(0,a-1)}>−1 {label}</button>
    <button type="button" disabled={a>=hi} onClick={()=>change(0,a+1)}>+1 {label}</button>
  </>;
  if(model==="cashTill"){
    const r=receipt(values);
    return <div className={s.lab}>
      <table><caption>Order summary</caption><tbody>
        <tr><th scope="row">Goods</th><td>{a} × ${cents(b)}</td></tr>
        <tr><th scope="row">Delivery</th><td>${cents(c)}</td></tr>
        <tr><th scope="row">Paid</th><td>${d}.00</td></tr>
      </tbody></table>
      <Bars labels={["Bill","Payment"]} values={[r.total,d*100]}/>
      {pair(1,30,"item")}
      <button type="button" onClick={()=>change(2,0)} disabled={c===0}>Free delivery</button>
    </div>;
  }
  if(model==="cashPack"){
    const p=packs(values),cols=Math.max(1,Math.floor(24/b)),rows=Math.ceil(p.count/cols);
    return <div className={s.lab}>
      <p>Need {a} · {b} per pack · ${cents(c)} each pack</p>
      <svg viewBox={"0 0 510 "+(rows*31+22)} role="img" aria-label={p.count+" packs of "+b+(d?", "+p.left+" spare items":"")}>
        {Array.from({length:p.count},(_,i)=><g key={i} transform={"translate("+(8+i%cols*494/cols)+" "+(8+Math.floor(i/cols)*31)+")"}>
          <rect className={s.wrap} width={b*20-1} height="26" rx="3"/>
          {Array.from({length:b},(_,j)=><rect key={j} x={3+j*20} y="4" width="13" height="18" className={d&&i*b+j>=a?s.spare:s.first}/>)}
        </g>)}
      </svg>
      {!!d&&<p>Outlined cells · spare items</p>}
      {pair(1,100,"item")}{swap(3,"Show spare","Hide spare")}
    </div>;
  }
  if(model==="cashDesk"){
    const p=counter(values);
    return <div className={s.lab}>
      <p>Exchange {a} A · fee shown by the outline</p>
      <Bars labels={["S · "+cents(b)+" B per A","T · "+cents(c)+" B per A, fee "+cents(d)+" B"]} values={[p.s,p.v]} cap={a*c}/>
      {pair(10,400,"A")}
      <button type="button" disabled={!d} onClick={()=>change(3,0)}>Remove fee</button>
    </div>;
  }
  const chain=model==="cashChain",r=convert(values),p=chain?transfer(values):null;
  const start=chain?"A":r.from,finish=chain?"C":r.to;
  const rateText=chain?"× "+quote(b)+" then × "+quote(c):(c?"÷ ":"× ")+quote(b);
  return <div className={s.lab}>
    <p>1 A = {quote(b)} B{chain&&" · 1 B = "+quote(c)+" C"}</p>
    <svg viewBox="0 0 510 174" role="img" aria-label={cents(a)+" "+start+" to "+finish+" using "+rateText}>
      <text x="255" y="35" textAnchor="middle">{rateText}</text>
      <rect x="15" y="62" width="175" height="76" rx="12" className={s.wrap}/>
      <rect x="320" y="62" width="175" height="76" rx="12" className={s.wrap}/>
      <text x="102" y="108" textAnchor="middle">{cents(a)} {start}</text>
      <text x="407" y="108" textAnchor="middle">? {finish}</text>
      <path className={s.arrow} d="M202 100H307m-14 -13 14 13 -14 13"/>
    </svg>
    {p?<><p>{d?"Cash payment · "+cents(p.middle)+" B":"Carry the full value in B"}</p>
      {pair(1,99999,"cent")}{swap(3,"Pay in B","Keep precision")}</>:swap(2,"Start with B","Start with A")}
  </div>;
}
