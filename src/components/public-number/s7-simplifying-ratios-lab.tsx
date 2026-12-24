import type {ActivityProps} from "@/lib/public-activities";
import {matched,packs,type SimplifyRatiosModel} from "@/lib/public-s7-simplifying-ratios-tools";
import {value} from "@/lib/public-fractions-tools";
import s from "./curve-plane.module.css";

const list=(n:number)=>Array.from({length:n},(_,i)=>i);
export default function SimplifyRatiosLab({model,values:v,change}:ActivityProps<SimplifyRatiosModel>){
  const [a,b,c,d,e,f]=v;
  if(model==="s7MakePacks"){
    const {each,valid}=packs(v);
    return <div className={s.lab}>
      <p>{c} packs · {valid?"Both counts divide exactly":"At least one count leaves a remainder"}</p>
      <svg viewBox="0 0 372 178" role="img" aria-label={a+" circles and "+b+" squares distributed in turn among "+c+" packs"}>
        {[a,b].map((n,j)=><g key={j} transform={"translate(0 "+(8+88*j)+")"}>
          <text x="9" y="41">{n}</text>
          {list(n).map(i=>{
            const x=54+26*(i%12),y=10+26*Math.floor(i/12);
            return <g key={i}>
              {j?<rect x={x-8} y={y-8} width="16" height="16" fill="var(--copper)"/>:<circle cx={x} cy={y} r="9" fill="var(--jade)"/>}
              {i>=n-n%c&&<path className={s.axis} d={"M"+(x-10)+" "+(y+11)+"h20"}/>}
            </g>;
          })}
        </g>)}
      </svg>
      <p>Underlined shapes are left over after complete rounds.</p>
      <button type="button" onClick={()=>change(2,each)}>Use most packs</button>
      <button type="button" onClick={()=>change(2,1)}>One pack</button>
    </div>;
  }
  if(model==="s7PlanScale"){
    const scale=306/Math.max(a,c);
    return <div className={s.lab}>
      <svg viewBox="0 0 358 154" role="img" aria-label={"Known "+a+" cm represents "+b+" m. Compare "+c+" cm on the same plan."}>
        {[a,c].map((n,i)=><g key={i} transform={"translate(26 "+(46+i*73)+")"}>
          <text y="-18">{n} cm on plan · {i&&!d?"?":value(n*b,a)} m</text>
          <path d={"M0 0H"+n*scale} className={i?s.other:s.line}/>
          {list(n+1).map(j=><path key={j} d={"M"+j*scale+" -6v12"} className={s.axis}/>)}
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide length":"Show length"}</button>
    </div>;
  }
  const {A,B,p,q}=matched(v);
  return <div className={s.lab}>
    <p>Match the {["first amount","second amount","total"][e-1]}</p>
    <svg viewBox="0 0 360 157" role="img" aria-label={"Solid and striped shares. A "+a+" to "+b+". B "+c+" to "+d}>
      {[[a,b],[c,d]].map(([x,y],i)=>{
        const w=300*x/(x+y);
        return <g key={i} transform={"translate(47 "+(16+73*i)+")"}>
          <text x="-28" y="28">{i?"B":"A"}</text>
          <rect width={w} height="44" fill="var(--jade)"/>
          {list(Math.floor((300-w)/7)).map(j=><path key={j} d={"M"+(w+7*j+3)+" 3v38"} className={s.axis}/>)}
          <rect width="300" height="44" className={s.axis}/>
          <path d={"M"+w+" -7v58"} className={s.axis}/>
        </g>;
      })}
    </svg>
    <table><caption>{f?"Matched amounts":"One batch"}</caption><thead><tr><th>Mix</th><th>First</th><th>Second</th><th>Total</th></tr></thead>
      <tbody>{(f?[A,B]:[[a,b],[c,d]]).map(([x,y],i)=><tr key={i}><th scope="row">{i?"B":"A"}{f?" × "+(i?q:p):""}</th><td>{x}</td><td>{y}</td><td>{x+y}</td></tr>)}</tbody>
    </table>
    <button type="button" onClick={()=>change(4,e%3+1)}>Change basis</button>
    <button type="button" onClick={()=>change(5,1-f)}>{f?"Use one batch":"Match batches"}</button>
  </div>;
}
