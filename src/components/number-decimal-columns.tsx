"use client";

import {useState} from "react";
import {Button,Select} from "./controls";
import styles from "./lesson-formats.module.css";

// Store integer thousandths so a carry or exchange never depends on floating point.
export default function DecimalColumns() {
  const [base,setBase]=useState(2050);
  const [step,setStep]=useState(70);
  const [sign,setSign]=useState(1);
  const result=base+sign*step;
  const digits=(n:number)=>String(n).padStart(4,"0").split("");
  return <div className={styles.columns} data-investigation="0">
    <figure className={styles.figure}>
      <svg viewBox="0 0 344 220" role="img" aria-label={"Aligned place values. Result "+(result/1000).toFixed(3)} textAnchor="middle">
        {[1,10,100,1000].map((n,i)=><g key={n}>
          <rect x={40+i*74} y="6" width="70" height="204" fill={i%2?"#dfecff":"#f2f6fc"}/>
          <text x={75+i*74} y="32" fill="#183963" fontSize="15">{i?"1/"+n:"Ones"}</text>
        </g>)}
        {[base,step,result].map((n,r)=><g key={r} fill={r===2?"#07655b":"#153465"} fontSize="32" fontWeight="bold">
          {digits(n).map((d,i)=><text key={i} x={75+i*74} y={[80,129,194][r]}>{d}</text>)}
          <circle cx="112" cy={[76,125,190][r]} r="4"/>
        </g>)}
        <path d="M10 150H332" stroke="#153465" strokeWidth="2"/>
        <text x="20" y="128" fill="#153465" fontSize="30">{sign===1?"+":"−"}</text>
      </svg>
      <figcaption aria-live="polite">{base} {sign===1?"+":"−"} {step} = {result} thousandths</figcaption>
    </figure>
    <div className={styles.stack}>
      <label>Starting value<Select value={base} onChange={e=>setBase(+e.target.value)}>
        {[2050,1935,3408].map(n=><option key={n} value={n}>{n/1000}</option>)}
      </Select></label>
      <label>Amount of change<Select value={step} onChange={e=>setStep(+e.target.value)}>
        {[700,70,7].map(n=><option key={n} value={n}>{n/1000}</option>)}
      </Select></label>
      <div className={styles.actions}>
        <Button aria-pressed={sign===1} onClick={()=>setSign(1)}>Add</Button>
        <Button aria-pressed={sign===-1} onClick={()=>setSign(-1)}>Subtract</Button>
        <Button onClick={()=>{setBase(2050);setSign(1);setStep(70);}}>Reset</Button>
      </div>
      <p>Change only the position of the 7. Which column needs a carry or an exchange?</p>
    </div>
  </div>;
}
