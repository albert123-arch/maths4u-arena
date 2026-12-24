import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {areaParts,factorPairs,pairedProduct,type ScaledProductsModel} from "@/lib/public-s8-multiplying-decimals-tools";
import {placeMove} from "@/lib/public-s8-multiplying-and-dividing-by-tenths-and-hundredths-tools";
import {decimalString} from "@/lib/public-rounding-tools";

export default function ScaledProductsLab({model,values:v,change}:ActivityProps<ScaledProductsModel>){
  const [a,p,b,q,show]=v;
  if(model==="s8FactorWeb"){
    const rows=factorPairs(v),target=placeMove(a*p,b);
    return <div className={s.lab}>
      <svg viewBox="0 0 350 225" role="img" aria-label={"Target "+target+". Pair "+q+" starts with "+rows[q-1][0]+(show?". Partner "+rows[q-1][1]:"")}>
        {rows.map(([x,y],i)=><g key={i}>
          <path d={"M60 112L139 "+(22+i*45)} className={q===i+1?s.line:s.grid}/>
          <rect x="139" y={4+i*45} width="206" height="36" rx="5" fill="var(--jade)" fillOpacity={q===i+1 ? .22 : .05} stroke="currentColor"/>
          <text x="242" y={28+i*45} textAnchor="middle">{x} × {show&&q===i+1?y:"?"}</text>
        </g>)}
        <circle cx="57" cy="112" r="49" stroke="currentColor" fill="var(--page)"/>
        <text x="57" y="118" textAnchor="middle">{target}</text>
      </svg>
      <button type="button" onClick={()=>change(3,q%5+1)}>Next pair</button>
      <button type="button" onClick={()=>change(4,1-show)}>{show?"Cover partner":"Reveal partner"}</button>
    </div>;
  }
  if(model==="s8DecArea"){
    const g=areaParts(v),scale=Math.min(300/a,150/p);
    return <div className={s.lab}>
      <p>{decimalString(a,1)} × {decimalString(p,1)}</p>
      <svg viewBox="0 0 338 184" role="img" aria-label={"Rectangle split at "+g.w[0]/10+" horizontally and "+g.h[0]/10+" vertically. "+b+" regions revealed."}>
        {g.parts.map((_,i)=><rect key={i} x={18+(i%2)*g.w[0]*scale} y={15+Math.floor(i/2)*g.h[0]*scale} width={g.w[i%2]*scale} height={g.h[Math.floor(i/2)]*scale}
          stroke="currentColor" fill={i%3===0?"var(--jade)":"var(--copper)"} fillOpacity={i<b ? .45 : .05}/>)}
      </svg>
      <table><caption>Products in square units</caption>
        <thead><tr><th scope="col">×</th>{g.w.map((n,i)=><th key={i} scope="col">{n/10}</th>)}</tr></thead>
        <tbody>{g.h.map((h,i)=><tr key={i}><th scope="row">{h/10}</th>{g.w.map((_,j)=>{
          const index=i*2+j;
          return <td key={j}>{index<b?decimalString(g.parts[index],2):"?"}</td>;
        })}</tr>)}</tbody>
      </table>
      <button type="button" onClick={()=>change(2,(b+1)%5)}>{b===4?"Clear grid":"Reveal next product"}</button>
    </div>;
  }
  const r=pairedProduct(v);
  return <div className={s.lab}>
    <svg viewBox="0 0 352 170" role="img" aria-label={r.x+" times "+r.y+". Scale by "+10**p+" and "+10**q+" to reach integers."}>
      {[r.x,r.y].map((n,i)=><g key={i} transform={"translate("+(i?257:89)+" 0)"}>
        <text textAnchor="middle" y="24">{n}</text>
        <path d="M0 38v39m-6 -7l6 7l6 -7" className={s.line}/>
        <text x="10" y="61">× {10**(i?q:p)}</text>
        <text y="104" textAnchor="middle">{i?b:a}</text>
      </g>)}
      {[24,104].map(y=><text key={y} x="174" y={y} textAnchor="middle">×</text>)}
      <text x="174" y="145" textAnchor="middle">{show===2?r.whole+" ÷ "+10**r.places+" = "+r.exact:"Predict the product"}</text>
    </svg>
    <table><caption>Round each factor to one figure</caption>
      <thead><tr><th scope="col">Calculation</th><th scope="col">Estimate</th><th scope="col">Answer</th></tr></thead>
      <tbody><tr><td>{r.x} × {r.y}</td><td>{show?r.estimate:"?"}</td><td>{show===2?r.exact:"?"}</td></tr></tbody>
    </table>
    {!!show&&<p>{r.left} × {r.right} = {r.estimate}</p>}
    <button type="button" onClick={()=>change(4,(show+1)%3)}>{["Show estimate","Show exact result","Cover results"][show]}</button>
    <button type="button" disabled={!a} onClick={()=>change(0,-a)}>Change first sign</button>
  </div>;
}
