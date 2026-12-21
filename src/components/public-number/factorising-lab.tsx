import type {ActivityProps} from "@/lib/public-activities";
import {commonBracket,grouping,splitSquare,takeOut,factorisingLabs,type FactorisingModel} from "@/lib/public-factorising-tools";
import styles from "./factorising-lab.module.css";

export default function FactorisingLab({model,values:v,change}:ActivityProps<FactorisingModel>){
  const [a,b,third,p]=v;
  function flow(title:string,left:string,right:string,final:string){
    return <>
      <text x="260" y="36" fontWeight="bold">{title}</text>
      {[left,right].map((s,i)=><g key={i} transform={"translate("+(133+i*254)+" 0)"}>
        <rect x="-118" y="62" width="236" height="62" rx="10" fill="var(--tint)" stroke="var(--edge)" strokeWidth="2"/>
        <text y="103" fill={i?"var(--copper)":"var(--jade)"}>{s}</text>
        <path d={"M0 127v15l"+(i?-110:110)+" 25"} stroke="currentColor" strokeWidth="2" fill="none"/>
      </g>)}
      <text x="260" y="202" fontWeight="bold">{final}</text>
    </>;
  }
  function plot(){
    if(model==="facBracket"){
      const r=commonBracket(v);
      return flow(r.formula,r.left,r.right,r.answer);
    }
    if(model==="facPairs"){
      const {formula,factors,part,answer}=grouping(v);
      return flow(formula,factors[0]+part,factors[1]+part,answer);
    }
    if(model==="facSquares"){
      const {formula,outside,middle,answer}=splitSquare(v);
      return flow(formula,outside,middle,answer);
    }
    const r=takeOut(model,v),title=r.left+(third?"":"+")+r.right;
    if(model==="facNumber")return <>
      <text x="260" y="32" fontWeight="bold">{title}</text>
      {[a,b].map((n,i)=><g key={i} transform={"translate(24 "+(55+i*65)+")"}>
        <text x="236" y="17" fontSize="21">{n} = {p} × {Math.floor(n/p)} + {n%p}</text>
        {Array.from({length:n},(_,k)=><rect key={k} x={472*k/n} y="26" width={472/n-2} height="19" rx="2"
          fill={k>=n-n%p?"var(--copper)":"var(--jade)"} opacity={Math.floor(k/p)%2 ? .65 : 1}/>)}
      </g>)}
      <text x="260" y="210">{r.possible?"Both divide exactly":"Check the remainders"}</text>
    </>;
    return flow(title,r.left,r.right,r.factor+" × "+r.bracket);
  }
  const minus=(index:number)=><button type="button" aria-pressed={!!v[index]} onClick={()=>change(index,1-v[index])}>Subtract</button>;
  return <div className={styles.lab}>
    <svg role="img" aria-label={factorisingLabs[model].result(v)} viewBox="0 0 520 232">{plot()}</svg>
    <div className={styles.keys}>
      {model==="facNumber"&&<button type="button" onClick={()=>change(3,takeOut(model,v).g)}>Try the HCF</button>}
      {(model==="facNumber"||model==="facPower"||model==="facXY")&&minus(2)}
      {model==="facBracket"&&<>
        <button type="button" onClick={()=>change(3,third)}>Match brackets</button>{minus(4)}
      </>}
      {model==="facPairs"&&["Group by a and b","Group by x and y"].map((t,i)=>
        <button key={i} type="button" aria-pressed={v[4]===i} onClick={()=>change(4,i)}>{t}</button>)}
      {model==="facSquares"&&<>
        <button type="button" disabled={third===1} onClick={()=>change(2,third-1)}>Smaller square</button>
        <button type="button" disabled={third===9} onClick={()=>change(2,third+1)}>Larger square</button>
      </>}
    </div>
    {model==="facNumber"&&<p>Each bar shows the size of one coefficient. The last number on each line is its remainder.</p>}
    {model==="facPower"&&<p>Both terms contain at least {p} {p===1?"copy":"copies"} of x.</p>}
    {model==="facXY"&&<p>Shared powers · x to the power {p} and y to the power {v[4]}.</p>}
    {model==="facBracket"&&<p>{third===p?"Extract the matching bracket once.":"The displayed brackets differ. Compare their constants."}</p>}
    {model==="facPairs"&&<p>Each box is a signed term. Add them, then take out the repeated bracket.</p>}
    {model==="facSquares"&&<p>First remove the common factor. Then split the difference of squares.</p>}
  </div>;
}
