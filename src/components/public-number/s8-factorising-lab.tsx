import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {factorRow,type CommonTermsModel} from "@/lib/public-s8-factorising-tools";
import {unitTerm,factor} from "@/lib/public-simplifying-tools";

export default function CommonTermsLab({values:v,change}:ActivityProps<CommonTermsModel>){
  const [,,,p,trial,show]=v;
  const {terms,trialTerm,values,divisor,exact}=factorRow(v);
  const outputs=values.map((n,i)=>n%trial?"—":unitTerm(n/trial,factor(2-i)));
  return <div className={s.lab}>
    <svg viewBox="0 0 342 212" role="img" aria-label={"Divide "+terms.join(", ")+" by "+trialTerm+(show?". Results "+outputs.join(", "):"")}>
      {["Term","Divide by","Inside"].map((title,i)=><text key={i} x={56+115*i} y="21" textAnchor="middle">{title}</text>)}
      {terms.map((term,i)=><g key={i} transform={"translate(0 "+(60+i*56)+")"}>
        <path d="M99 0h142l-6 -6m6 6-6 6" className={s.axis}/>
        {[term,trialTerm,show?outputs[i]:"?"].map((value,j)=><g key={j} transform={"translate("+(56+115*j)+" 0)"}>
          <rect x="-42" y="-20" width="84" height="40" rx="5" fill="var(--page)" stroke="currentColor"/>
          <rect x="-42" y="-20" width="84" height="40" rx="5" fill={j===1?"var(--copper)":"var(--jade)"} fillOpacity=".16"/>
          <text y="6" textAnchor="middle">{value}</text>
        </g>)}
      </g>)}
    </svg>
    {!!show&&<p aria-live="polite">{!exact?"A coefficient has a remainder.":trial===divisor?"The numerical factor is greatest.":"A larger numerical factor also works."}</p>}
    <button type="button" onClick={()=>change(5,1-show)}>{show?"Hide quotients":"Reveal quotients"}</button>
    <button type="button" onClick={()=>change(4,divisor)}>Try greatest</button>
    <button type="button" onClick={()=>change(3,1-p)}>{p?"Remove one x":"Include x throughout"}</button>
  </div>;
}
