import type {ActivityProps} from "@/lib/public-activities";
import {pathAreas,repeatAreas,type TreeProbabilityModel} from "@/lib/public-calculating-probability-from-tree-diagrams-tools";
import s from "./curve-plane.module.css";

export default function TreeProbabilityLab({model,values:v,change}:ActivityProps<TreeProbabilityModel>){
  const repeat=model==="tpRepeat",index=v.length-1,mask=v[index];
  const {leaves,w,h,count,n}=repeat?repeatAreas(v):pathAreas(v);
  const A=260*v[0]/w,B=260*v[repeat?0:2]/h;
  const selected=leaves.filter(t=>t.chosen).map(t=>t.name).join(", ")||"none";
  return <div className={s.lab}>
    <p>{repeat?"Replace and mix":"Independent bags"} · choose paths</p>
    <div>{leaves.map(({name,chosen},i)=><button key={name} type="button" aria-pressed={chosen} onClick={()=>change(index,mask^(1<<i))}>{name}</button>)}</div>
    <div>{[["Clear",0],["Different",6],["Same",9],["All paths",15]].map(([label,k])=>
      <button type="button" key={label} onClick={()=>change(index,Number(k))}>{label}</button>)}</div>
    <svg viewBox="0 0 420 222" role="img" aria-label={"Probability tree. Selected paths "+selected+". "+leaves.map(l=>l.name+" "+l.chance).join(", ")}>
      {[0,1].map(i=>{
        const y=58+106*i,chosen=leaves[i*2].chosen||leaves[i*2+1].chosen;
        return <g key={i}>
          <line x1="9" y1="111" x2="73" y2={y} className={chosen?s.line:s.axis}/>
          <text x="80" y={y+6}>{i?"B":"R"} {leaves[2*i].first}</text>
          {[0,1].map(j=>{
            const path=leaves[i*2+j],Y=y+(j?26:-26);
            return <g key={j}>
              <line x1="151" y1={y} x2="215" y2={Y} className={path.chosen?s.span:s.grid} style={{opacity:path.chosen?1:.7,strokeWidth:path.chosen?4:2}}/>
              <text x="222" y={Y+6}>{j?"B":"R"} {path.second}</text>
              <text x="307" y={Y+6}>{path.name}</text><text x="416" y={Y+6} textAnchor="end">{path.chance}</text>
            </g>;
          })}
        </g>;
      })}
    </svg>
    <p>Selected {selected} · {count} of {n} pairs</p>
    <svg viewBox="0 0 350 324" role="img" aria-label={"Area diagram with "+count+" of "+n+" equally likely pairs highlighted. Columns show draw one and rows show draw two."}>
      <text x="184" y="20" textAnchor="middle">First draw →</text>
      <text x={54+A/2} y="44" textAnchor="middle">R</text><text x={184+A/2} y="44" textAnchor="middle">B</text>
      <text x="41" y={57+B/2} textAnchor="end">R</text><text x="41" y={187+B/2} textAnchor="end">B</text>
      <text transform="translate(15 182) rotate(-90)" textAnchor="middle">Second draw</text>
      {leaves.map((p,i)=>{
        const x=54+(i<2?0:A),y=51+(i%2?B:0),width=i<2?A:260-A,height=i%2?260-B:B;
        return <g key={p.name}>
          <rect x={x} y={y} width={width} height={height} stroke="currentColor" strokeWidth="1.5" fill="var(--jade)" fillOpacity={p.chosen ? .33 : 0}/>
          {width>=40&&height>=24&&<text x={x+width/2} y={y+6} textAnchor="middle">{p.name}</text>}
        </g>;
      })}
    </svg>
    <details><summary>Path products</summary><table>
      <caption>Multiply along each path</caption>
      <thead><tr><th>Path</th><th>Product</th><th>Chance</th></tr></thead>
      <tbody>{leaves.map(p=><tr key={p.name}><th scope="row">{p.name}{p.chosen?" ✓":""}</th><td>{p.first} × {p.second}</td><td>{p.chance}</td></tr>)}</tbody>
    </table></details>
  </div>;
}
