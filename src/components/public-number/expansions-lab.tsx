import type {ActivityProps} from "@/lib/public-activities";
import {expand,type ExpansionsModel} from "@/lib/public-expansions-tools";
import styles from "./expansions-lab.module.css";

export default function ExpansionsLab({model,values,change}:ActivityProps<ExpansionsModel>){
  const {formula,names,columns,focus}=expand(model,values);
  const size=496/columns.length,active=columns[focus],cancel=model==="exCancel";
  const flip=model==="exRows"?3:model==="exCubic"?1:2;
  return <div className={styles.lab}>
    <svg role="img" aria-label={formula+". "+active.name+" column. "+active.top+" plus "+active.bottom+" gives "+active.total} viewBox="0 0 520 266">
      <text x="260" y="32" fontWeight="bold">{formula}</text>
      {columns.map((col,i)=><g key={col.name} transform={"translate("+(12+(i+.5)*size)+" 0)"}>
        <rect x={4-size/2} y="56" width={size-8} height="195" rx="12" fill="var(--tint)" stroke={i===focus?"var(--jade)":"var(--edge)"} strokeWidth={i===focus?3:1}/>
        <text y="88" fontSize="20">{col.name}</text>
        <text y="129" fill="var(--jade)">{col.top}</text>
        <text y="171" fill="var(--copper)">{col.bottom}</text>
        <path d={"M"+(14-size/2)+" 192h"+(size-28)} stroke="currentColor" strokeWidth="2"/>
        <text y="231" fontWeight="bold">{col.total}</text>
      </g>)}
    </svg>
    <div className={styles.buttons}>
      {columns.map((col,i)=><button key={col.name} type="button" aria-label={"Trace "+col.name} aria-pressed={focus===i}
        onClick={()=>change(values.length-1,i+1)}>{col.name}</button>)}
    </div>
    <p aria-live="polite">{names[0]} <strong>{active.top}</strong> plus {names[1].toLowerCase()} <strong>{active.bottom}</strong> gives <strong>{active.total}</strong>.</p>
    {cancel?<div className={styles.buttons}>{["Add products","Subtract products"].map((label,i)=>
      <button type="button" key={label} aria-pressed={values[4]===i} onClick={()=>change(4,i)}>{label}</button>)}</div>:
      <button type="button" disabled={!values[flip]} onClick={()=>change(flip,-values[flip])}>
        {model==="exCubic"?"Reverse first constant":model==="exNest"?"Reverse inner sign":"Reverse second multiplier"}
      </button>}
  </div>;
}
