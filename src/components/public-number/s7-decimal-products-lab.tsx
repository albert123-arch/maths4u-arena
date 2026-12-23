import type {ActivityProps} from "@/lib/public-activities";
import {productPair,multiplicationGrid,packCost,type DecimalProductsModel} from "@/lib/public-s7-decimal-products-tools";
import {decimalString} from "@/lib/public-rounding-tools";
import {money} from "@/lib/public-s7-rounding-readings-tools";
import s from "./curve-plane.module.css";

export default function DecimalProductsLab({model,values:v,change}:ActivityProps<DecimalProductsModel>){
  const [d,p,n,stage]=v;
  if(model==="s7KitOrder"){
    const {count}=packCost(v),step=Math.min(24,210/d);
    return <div className={s.lab}>
      <p>{d} teams · {p} each · {stage} spare · {money(n)} per kit</p>
      <svg viewBox={"0 0 367 "+(d*step+90)} role="img" aria-label={d+" teams of "+p+" kits plus "+stage+" spares. "+count+" kits in all."}>
        {Array.from({length:d},(_,i)=><g key={i} transform={"translate(0 "+(4+i*step)+")"}>
          <text x="32" y={step-3} textAnchor="end" style={{fontSize:15}}>{i+1}</text>
          {Array.from({length:p},(_,j)=><rect key={j} x={48+j*25} y="2" width="19" height={step-6} rx="2" className={s.line}/>)}
        </g>)}
        <text x="76" y={d*step+37} textAnchor="end">Spare</text>
        {Array.from({length:stage},(_,j)=><rect key={j} x={90+j*25} y={d*step+22} width="19" height="16" className={s.span}/>)}
        <text x="184" y={d*step+74} textAnchor="middle">{count} kits in all</text>
      </svg>
      <button type="button" disabled={p===12} onClick={()=>change(1,p+1)}>One more per team</button>
      <button type="button" disabled={stage===8} onClick={()=>change(3,stage+1)}>One more spare</button>
    </div>;
  }
  const {amount,integer,actual}=productPair(v);
  if(model==="s7PartsGrid"){
    const {across,down,cells}=multiplicationGrid(v);
    return <div className={s.lab}>
      <p>{amount} × {n}</p>
      <svg viewBox="0 0 398 231" role="img" aria-label={"Columns "+across.map(k=>decimalString(k,p)).join(" and ")+". Rows "+down.join(" and ")+". Products "+cells.map((c,i)=>i<stage?decimalString(c,p):"hidden").join(", ")}>
        <path d="M9 12H389V215H9ZM9 74H389M9 144H389M73 12V215M231 12V215" className={s.axis}/>
        <text x="41" y="49" textAnchor="middle">×</text>
        {across.map((k,i)=><text key={i} x={152+i*158} y="49" textAnchor="middle">{decimalString(k,p)}</text>)}
        {down.map((k,i)=><text key={i} x="41" y={116+i*70} textAnchor="middle">{k}</text>)}
        {cells.map((x,i)=><g key={i} transform={"translate("+(152+i%2*158)+" "+(109+70*Math.floor(i/2))+")"}>
          {i<stage&&<rect x="-76" y="-32" width="152" height="64" fill="var(--jade)" fillOpacity=".17"/>}
          <text x="0" y="7" textAnchor="middle" style={{fontSize:20}}>{i<stage?decimalString(x,p):"?"}</text>
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(3,0)}>Cover cells</button>
      <button type="button" disabled={stage===4} onClick={()=>change(3,stage+1)}>Next cell</button>
      <button type="button" onClick={()=>change(3,4)}>All cells</button>
    </div>;
  }
  return <div className={s.lab}>
    <svg viewBox="0 0 382 191" role="img" aria-label={d+" times "+n+" gives "+integer+". Scale the first factor and the product by dividing by "+10**p+". New product "+(stage?actual:"hidden")}>
      {[String(d),amount].map((x,i)=><g key={i}>
        <text x="66" y={35+i*136} textAnchor="middle" style={{fontSize:22}}>{x}</text>
        <text x="183" y={35+i*136} textAnchor="middle" style={{fontSize:22}}>× {n} =</text>
        <text x="308" y={35+i*136} textAnchor="middle" style={{fontSize:22}}>{i?(stage?actual:"?"):integer}</text>
      </g>)}
      {[66,308].map(x=><g key={x}>
        <path d={"M"+x+" 49v25m0 34v32l-6 -8m6 8 6-8"} className={s.line}/>
        <text x={x} y="97" textAnchor="middle">÷ {10**p}</text>
      </g>)}
    </svg>
    <button type="button" onClick={()=>change(3,1-stage)}>{stage?"Hide pair":"Show pair"}</button>
    <button type="button" onClick={()=>change(1,p%3+1)}>Change places</button>
  </div>;
}
