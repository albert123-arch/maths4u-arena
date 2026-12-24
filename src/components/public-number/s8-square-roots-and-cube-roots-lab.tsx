import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {numberFamily,pairedPowers,type RootsAndSetsModel} from "@/lib/public-s8-square-roots-and-cube-roots-tools";

export default function RootsAndSetsLab({model,values:v,change}:ActivityProps<RootsAndSetsModel>){
  const [n,p,show]=v;
  if(model==="s8UndoPower"){
    const {root,value,solutions}=pairedPowers(v);
    const mark=(k:number)=>182+k*6;
    return <div className={s.lab}>
      <svg viewBox="0 0 364 214" role="img" aria-label={"Input "+n+" raised to power "+p+" gives "+value+(show?". Solutions "+solutions.join(", ")+". Root "+root:". Return arrows covered.")}>
        <rect x="112" y="7" width="140" height="44" rx="6" fill="var(--jade)" fillOpacity=".14" stroke="currentColor"/>
        <text x="182" y="35" textAnchor="middle">({n}){p===2?"²":"³"} = {value}</text>
        <path d="M20 137H344" className={s.axis}/>
        {Array.from({length:51},(_,i)=>i-25).map(k=><path key={k} d={"M"+mark(k)+" 137v"+(k%5?5:10)} className={s.axis}/>)}
        {[-25,0,25].map(k=><text key={k} x={mark(k)} y="167" textAnchor="middle">{k}</text>)}
        {!!show&&solutions.map(k=><g key={k} transform={"translate("+mark(k)+" 0)"}>
          <path d={"M"+(182-mark(k))+" 51L0 92"} className={s.line}/>
          <text x={Math.sign(k)*6} y="111" textAnchor={k<0?"end":k?"start":"middle"}>{k}</text>
          <circle cy="137" r="5" fill="currentColor"/>
        </g>)}
        <text x="182" y="201" textAnchor="middle">{p===2?"Square root":"Cube root"} of {value} = {show?root:"?"}</text>
      </svg>
      <button type="button" onClick={()=>change(0,-n)}>Reverse sign</button>
      <button type="button" onClick={()=>change(1,5-p)}>{p===2?"Use cubes":"Use squares"}</button>
      <button type="button" onClick={()=>change(2,1-show)}>{show?"Hide returns":"Show returns"}</button>
    </div>;
  }
  if(model==="s8NumberSets"){
    const group=numberFamily(v),row=n%p?0:n>0?2:1;
    return <div className={s.lab}>
      <svg viewBox="0 0 348 224" role="img" aria-label={n+" over "+p+(show?" belongs to "+group:". Choose a region.")}>
        {["Rational numbers","Integers","Natural numbers"].map((name,i)=><g key={name}>
          <rect x={9+18*i} y={9+59*i} width={330-36*i} height={206-77*i} fill="var(--jade)" fillOpacity=".1" stroke="currentColor" rx="12"/>
          <text x={21+18*i} y={41+59*i}>{name}</text>
          {!!show&&row===i&&<text x={324-18*i} y={41+59*i} textAnchor="end">{n}/{p}</text>}
        </g>)}
      </svg>
      <p aria-live="polite">{n}/{p} · {show?group:"Which is the smallest set?"}</p>
      <button type="button" onClick={()=>change(0,-n)}>Reverse sign</button>
      <button type="button" onClick={()=>change(2,1-show)}>{show?"Hide value":"Place value"}</button>
    </div>;
  }
  const side=212/(n+1);
  return <div className={s.lab}>
    <svg viewBox="0 0 322 270" role="img" aria-label={p?"Rectangle with sides "+(n-1)+" and "+(n+1):"Square of side "+n+" missing one corner"}>
      <g transform="translate(56 30)">
        {Array.from({length:n*n-1},(_,i)=>{
          const x=i%n,y=Math.floor(i/n),strip=x===n-1;
          return <rect key={i} x={(strip&&p?y:x)*side} y={(strip&&p?n:y)*side} height={side} width={side} stroke="currentColor" fill={strip?"var(--copper)":"var(--jade)"} fillOpacity={strip?.55:.14}/>;
        })}
        {!p&&<rect x={side*(n-1)} y={side*(n-1)} width={side} height={side} className={s.guide}/>}
        <text x={side*(n-p)/2} y="-9" textAnchor="middle">{n-p}</text>
        <text x="-12" y={side*(n+p)/2} textAnchor="end">{n+p}</text>
      </g>
      {!!show&&<text x="161" y="264" textAnchor="middle">{n}² − 1 = {n-1} × {n+1} = {n*n-1}</text>}
    </svg>
    <button type="button" onClick={()=>change(1,1-p)}>{p?"Return strip":"Move strip"}</button>
    <button type="button" onClick={()=>change(2,1-show)}>{show?"Hide count":"Show count"}</button>
  </div>;
}
