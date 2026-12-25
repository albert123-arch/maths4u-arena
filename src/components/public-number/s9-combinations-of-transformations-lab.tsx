import type {ActivityProps} from "@/lib/public-activities";
import {matchRoute9,runRoute9,moves9,type Routes9Model} from "@/lib/public-s9-combinations-of-transformations-tools";
import {showPoint,type Point} from "@/lib/public-simple-plane-transformations-tools";
import {CoordinateGrid} from "./coordinate-grid";
import s from "./curve-plane.module.css";

export default function Routes9Lab({model,values:v,change}:ActivityProps<Routes9Model>){
  const landing=model==="s9MatchRoute",test=landing?matchRoute9(v):null,r=test??runRoute9(v);
  const step=landing?3:6,at=v[step],compare=!landing&&!!v[7],first=landing?1:3;
  const final=at===2||compare;
  const list=(xs:Point[])=>xs.map(showPoint).join(" ");
  const layers=[
    {label:"Original",points:r.start,kind:s.line,dot:s.partner},
    ...(at||compare?[{label:"After one",points:r.middle,kind:s.guide,dot:s.dot}]:[]),
    ...(final?[{label:"After two",points:r.finish,kind:s.span,dot:s.point}]:[]),
    ...(test||compare?[{label:test?"Target":"Other order",points:test?.target??r.reverse,kind:s.other,dot:s.dot}]:[])
  ];
  return <div className={s.lab}>
    {[first,first+1].map((j,i)=><p key={j}>
      <label>Move {i?"B":"A"}{" "}
        <select style={{maxWidth:"100%",minHeight:42,font:"inherit",background:"var(--page)",color:"inherit"}} value={v[j]} onChange={ev=>change(j,Number(ev.target.value))}>
          {moves9.map(({name},n)=><option key={n} value={n+1}>{name}</option>)}
        </select>
      </label>
    </p>)}
    <p>1. {r.a}<br/>2. {r.b}</p>
    <CoordinateGrid points={[...r.start,...r.middle,...r.finish,...r.reverse,...(test?.target??[])]} label={layers.map(g=>g.label+" "+list(g.points)).join(". ")}>
      {map=><>
        {layers.map(g=><g key={g.label}>
          {g.points.length>1&&<polygon points={g.points.map(map).join(" ")} className={g.kind}/>}
          {g.points.map((p,i)=><circle key={i} cx={map(p)[0]} cy={map(p)[1]} r={i?3:6} className={g.dot}/>)}
        </g>)}
      </>}
    </CoordinateGrid>
    <button type="button" onClick={()=>change(step,(at+1)%3)}>{at===2?"Rewind moves":"Next move"}</button>
    {landing?<button type="button" onClick={()=>change(0,v[0]%4+1)}>Next target</button>:<>
      <button type="button" aria-pressed={!!v[5]} onClick={()=>change(5,1-v[5])}>Reverse order</button>
      <button type="button" aria-pressed={compare} onClick={()=>change(7,1-v[7])}>Compare orders</button>
    </>}
    {layers.map(g=><p key={g.label}>{g.label} · {list(g.points)}</p>)}
    {test&&final&&<p>{test.hits} of 3 target vertices match</p>}
    {compare&&<p>{r.same?"All selected vertices agree":"Different final coordinates"}</p>}
  </div>;
}
