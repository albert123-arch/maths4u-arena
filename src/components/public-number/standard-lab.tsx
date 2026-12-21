import type {ActivityProps} from "@/lib/public-activities";
import {convertExponent,metric,notation,power,shiftPoint,type StandardModel} from "@/lib/public-standard-tools";
import s from "./standard-lab.module.css";

type Props=ActivityProps<StandardModel>;
const jade="var(--jade)",copper="var(--copper)",ink="currentColor",tint="var(--tint)";
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
const display=(n:number)=>String(n).replace("-","−");
function Toggle({items,index,props:{values,change},start=0}:{items:string[];index:number;props:Props;start?:number}){
  return <div className={s.buttons}>{items.map((name,i)=><button key={name} aria-pressed={values[index]===start+i} onClick={()=>change(index,start+i)}>{name}</button>)}</div>;
}
function Columns({values:[a,m],change}:Props){
  const digits=String(Math.round(a*100));
  return <>
    <svg role="img" aria-label={notation(a,m)+". First non-zero digit in the column for "+power(m)} viewBox="0 0 520 227">
      <text x="260" y="26">Place value near the leading digit</text>
      {seq(7).map(i=>{
        const p=m+2-i;
        return <g key={i} transform={"translate("+(56+i*68)+" 60)"}>
          <text y="15" fill={i===2?jade:ink}>{power(p)}</text>
          <rect x="-31" y="29" width="62" height="56" stroke={i===2?jade:ink} strokeOpacity={i===2?1:.4} fill={i===2?tint:"none"} strokeWidth={i===2?3:1}/>
          <text y="69" fontWeight={i===2?800:500} fontSize="34">{digits[i-2]??"0"}</text>
          {p===0&&<circle cx="34" cy="82" r="5" fill={copper}/>}
        </g>;
      })}
      <text x="260" y="197" fontWeight="700" fontSize="27">{shiftPoint(a,m)}</text>
    </svg>
    <div className={s.buttons}>
      <button onClick={()=>change(1,m-1)} disabled={m<=-10}>÷ 10</button>
      <button onClick={()=>change(1,0)}>Power zero</button>
      <button onClick={()=>change(1,m+1)} disabled={m>=10}>× 10</button>
    </div>
    <p>Only seven columns are shown. The number below is the full decimal value.</p>
  </>;
}
function Balance({values:[a,m,k],change}:Props){
  return <>
    <svg role="img" aria-label={notation(a,m)+" equals "+notation(shiftPoint(a,k),m-k)} viewBox="0 0 520 231">
      <text x="260" y="30">Same value · {shiftPoint(a,m)}</text>
      <text x="135" y="82">Coefficient</text><text x="387" y="82">Exponent</text>
      {[[a,m],[shiftPoint(a,k),m-k]].map(([u,v],j)=><g key={j} transform={"translate(0 "+(98+69*j)+")"}>
        {[u,v].map((n,i)=><g key={i} transform={"translate("+(135+252*i)+" 0)"}>
          <rect x="-95" width="190" height="49" rx="8" fill={tint}/>
          <text y="33" fontSize="26" fill={i?copper:jade}>{n}</text>
        </g>)}
      </g>)}
    </svg>
    <div className={s.buttons}>
      <button disabled={k===-3} onClick={()=>change(2,k-1)}>Coefficient ÷ 10</button>
      <button disabled={k===3} onClick={()=>change(2,k+1)}>Coefficient × 10</button>
    </div>
    <button onClick={()=>change(2,0)}>Restore standard form</button>
  </>;
}
function Operation(props:Props){
  const [a,m,b,n,mode]=props.values,product=props.model==="sfProduct";
  const symbol=product?(mode?"÷":"×"):(mode?"−":"+"),shared=Math.max(m,n);
  const term=(x:number,p:number)=>product?"("+notation(x,p)+")":notation(x,p);
  const expression=term(a,m)+" "+symbol+" "+term(b,n);
  const op=mode?"−":"+",raw=mode?m-n:m+n;
  return <>
    <Toggle props={props} index={4} items={product?["Multiply","Divide"]:["Add","Subtract"]}/>
    <svg role="img" aria-label={expression} viewBox="0 0 520 241">
      <text x="260" y="29" fontSize="25">{expression}</text>
      {product?<><text x="134" y="86">Coefficients</text><text x="385" y="86">Exponents</text>
        <rect x="22" y="107" width="227" height="59" rx="8" fill={tint}/>
        <rect x="272" y="107" width="227" height="59" rx="8" fill={tint}/>
        <text x="134" y="145" fill={jade}>{a} {symbol} {b}</text>
        <text x="385" y="145" fill={copper}>{display(m)} {op} {n<0?"("+display(n)+")":n}</text>
        <text x="260" y="211">Power before adjusting · {power(raw)}</text>
      </>:<>
        <text x="260" y="81">Both in units of {power(shared)}</text>
        {[shiftPoint(a,m-shared),shiftPoint(b,n-shared)].map((x,i)=><g key={i}>
          <text x="55" y={135+52*i}>{i?symbol:""}</text>
          <text x="125" y={135+52*i} textAnchor="end">{x.split(".")[0]}</text>
          <text x="127" y={135+52*i} textAnchor="start" fontFamily="monospace">{x.includes(".")?"."+x.split(".")[1]:""}</text>
        </g>)}
        <path d="M126 103v10m0 32v20m0 30v7M38 208h443" stroke={jade} strokeDasharray="5 4" strokeWidth="2" fill="none"/>
      </>}
    </svg>
    <p>{product?"Combine the two results, then check the coefficient.":"Keep the shared power while combining the two rows. Rewrite the result if necessary."}</p>
  </>;
}
function Compare({values:[a,m,b,n],change}:Props){
  const x=(k:number)=>260+20*k;
  return <>
    <svg role="img" aria-label={"A "+notation(a,m)+". B "+notation(b,n)+". Positions show exponents only."} viewBox="0 0 520 268">
      <text x="260" y="28">A · {notation(a,m)}</text>
      <text x="260" y="253">B · {notation(b,n)}</text>
      <path d="M60 114H460" stroke={ink} strokeWidth="2"/>
      {seq(21).map(i=><g key={i}>
        <path d={"M"+x(i-10)+" 105v18"} stroke={ink} strokeWidth="2"/>
        {i%5===0&&<text x={x(i-10)} y="147">{display(i-10)}</text>}
      </g>)}
      <path d={"M"+x(m)+" 68v34m-8 -8 8 8 8 -8"} stroke={jade} strokeWidth="4" fill="none"/>
      <path d={"M"+x(n)+" 190v-31m-8 8 8 -8 8 8"} stroke={copper} strokeWidth="4" fill="none"/>
      <text x={x(m)} y="61" fill={jade}>A</text><text x={x(n)} y="213" fill={copper}>B</text>
    </svg>
    <p>The scale shows exponents only. For equal powers compare the coefficients.</p>
    <button onClick={()=>change(3,m)}>Match the powers</button>
  </>;
}
function Metric({values,change}:Props){
  const [a,m,i,j]=values,from=metric[i-1],to=metric[j-1];
  return <>
    <div className={s.units}>{["From","To"].map((label,k)=><label key={label}>{label}
      <select value={values[k+2]} onChange={e=>change(k+2,Number(e.target.value))}>
        {metric.map(({unit},index)=><option key={unit} value={index+1}>{unit}</option>)}
      </select></label>)}</div>
    <svg role="img" aria-label={"Convert "+notation(a,m)+" "+from.unit+" to "+to.unit+" using metres"} viewBox="0 0 520 236">
      <g stroke={jade} strokeWidth="3" fill="none">
        <path d="M67 49v52m-8 -8 8 8 8 -8M67 133v51m-8 -8 8 8 8 -8"/>
      </g>
      <text x="260" y="33">{notation(a,m)} {from.unit}</text>
      <text x="260" y="78" fill={copper}>Multiply by {power(from.e)}</text>
      <text x="260" y="122">{notation(a,m+from.e)} m</text>
      <text x="260" y="169" fill={copper}>Divide by {power(to.e)}</text>
      <text x="260" y="217">{notation(a,convertExponent(values))} {to.unit}</text>
    </svg>
    <p>There are {power(from.e)} metres in one {from.unit} and {power(to.e)} metres in one {to.unit}.</p>
  </>;
}
function Round(props:Props){
  const [a,m,f]=props.values,digits=String(Math.round(a*100));
  return <>
    <svg role="img" aria-label={"Keep "+f+" significant digits of "+notation(a,m)} viewBox="0 0 520 193">
      <text x="260" y="26">Read the coefficient of {power(m)}</text>
      {seq(3).map(i=><g key={i} transform={"translate("+(143+i*117)+" 51)"}>
        <rect x="-40" width="80" height="74" rx="7" fill={tint} stroke={i<f?jade:i===f?copper:ink} strokeWidth="2"/>
        <text y="51" fontSize="38">{digits[i]}</text>
        <text y="108" fill={i<f?jade:i===f?copper:ink}>{i<f?"Keep":i===f?"Inspect":"Drop"}</text>
      </g>)}
      <circle cx="205" cy="117" r="5"/>
    </svg>
    <Toggle props={props} items={["1 s.f.","2 s.f.","3 s.f."]} index={2} start={1}/>
    <p>Zeros pad the coefficient to three digits. After rounding, check its size and the exponent together.</p>
  </>;
}
const labs={sfPlace:Columns,sfBalance:Balance,sfProduct:Operation,sfSum:Operation,sfCompare:Compare,sfMetric:Metric,sfRound:Round};
export default function StandardLab(props:Props){
  const Diagram=labs[props.model];
  return <div className={s.lab}><Diagram {...props}/></div>;
}
