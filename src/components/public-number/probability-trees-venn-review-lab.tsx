import type {ActivityProps} from "@/lib/public-activities";
import {nested,nestedPools,parts,threeDraws,type TreesReviewModel} from "@/lib/public-probability-trees-venn-review-tools";
import s from "./curve-plane.module.css";

export default function TreesReviewLab({model,values:v,change}:ActivityProps<TreesReviewModel>){
  if(model==="prTriple"){
    const {chosen,leaves}=threeDraws(v);
    return <div className={s.lab}>
      <p>Three draws without replacement</p>
      <div>{leaves.map((p,i)=><button type="button" key={p.name} aria-pressed={p===chosen} onClick={()=>change(2,i+1)}>{p.name}</button>)}</div>
      <svg viewBox="0 0 420 394" role="img" aria-label={chosen.name+" with factors "+chosen.chances.join(", ")+". "+leaves.map(p=>p.name+" "+p.probability).join(", ")}>
        {[0,1,2].map(level=>Array.from({length:2**(level+1)},(_,i)=>{
          const step=384/2**(level+1),x=5+level*100,y=5+(i+.5)*step,from=y+(i%2?-1:1)*step/2;
          const p=leaves[i*2**(2-level)],active=chosen.name.startsWith(p.name.slice(0,level+1));
          return <g key={level+"-"+i}>
            <line x1={x} y1={from} x2={x+31} y2={y} className={active?s.span:s.axis}/>
            <text x={x+35} y={y+6}>{p.name[level]} {p.chances[level]}</text>
            {level===2&&<><text x="303" y={y+6}>{p.name}</text><text x="417" y={y+6} textAnchor="end">{p.probability}</text></>}
          </g>;
        }))}
      </svg>
      <p>{chosen.name} · {chosen.chances.join(" × ")} = {chosen.probability}</p>
    </div>;
  }
  const {counts,included,picked}=nested(v);
  const label=parts.map((p,i)=>p+" "+counts[i]+(!included[i]?" excluded":picked[i]?" selected":"")).join(", ");
  const inner="M110 140a60 60 0 1 0 120 0a60 60 0 1 0 -120 0Z";
  const outer="M50 140a120 120 0 1 0 240 0a120 120 0 1 0 -240 0Z";
  return <div className={s.lab}>
    <p>All of A lies inside B</p>
    <div>{parts.map((p,i)=><button key={p} type="button" aria-pressed={picked[i]} onClick={()=>change(3,v[3]^(1<<i))}>{p}</button>)}
      <button type="button" onClick={()=>change(3,3)}>Whole B</button>
      <button type="button" onClick={()=>change(3,0)}>Clear</button></div>
    <svg viewBox="0 0 340 310" role="img" aria-label={"A inside B. "+label}>
      {[inner,outer+inner,"M5 5H335V305H5Z"+outer].map((d,i)=>
        <path key={i} d={d} fillRule="evenodd" fill={included[i]?"var(--jade)":"currentColor"} fillOpacity={!included[i] ? .16 : picked[i] ? .34 : 0} stroke="currentColor" strokeWidth="1.8"/>)}
      <text x="170" y="119" textAnchor="middle">A</text>
      <text x="170" y="58" textAnchor="middle">B</text>
      {counts.map((x,i)=><text key={i} x="170" y={[155,236,289][i]} textAnchor="middle">{x} {!included[i]?"×":picked[i]?"✓":""}</text>)}
    </svg>
    <p>✓ selected · × excluded by the condition</p>
    <div>{nestedPools.map((p,i)=><button key={p} type="button" aria-pressed={v[4]===i} onClick={()=>change(4,i)}>{p}</button>)}</div>
    <p>In A {v[0]} · in B {v[0]+v[1]} · total {v[0]+v[1]+v[2]}</p>
  </div>;
}
