import type {ActivityProps} from "@/lib/public-activities";
import {factorTrial,solveView,type AmSolvingModel} from "@/lib/public-am-solving-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

export default function AmSolvingLab({model,values,change}:ActivityProps<AmSolvingModel>){
  if(model==="amFactorTest"){
    const t=factorTrial(values);
    const [p,q,r,k,trial]=values,first=-q/p,second=-k/r;
    const extent=Math.max(1,Math.abs(first),Math.abs(second));
    const X=(x:number)=>277+132*x/extent;
    return <div className={s.lab}>
      <p><strong>({t.first})({t.second}) = {t.expression}</strong></p>
      <svg viewBox="0 0 450 175" role="img" aria-label={"Zeros of "+t.first+" and "+t.second+". Trial x = "+t.input+". Product "+t.output+"."}>
        <path className={s.guide} d="M277 23V151"/>
        <text x="277" y="17" textAnchor="middle">0</text>
        {[first,second,t.n/t.d].map((x,i)=><g key={i} transform={"translate(0 "+(45+47*i)+")"}>
          <text x="10" y="6">{[t.first,t.second,"Trial x"][i]}</text>
          <path className={s.axis} d="M124 0H430l-7 -5m7 5l-7 5"/>
          <circle cx={X(x)} cy="0" r="7" className={i===2?s.point:s.partner}/>
        </g>)}
      </svg>
      <div>{["Test zero","First root","Second root"].map((name,i)=>
        <button type="button" key={name} aria-pressed={trial===i} onClick={()=>change(4,i)}>{name}</button>)}</div>
      <table><caption>Substitute x = {t.input}</caption>
        <thead><tr><th scope="col">{t.first}</th><th scope="col">{t.second}</th><th scope="col">Product</th></tr></thead>
        <tbody><tr><td>{t.left}</td><td>{t.right}</td><td>{t.output}</td></tr></tbody>
      </table>
    </div>;
  }
  const t=solveView(model,values);
  const square=model==="amSplitSquare",index=values.length-1;
  return <div className={s.lab}>
    <p><LessonFormula tex={t.equation}/></p>
    <svg viewBox="0 0 450 228" role="img" aria-label={(square?"Square at target height "+t.target:"Parabola at height zero")+". "+t.xs.length+" distinct intersections."}>
      <path className={s.guide} d="M225 24V214" opacity=".6"/>
      <path className={square?s.other:s.axis} d={"M24 "+t.at+"H426"}/>
      <text x="9" y={t.at-9}>{t.target}</text>
      <path className={s.line} d={"M45 "+t.end+" Q225 "+t.control+" 405 "+t.end}/>
      {t.xs.map(x=><circle key={x} cx={x} cy={t.at} r="6" className={s.point}/>)}
    </svg>
    <p>Axis of symmetry <LessonFormula tex={"x="+t.centre}/></p>
    {square?<div>
      <button type="button" onClick={()=>change(1,-1)}>Target −1</button>
      <button type="button" onClick={()=>change(1,0)}>Target 0</button>
      <button type="button" onClick={()=>change(1,4)}>Target 4</button>
    </div>:<table><caption>Formula inputs</caption>
      <thead><tr><th scope="col">−b</th><th scope="col">D</th><th scope="col">2a</th></tr></thead>
      <tbody><tr><td>{-t.b}</td><td>{t.pair.D}</td><td>{2*t.a}</td></tr></tbody>
    </table>}
    <div>{["Hide roots","Exact roots","Calculator view"].map((name,i)=>
      <button key={name} type="button" aria-pressed={t.display===i} onClick={()=>change(index,i)}>{name}</button>)}</div>
    {t.display===1&&<p><LessonFormula tex={t.pair.tex}/></p>}
    {t.display===2&&<p>{t.decimal?"Up to 5 decimal places · "+t.decimal:"No real roots"}</p>}
  </div>;
}
