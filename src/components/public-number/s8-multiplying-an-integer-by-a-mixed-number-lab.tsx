import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {scaledParts,type ScaleMixedModel} from "@/lib/public-s8-multiplying-an-integer-by-a-mixed-number-tools";
import {mixedLabel} from "@/lib/public-s8-subtracting-mixed-numbers-tools";

export default function ScaleMixedLab({model,values:v,change}:ActivityProps<ScaleMixedModel>){
  const [n,w,p,d,show]=v,{proper,whole,units,first,estimate}=scaledParts(v);
  if(!proper)return <div className={s.lab}>
    <svg role="img" aria-label="Adjust the fractional part" viewBox="0 0 420 125">
      <text x="210" y="50" textAnchor="middle">Use a proper fractional part.</text>
      <text x="210" y="89" textAnchor="middle">Choose a numerator below {d}.</text>
    </svg>
  </div>;
  if(model==="s8WholeHit"){
    const hits=Array.from({length:Math.floor(24/first)},(_,j)=>(j+1)*first);
    return <div className={s.lab}>
      <svg role="img" aria-label={"Selected multiplier "+n+(show?". Whole products at "+hits.join(", "):". Whole products hidden.")} viewBox="0 0 420 241">
        {Array.from({length:24},(_,i)=>{
          const m=i+1,hit=show&&m%first===0;
          return <g key={m} transform={"translate("+(10+67*(i%6))+" "+(10+56*Math.floor(i/6))+")"}>
            <rect className={m===n?s.span:s.grid} x="1" y="1" width="61" height="49" rx="4"/>
            <text x="31" y="31" textAnchor="middle">{m}</text>
            {hit&&<path className={s.line} d="M15 40h32"/>}
          </g>;
        })}
      </svg>
      <p>{show?"Underlined multipliers give whole products.":"Choose a multiplier, then reveal the pattern."}</p>
      <button type="button" onClick={()=>change(4,1-show)} aria-pressed={!!show}>Whole products</button>
      <button type="button" onClick={()=>change(0,hits.find(k=>k>n)??first)}>Next whole product</button>
    </div>;
  }
  if(model==="s8StripArea"){
    const k=Math.min(385/(w+p/d),245/n),width=(w+p/d)*k,x=239-width/2,height=n*k;
    return <div className={s.lab}>
      <svg role="img" aria-label={n+" strips of width "+w+" and "+p+"/"+d+" units."} viewBox={"0 0 465 "+(height+95)}>
        <text x="239" y="26" textAnchor="middle">Width {w} + {p}/{d}</text>
        <g transform={"translate("+x+" 49)"}>
          <rect width={width} height={height} fill="var(--jade)" opacity=".35"/>
          {show===1&&<rect x={w*k} width={width-w*k} height={height} fill="var(--copper)"/>}
          {Array.from({length:n-1},(_,i)=><path key={i} className={s.grid} d={"M0 "+k*(i+1)+"h"+width}/>)}
          <rect width={width} height={height} className={s.axis}/>
          {show===1&&<path className={s.guide} d={"M"+w*k+" -9v"+(height+18)}/>}
          <text x="-13" y={height/2+5} textAnchor="end">{n}</text>
        </g>
        <text x="239" y={height+82} textAnchor="middle">Each strip is one unit high.</text>
      </svg>
      <button type="button" aria-pressed={!!show} onClick={()=>change(4,1-show)}>Split the rectangle</button>
    </div>;
  }
  const row=Math.min(31,228/n),cols=show?Math.ceil(units/d):n,dy=Math.min(31,228/cols);
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 414 306" aria-label={n+" copies of "+w+" and "+p+"/"+d+". "+(show?"Fractional pieces collected.":"One row per copy.")}>
      <text x="97" y="25" textAnchor="middle">Whole parts</text><text x="308" y="25" textAnchor="middle">Fractional parts</text>
      {Array.from({length:n},(_,i)=><rect key={i} x="14" y={40+row*i} width="166" height={row-2} fill="var(--jade)"/>)}
      {Array.from({length:cols},(_,i)=>{
        const count=show?Math.min(d,units-i*d):p;
        return <g key={i} transform={"translate(224 "+(40+dy*i)+")"}>
          <rect width={166*count/d} height={dy-2} fill="var(--copper)"/>
          <rect width="166" height={dy-2} className={s.axis}/>
          {Array.from({length:d-1},(_,j)=><path key={j} d={"M"+(166*(j+1)/d)+" 0v"+(dy-2)} stroke="currentColor" opacity=".42"/>)}
        </g>;
      })}
      <text x="97" y="295" textAnchor="middle">{n} × {w} = {whole}</text>
      <text x="308" y="295" textAnchor="middle">{show?mixedLabel(units,d):n+" × "+p+"/"+d}</text>
    </svg>
    <p>One left bar represents {w} whole {w===1?"unit":"units"}. One full right bar represents one unit.</p>
    <button type="button" onClick={()=>change(4,1-show)} aria-pressed={!!show}>Collect pieces</button>
    {show===1&&<p>Estimate after rounding · {estimate}</p>}
  </div>;
}
