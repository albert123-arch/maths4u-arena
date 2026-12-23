import type {ActivityProps} from "@/lib/public-activities";
import {rowLength,equalTriangle,nineEquations,type EquationStoriesModel} from "@/lib/public-s7-equation-stories-tools";
import s from "./curve-plane.module.css";

export default function EquationStoriesLab({model,values:v,change}:ActivityProps<EquationStoriesModel>){
  const [a,b,c,x]=v;
  if(model==="s7Blocks"){
    const {unit,total,rule}=rowLength(v);
    return <div className={s.lab}>
      <p>{rule} = {c} · Try x = {x} cm</p>
      <svg viewBox="0 0 370 196" role="img" aria-label={a+" blocks of "+x+" cm, end piece "+b+" cm. Total "+total+" cm. Target "+c+" cm."}>
        <path d={"M28 25V154M"+(28+c*unit)+" 25V154"} className={s.guide}/>
        <path d={"M28 38h"+c*unit} className={s.span}/>
        <text x="183" y="21" textAnchor="middle">Target {c} cm</text>
        {Array.from({length:a},(_,i)=><g key={i}>
          <rect x={28+i*x*unit} y="69" width={x*unit} height="60" stroke="currentColor" fill="#4f87d6" fillOpacity=".36"/>
          {x*unit>17&&<text x={28+(i+.5)*x*unit} y="105" textAnchor="middle">x</text>}
        </g>)}
        {!!b&&<rect x={28+a*x*unit} y="69" width={b*unit} height="60" fill="var(--copper)" fillOpacity=".5" stroke="currentColor"/>}
        <path d={"M28 153h"+total*unit} className={s.line}/>
        <text x="183" y="183" textAnchor="middle">{a} × {x} + {b} = {total} cm</text>
      </svg>
      {[-1,1].map(n=><button key={n} type="button" disabled={x+n<1||x+n>30} onClick={()=>change(3,x+n)}>{n<0?"Shorten":"Lengthen"} each</button>)}
    </div>;
  }
  if(model==="s7Fence"){
    const {valid,half,height,perimeter}=equalTriangle(v);
    return <div className={s.lab}>
      <p>Target {c} m · 2x + {a} = {c}</p>
      <svg viewBox="0 0 360 244" role="img" aria-label={"Base "+a+" and two lengths of "+b+" metres. "+(valid?"Perimeter "+perimeter:"No triangle possible")}>
        <path d={"M"+(180-half)+" 192h"+half*2} className={s.span}/>
        <text x="180" y="224" textAnchor="middle">{a} m</text>
        {valid?[-1,1].map(d=><g key={d}>
          <path d={"M"+(180+half*d)+" 192L180 "+(192-height)} className={s.line}/>
          <text x={180+(half/2+32)*d} y={184-height/2} textAnchor="middle">{b} m</text>
        </g>):<>
          <text x="180" y="47" textAnchor="middle">The two sides cannot close</text>
          {[-1,1].map(d=><path key={d} d={"M"+(180+half*d)+" 129h"+(-d*2*half*b/a)} className={s.line}/>)}
          <text x="180" y="104" textAnchor="middle">{b} + {b} {2*b===a?"=":"<"} {a}</text>
        </>}
      </svg>
      <button type="button" disabled={b<=1} onClick={()=>change(1,b-1)}>Both −1 m</button>
      <button type="button" disabled={b>=24} onClick={()=>change(1,b+1)}>Both +1 m</button>
    </div>;
  }
  const pairs=nineEquations(a);
  return <div className={s.lab}>
    <p>Pair {b} · {pairs[b-1].rule}</p>
    <svg viewBox="0 0 364 229" role="img" aria-label={"Rows times 2, 3 or 5. Columns add 1, 4 or 7. "+pairs.map((p,i)=>"Pair "+(i+1)+", "+p.rule+(c?", x = "+p.answer:"")).join(". ")}>
      {[0,1,2].map(i=><g key={i}>
        <text x={105+101*i} y="25" textAnchor="middle">+ {pairs[i].b}</text>
        <text x="24" y={75+64*i} textAnchor="middle">× {pairs[3*i].a}</text>
      </g>)}
      {pairs.map((p,i)=>{
        const px=59+i%3*101,py=39+64*Math.floor(i/3);
        return <g key={i}>
          <rect x={px} y={py} width="92" height="54" rx="5" className={b===i+1?s.span:s.axis}/>
          <text x={px+46} y={py+33} textAnchor="middle">{c?p.answer:"Pair "+(i+1)}</text>
        </g>;
      })}
    </svg>
    <button type="button" onClick={()=>change(1,b%9+1)}>Next pair</button>
    <button type="button" onClick={()=>change(2,1-c)}>{c?"Cover solutions":"Show solutions"}</button>
  </div>;
}
