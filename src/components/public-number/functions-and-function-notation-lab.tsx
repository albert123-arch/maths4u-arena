import type {ActivityProps} from "@/lib/public-activities";
import {chain,display,imageOf,ruleLabel,windowImage,type FunctionNotationModel} from "@/lib/public-functions-and-function-notation-tools";
import s from "./curve-plane.module.css";

function Trail({steps,labels}:{steps:string[];labels:string[]}){
  const width=360/steps.length;
  return <svg viewBox="0 0 360 92" role="img" aria-label={steps.map((t,i)=>t+" "+(labels[i]||"")).join(" → ")}>
    {steps.map((t,i)=><g key={i} transform={"translate("+(i*width+width/2)+" 54)"}>
      <rect x={-width/2+20} y="-24" width={width-40} height="48" rx="7" fill={i%2?"var(--copper)":"var(--jade)"} fillOpacity=".15" stroke="currentColor"/>
      {t==="outside domain"?<text textAnchor="middle" y="-3"><tspan>outside</tspan><tspan x="0" dy="19">domain</tspan></text>:
        <text textAnchor="middle" y="6" textLength={t.length>7?width-48:undefined} lengthAdjust="spacingAndGlyphs">{t}</text>}
      {labels[i]&&<g transform={"translate("+width/2+" 0)"}>
        <path d="M-14 0H13L6 -7M13 0L6 7" className={s.line}/><text textAnchor="middle" y="-19">{labels[i]}</text>
      </g>}
    </g>)}
  </svg>;
}
export default function FunctionNotationLab({model,values:v,change}:ActivityProps<FunctionNotationModel>){
  const [a,b,c,d,e,f]=v;
  const toggle=(i:number,label:string)=><button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{label}</button>;
  const choices=(i:number,labels=["Linear","Square","Cube","Reciprocal"])=>labels.map((name,j)=>
    <button key={name} type="button" aria-pressed={v[i]===j} onClick={()=>change(i,j)}>{name}</button>);
  if(model==="fnMap")return <div className={s.lab}>
    <p>f(x) = {ruleLabel(a,b,c,d)}</p>
    {[e,-e].map((n,i)=><Trail key={i} labels={["f"]} steps={[display([n,f]),display(imageOf(a,b,c,d,[n,f]))]}/>)}
    {choices(3)}
  </div>;
  if(model==="fnChain"){
    const {labels,rules,steps}=chain(v);
    return <div className={s.lab}>
      <p>f(x) = {rules[0]} · g(x) = {rules[1]}</p>
      <p>{labels[1]}({labels[0]}({f}))</p>
      <Trail labels={labels} steps={steps}/>
      <p>Choose the rule for g</p>{choices(4)}<div>{toggle(6,"Reverse order")}</div>
    </div>;
  }
  if(model==="fnWindow"){
    const {l,r,f:y,min,max,near,far}=windowImage(v);
    const lo=Math.min(0,l,a)-1,hi=Math.max(0,r,a)+1,bottom=Math.min(0,b)-1,top=Math.max(1,max,b)+1;
    const X=(x:number)=>24+314*(x-lo)/(hi-lo),Y=(z:number)=>223-198*(z-bottom)/(top-bottom);
    const arc=Array.from({length:101},(_,j)=>l+(r-l)*j/100);
    return <div className={s.lab}>
      <p>f(x) = {ruleLabel(1,-a,b,1)} · {l} ≤ x ≤ {r}</p>
      <svg viewBox="0 0 380 252" role="img" aria-label={"Minimum "+min+" at "+near+", maximum "+max+" at "+far}>
        <path className={s.axis} d={`M12 ${Y(0)}H360M${X(0)} 16V234`}/>
        <text x="363" y={Y(0)+5}>x</text><text x={X(0)+4} y="15">y</text>
        <polyline points={arc.map(t=>[X(t),Y(y(t))]).join(" ")} className={s.line}/>
        <path className={s.span} d={`M${X(l)} 240H${X(r)}M15 ${Y(min)}V${Y(max)}`}/>
        {[l,r,near].map((t,j)=><g key={j}><path className={s.guide} d={`M15 ${Y(y(t))}H${X(t)}V240`}/><circle cx={X(t)} cy={Y(y(t))} r="5" className={s.point}/></g>)}
      </svg>
      <p>f({l}) = {y(l)} · f({r}) = {y(r)}</p>
      <button type="button" onClick={()=>change(2,a)}>Move one end to the vertex</button>
    </div>;
  }
  const y=(x:number)=>a*(d?x*x:x)+b,limit=Math.max(8,Math.abs(y(c)),Math.abs(b)+2);
  const X=(t:number)=>164+132*t/limit,Y=(t:number)=>150-132*t/limit;
  const left=e===1?0:-6,right=e===2?0:6;
  const coords=(x:number)=>f?[X(y(x)),Y(x)]:[X(x),Y(y(x))];
  const arc=Array.from({length:241},(_,i)=>left+(right-left)*i/240).filter(x=>Math.abs(y(x))<=limit);
  const [u,w]=coords(c),ok=left<=c&&c<=right;
  return <div className={s.lab}>
    <p>f(x) = {ruleLabel(a,0,b,d)} · {f?"Reflected":"Original"} graph</p>
    <p>View from −{limit} to {limit} · original inputs shown from {left} to {right} where visible</p>
    <svg viewBox="0 0 328 300" role="img" aria-label={(f?"Reflected":"Original")+" graph, "+(ok?"input "+c+" maps to "+y(c):"input outside selected branch")}>
      <path d="M16 150H310M164 10V290" className={s.axis}/>
      <path d="M32 282L296 18" className={s.guide}/>
      <text x="312" y="145">x</text><text x="171" y="17">y</text>
      <polyline points={arc.map(coords).join(" ")} className={s.line}/>
      {ok&&<><line x1={X(c)} y1={Y(y(c))} x2={X(y(c))} y2={Y(c)} className={s.other}/><circle cx={u} cy={w} r="6" className={s.point}/></>}
    </svg>
    <p>{ok?"("+[f?y(c):c,f?c:y(c)].join(", ")+")":"Outside the selected branch"} · mirror y = x</p>
    {toggle(3,"Square the input")}{toggle(5,"Swap axes")}
    <div>{choices(4,["All real x","x ≥ 0","x ≤ 0"])}</div>
  </div>;
}
