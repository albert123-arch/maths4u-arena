import type {ActivityProps} from "@/lib/public-activities";
import {chain,chains,holds,interval,solve,testInput,transform,type InequalitiesModel} from "@/lib/public-inequalities-tools";
import s from "./inequalities-lab.module.css";

type BarProps={lo?:number;hi?:number;left?:number;right?:number;trial?:number;label:string;dots?:number[];empty?:boolean};
function Bar({lo,hi,left,right,trial,label,dots,empty}:BarProps){
  const size=Math.max(10,Math.ceil(Math.max(Math.abs(lo??0),Math.abs(hi??0),Math.abs(trial??0))/5)*5);
  const X=(x:number)=>260+225*x/size;
  const radius=lo===undefined||hi===undefined||lo===hi?8:Math.min(8,Math.abs(X(hi)-X(lo))/3);
  const point=(x:number,on?:number)=><circle cx={X(x)} cy="75" r={radius} className={on?s.closed:s.open}/>;
  const valid=!empty&&(lo===undefined||hi===undefined||lo<hi||lo===hi&&!!left&&!!right);
  return <svg role="img" aria-label={label+(trial===undefined?"":", trial "+trial)} viewBox="0 0 520 160">
    <path className={s.axis} d="M22 75H498"/>
    {Array.from({length:2*size+1},(_,i)=>i-size).map(v=><g key={v}>
      <path className={s.axis} d={"M"+X(v)+" 66v18"}/>
      {v%(size/5)===0&&<text x={X(v)} y="120">{v}</text>}
    </g>)}
    {valid&&<>
      <path className={s.shade} d={"M"+(lo===undefined?21:X(lo))+" 75H"+(hi===undefined?499:X(hi))}/>
      {lo===undefined?<path className={s.shade} d="M36 63L21 75L36 87"/>:point(lo,left)}
      {hi===undefined?<path className={s.shade} d="M484 63L499 75L484 87"/>:point(hi,right)}
    </>}
    {dots?.map(n=><circle key={n} cx={X(n)} cy="42" r="6" className={s.pointer}/>)}
    {trial!==undefined&&<path className={s.pointer} d={"M"+X(trial)+" 53l-10 -19h20Z"}/>}
  </svg>;
}
export default function InequalitiesLab({model,values,change}:ActivityProps<InequalitiesModel>){
  const [a,b,c,d,e]=values;
  const flip=(k:number,off:string,on:string)=><button type="button" aria-pressed={!!values[k]} onClick={()=>change(k,1-values[k])}>{values[k]?on:off}</button>;
  const move=(k:number)=><>
    <button type="button" disabled={values[k]<=-32} onClick={()=>change(k,values[k]-1)}>−½</button>
    <button type="button" disabled={values[k]>=32} onClick={()=>change(k,values[k]+1)}>+½</button>
  </>;
  if(model==="iqRay")return <div className={s.lab}>
    <p>Boundary {a} · trial {d/2}</p>
    <Bar lo={b?a:undefined} hi={b?undefined:a} left={c} right={c} trial={d/2} label={(c?"Filled":"Open")+" circle at "+a+", ray to the "+(b?"right":"left")}/>
    {flip(1,"Shade right","Shade left")}{flip(2,"Fill circle","Open circle")}
    <div>{move(3)}<button type="button" onClick={()=>change(3,a*2)}>Test boundary</button></div>
  </div>;
  if(model==="iqBetween"){
    const p=interval(values),none=a>b||a===b&&!(c&&d);
    return <div className={s.lab}>
      <p>{p.notation}</p>
      <Bar lo={p.lo} hi={p.hi} left={c} right={d} label={p.notation+(e?", integers "+(p.list.join(", ")||"none"):"")} dots={e?p.list:undefined}/>
      {none&&<p>No real values meet both conditions.</p>}
      {flip(2,"Fill left","Open left")}{flip(3,"Fill right","Open right")}{flip(4,"Mark integers","Hide integers")}
    </div>;
  }
  if(model==="iqMove"){
    const p=transform(values),size=Math.max(8,Math.abs(p.u),Math.abs(p.v)),X=(v:number)=>260+215*v/size;
    return <div className={s.lab}>
      <p>Multiply by {c}, then add {d}</p>
      <svg role="img" viewBox="0 0 520 265" aria-label={"Circle "+a+" and square "+b+" become "+p.u+" and "+p.v}>
        {[[a,b],[p.u,p.v]].map(([x,y],i)=><g key={i} transform={"translate(0 "+i*126+")"}>
          <text x="260" y="32">{i?"After":"Before"} · circle {x} · square {y}</text>
          <path d="M25 84H495M260 60v48" className={s.axis}/>
          <rect x={X(y)-14} y="70" width="28" height="28" className={s.open}/>
          <circle cx={X(x)} cy="84" r="9" className={s.pointer}/>
        </g>)}
      </svg>
      <button type="button" disabled={!c} onClick={()=>change(2,-c)}>Reverse factor</button>
      <button type="button" disabled={c===0} onClick={()=>change(2,0)}>Use zero</button>
    </div>;
  }
  if(model==="iqChain"){
    const p=chain(a),[l,m,n,r,k,j]=chains[a-1],v=m*b/2+n;
    return <div className={s.lab}>
      <p>{p.start}</p>
      <p>At x = {b/2} the middle is {v}</p>
      <p>Lower test · {holds(v,l,1,k)?"yes":"no"}<br/>Upper test · {holds(v,r,0,j)?"yes":"no"}</p>
      <Bar lo={p.lo} hi={p.hi} left={p.left} right={p.right} empty={!c} label={c?p.answer:"Trial position"} trial={b/2}/>
      {move(1)}{flip(2,"Show overlap","Hide overlap")}
    </div>;
  }
  const p=solve(a),v=testInput(a,b/2);
  return <div className={s.lab}>
    <p>{p.statement}</p>
    <p>At x = {b/2} · left {v.left} · right {v.right}</p>
    <Bar lo={p.right?p.boundary??undefined:undefined} hi={p.right?undefined:p.boundary??undefined}
      left={p.closed} right={p.closed} empty={!c||!p.m&&!p.all} label={c?p.answer:"Trial position"} trial={b/2}/>
    {!!c&&<p>{p.answer}</p>}
    {move(1)}{flip(2,"Reveal ray","Hide ray")}
  </div>;
}
