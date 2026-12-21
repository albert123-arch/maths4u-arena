import type {ActivityProps} from "@/lib/public-activities";
import {balance,linear,machine,steps,type EquationsModel} from "@/lib/public-equations-tools";
import styles from "./equations-lab.module.css";

export default function EquationsLab({model,values:v,change}:ActivityProps<EquationsModel>){
  const [a,b,c,d]=v;
  const i=v.length-1,line=v[i],test=model==="lnBalance"?balance(v):null;
  const flow=model==="lnMachine"?machine(v):null;
  const rows=model==="lnMove"||model==="lnClear"||model==="lnExpand"?steps(model,v):null;
  const trial=test&&v[5]!==1?v[4]+"/"+v[5]:"";
  const shown=test&&trial&&trial!==test.x?trial+" = "+test.x:test?.x;
  const name=rows?rows[line-1][1]+". "+rows[line-1][0]:
    test?"Try x = "+shown+". "+test.left+" "+test.sign+" "+test.right:
    flow?flow.formula+". Undo from "+c+". "+flow.back[0]+" to get "+flow.middle+". "+flow.back[1]+".":"Equation";
  return <div className={styles.lab}>
    <svg role="img" aria-label={name} viewBox="0 0 520 242">
      {flow&&<>
        <text x="260" y="33" fontWeight="bold">{flow.formula}</text>
        {["x","?",String(c)].map((s,k)=><g key={k} transform={"translate("+(50+210*k)+" 0)"}>
          <rect x="-45" y="91" width="90" height="52" rx="9" fill="var(--tint)" stroke="var(--edge)" strokeWidth="2"/>
          <text y="125" fontSize="21">{k===1?flow.middle:s}</text>
        </g>)}
        {flow.operations.map((label,k)=><g key={k} transform={"translate("+(155+210*k)+" 0)"}>
          <text y="72" fill="var(--jade)" fontSize="20">{label}</text>
          <path d="M-59 87H59m-9-9 9 9-9 9" stroke="var(--jade)" fill="none" strokeWidth="3"/>
          <path d="M59 150H-59m9-9-9 9 9 9" stroke="var(--copper)" fill="none" strokeWidth="3"/>
          <text y="181" fill="var(--copper)" fontSize="20">{flow.back[1-k]}</text>
        </g>)}
        <text x="260" y="226">Undo from right to left</text>
      </>}
      {test&&<>
        <text x="260" y="34">{linear(a,b)} = {linear(c,d)}</text>
        <text x="260" y="74" fill="var(--jade)" fontWeight="bold">Try x = {shown}</text>
        <path d="M260 172l-29 53h58Z" fill="var(--edge)" stroke="currentColor" strokeWidth="2"/>
        <path d={"M55 "+(172+test.tilt*31)+" L465 "+(172-test.tilt*31)} fill="none" stroke="currentColor" strokeWidth="5"/>
        {[test.left,test.right].map((s,k)=><g key={k} transform={"translate("+(99+322*k)+" "+(test.tilt*(1-2*k)*24)+")"}>
          <rect x="-83" y="115" width="166" height="53" rx="10" stroke="var(--jade)" strokeWidth="2" fill="var(--tint)"/>
          <text y="150">{s}</text>
        </g>)}
        <text x="260" y="149" fontWeight="bold" fontSize="32">{test.sign}</text>
      </>}
      {rows&&<>
        <text x="260" y="34" fontSize="21">Line {line} of {rows.length}</text>
        <text x="260" y="82">{rows[Math.max(0,line-2)][0]}</text>
        <path d="M260 95v24m-7-7 7 7 7-7" fill="none" stroke="var(--jade)" strokeWidth="3"/>
        <text x="260" y="152" fill="var(--copper)" fontSize="21">{line===1?"Predict the first step":rows[line-1][1]}</text>
        <rect x="16" y="168" width="488" height="62" rx="10" fill="var(--tint)" stroke="var(--edge)" strokeWidth="2"/>
        <text x="260" y="208" fontWeight="bold">{line===1?"?":rows[line-1][0]}</text>
      </>}
    </svg>
    {flow&&<div className={styles.keys}>{["Multiply first","Add first"].map((label,k)=>
      <button key={k} type="button" aria-pressed={d===k} onClick={()=>change(3,k)}>{label}</button>)}</div>}
    {test&&<div className={styles.keys}>
      <button type="button" disabled={v[4]<=-150} onClick={()=>change(4,v[4]-1)}>Top − 1</button>
      <button type="button" onClick={()=>change(4,0)}>Try zero</button>
      <button type="button" disabled={v[4]>=150} onClick={()=>change(4,v[4]+1)}>Top + 1</button>
    </div>}
    {rows&&<div className={styles.keys}>
      <button type="button" disabled={line===1} onClick={()=>change(i,line-1)}>Back one line</button>
      <button type="button" disabled={line===rows.length} onClick={()=>change(i,line+1)}>Next line</button>
    </div>}
  </div>;
}
