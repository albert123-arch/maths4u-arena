import type {ActivityProps} from "@/lib/public-activities";
import {calculatorLabs,compareRounding,compute,display,grouping,keyPower,report,type CalculatorModel} from "@/lib/public-calculator-tools";
import {notation,power,shiftPoint} from "@/lib/public-standard-tools";
import styles from "./calculator-lab.module.css";

export default function CalculatorLab({model,values:v,change}:ActivityProps<CalculatorModel>){
  const [a,m,b,n,flag]=v;
  const screen=model==="calcScreen",entry=model==="calcEntry",guard=model==="calcGuard",group=model==="calcGroup";
  const e=entry?keyPower(v):m;
  const keys=a+(n?"  ×  10":"")+"  EXP  "+(b?"(−)  ":"")+m;
  const left=notation(a,m),right=notation(b,n);
  const expression=group&&flag?left+" ÷ "+b+" × "+power(n):"("+left+") "+(group||flag?"÷":"×")+" ("+right+")";
  const r=guard?compareRounding(v):null;
  const shown=group?grouping(v):model==="calcResult"?compute(v,8):null;
  const toggle=(i:number,labels:string[])=><div className={styles.keys}>
    {labels.map((label,k)=><button key={label} type="button" aria-pressed={v[i]===k} onClick={()=>change(i,k)}>{label}</button>)}
  </div>;
  return <div className={styles.lab}>
    <svg role="img" aria-label={calculatorLabs[model].result(v)} viewBox="0 0 520 216">
      <rect x="5" y="5" width="510" height="206" rx="16" fill="var(--tint)" stroke="var(--edge)" strokeWidth="2"/>
      {r?<g>
        <text x="260" y="40">({notation(a,n)} ÷ {m}) × {b}</text>
        {[r.full,r.shortened].map((value,i)=><g key={i} transform={"translate("+(132+256*i)+" 0)"}>
          <text y="83" fill={i?"var(--copper)":"var(--jade)"} fontWeight="bold">{i?"Retype 2 s.f.":"Keep Ans"}</text>
          <text y="117" fontSize="20">{value.approx?"≈ ":""}{value.text}</text>
          <path d="M0 130v23m-7-7 7 7 7-7" stroke="currentColor" fill="none" strokeWidth="2"/>
          <text y="189" fontWeight="bold">{report(i?r.twice:r.once)}</text>
        </g>)}
        <path d="M260 57v135" stroke="var(--edge)" strokeWidth="2"/>
      </g>:<g>
        <text x="260" y="41">{entry?keys:screen?"Coefficient and signed exponent":expression}</text>
        <rect x="28" y="62" width="464" height="74" rx="9" fill="var(--page)" stroke="var(--edge)"/>
        <text x="260" y="111" fontSize="32" fontWeight="bold" fill="var(--jade)">
          {shown?(shown.approx?"≈ ":"")+shown.text:display(a,e,screen?b:0)}
        </text>
        <text x="260" y="182" fill="var(--copper)">{screen||entry?shiftPoint(a,e):group?
          "Power before normalising · "+m+(flag?" + (":" − (")+n+")":"3 s.f. · "+report(compute(v))}</text>
      </g>}
    </svg>
    {screen&&toggle(2,["E notation","Power of ten"])}
    {entry&&<>
      <p>EXP includes ×10 raised to the exponent. Set one exponent digit.</p>
      <div className={styles.pad}>{[1,2,3,4,5,6,7,8,9,0].map(d=>
        <button type="button" key={d} aria-label={"Exponent digit "+d} aria-pressed={m===d} onClick={()=>change(1,d)}>{d}</button>
      )}</div>
      <div className={styles.keys}>
        <button type="button" aria-pressed={!!b} onClick={()=>change(2,1-b)}>(−) Sign</button>
        <button type="button" aria-pressed={!!n} onClick={()=>change(3,1-n)}>Insert extra ×10</button>
      </div>
    </>}
    {group&&toggle(4,["Grouped divisor","Left to right"])}
    {model==="calcResult"&&toggle(4,["Multiply","Divide"])}
    {guard&&<p>Ans retains the quotient. The preview shows up to 8 significant figures. Compare both final values to 3 significant figures.</p>}
  </div>;
}
