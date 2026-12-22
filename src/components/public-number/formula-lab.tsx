import type {ActivityProps} from "@/lib/public-activities";
import {combine} from "@/lib/public-simplifying-tools";
import {admissible,branches,plot,pretty,type FormulaModel} from "@/lib/public-formula-tools";
import s from "./formula-lab.module.css";

export default function FormulaLab({model,values:v,change}:ActivityProps<FormulaModel>){
  const [a,b,c,on]=v,eq=combine([a,b,c],["x²","x",""])+" = 0";
  const {D,roots,lines}=branches(v),graph=plot(v);
  const switcher=(label:string)=><button type="button" aria-pressed={!!on} onClick={()=>change(3,1-on)}>{label}</button>;
  if(!graph)return <div className={s.lab}>
    <p>{eq}</p><p>No x² term remains. The quadratic formula would divide by zero.</p>
    <button type="button" onClick={()=>change(0,1)}>Set a to 1</button>
  </div>;
  if(model==="qfSigns"){
    const lo=Math.min(0,D),hi=Math.max(1,b*b,D),X=(n:number)=>40+344*(n-lo)/(hi-lo);
    const dir=Math.sign(-a*c);
    return <div className={s.lab}>
      <p>{eq}</p>
      <svg viewBox="0 0 424 220" role="img" aria-label={"Start at "+b*b+". Subtract "+4*a*c+". End "+(D<0?"left of":D>0?"right of":"at")+" zero."}>
        <path d="M20 120H404" className={s.axis}/>
        <path d={"M"+X(0)+" 108v24"} className={s.axis}/><text x={X(0)} y="158">0</text>
        <text x="212" y="26">Start at b² {on?"= "+b*b:""}</text>
        <path className={s.guide} d={"M"+X(b*b)+" 37V120M"+X(D)+" 75V178"}/>
        <path className={s.path} d={"M"+X(b*b)+" 74H"+X(D)}/>
        {!!dir&&<path className={s.path} d={"M"+(X(D)-10*dir)+" 64l"+(10*dir)+" 10l"+(-10*dir)+" 10"}/>}
        <circle className={s.dot} cx={X(D)} cy="120" r="7"/>
        <text x="212" y="207">End at D {on?"= "+pretty(D):""}</text>
      </svg>
      <p>{on?"4ac = "+pretty(4*a*c):"D = b² − 4ac"}</p>
      {switcher(on?"Hide products":"Show products")}
      <button type="button" onClick={()=>change(2,-c||1)}>Reverse c</button>
    </div>;
  }
  if(model==="qfBranches")return <div className={s.lab}>
    <p>{eq}</p>
    <svg viewBox="0 0 424 250" role="img" aria-label={"D = "+D+(D<0?". No real square root.":". Add and subtract the square root, then divide each numerator by "+2*a+".")}>
      <text x="212" y="28">D = {pretty(D)}</text>
      {D<0?<><path d="M212 42V92" className={s.line}/><text x="212" y="132">No real square root</text></>:
      [1,-1].map((sign,i)=>{
        const x=106+i*212;
        return <g key={sign}>
          <path d={"M212 42L"+x+" 76"} className={i?s.line:s.path}/>
          <rect className={s.box} x={x-97} y="78" width="194" height="94" rx="8"/>
          <text x={x} y="111">{pretty(-b)} {i?"−":"+"} √{D}</text>
          <path className={s.axis} d={"M"+(x-76)+" 124h152"}/>
          <text x={x} y="155">{pretty(2*a)}</text>
          <path d={"M"+x+" 172v22"} className={i?s.line:s.path}/>
          <text x={x} y="227">{on?lines[i]??lines[0]:i?"Minus":"Plus"}</text>
        </g>;
      })}
    </svg>
    {switcher(on?"Hide roots":"Show roots")}
    <button type="button" onClick={()=>change(1,-b||1)}>Reverse b</button>
  </div>;
  if(model==="qfCurve")return <div className={s.lab}>
    <p>{eq.replace(" = 0","")} = y</p>
    <svg viewBox="0 0 424 365" role="img" aria-label={"Graph for "+eq+". Axis of symmetry x approximately "+pretty(graph.m)+". "+roots.length+" distinct real roots."}>
      <path className={s.guide} d="M212 24V332"/>
      <path className={s.axis} d="M20 182H404"/><text x="406" y="169">x</text>
      <path className={s.path} d={"M43 "+graph.end+"Q212 "+(2*graph.turn-graph.end)+" 381 "+graph.end}/>
      <circle className={s.dot} cx="212" cy={graph.turn} r="6"/>
      {!!on&&graph.dots.map(x=><circle key={x} className={s.box} cx={x} cy="182" r="10"/>)}
      <text x="212" y="355">Axis x = {pretty(graph.m)}{Number.isInteger(graph.m*100000)?"":" (rounded)"}</text>
    </svg>
    {switcher(on?"Hide marks":"Mark roots")}
    <button type="button" disabled={c===45} onClick={()=>change(2,c+1)}>Raise c</button>
    <button type="button" disabled={c===-45} onClick={()=>change(2,c-1)}>Lower c</button>
  </div>;
  const left=Math.min(0,...roots),right=Math.max(1.23,...roots),X=(n:number)=>39+346*(n-left)/(right-left);
  const end=on?X(1.23):407,interval=on?"0 ≤ x ≤ 1.23":"x ≥ 0";
  return <div className={s.lab}>
    <p>{eq}</p>
    <svg viewBox="0 0 424 186" role="img" aria-label={"Allowed interval "+interval+". Roots "+(lines.join(" and ")||"none")}>
      <text x="212" y="29">{interval}</text>
      <rect className={s.box} x={X(0)} y="75" width={end-X(0)} height="49"/>
      <path className={s.axis} d="M16 100H408"/>
      <text x={X(0)} y="152">0</text>
      {!!on&&<text x={end} y="62">1.23</text>}
      {roots.map(x=><circle key={x} className={s.dot} cx={X(x)} cy="100" r="8"/>)}
    </svg>
    {roots.length?<table><caption>Test before rounding</caption>
      <thead><tr><th scope="col">Root</th><th scope="col">Allowed?</th></tr></thead>
      <tbody>{roots.map((x,i)=><tr key={x}><td>x {lines[i]}</td><td>{admissible(x,on)?"Yes":"No"}</td></tr>)}</tbody>
    </table>:<p>No real roots</p>}
    {switcher(on?"Remove upper bound":"Set upper bound")}
  </div>;
}
