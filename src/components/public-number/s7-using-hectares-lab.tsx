import type {ActivityProps} from "@/lib/public-activities";
import {landGrid,fieldSize,type HectaresModel} from "@/lib/public-s7-using-hectares-tools";
import s from "./curve-plane.module.css";

export default function HectaresLab({model,values:v,change}:ActivityProps<HectaresModel>){
  const [a,b,c,show]=v;
  if(model==="s7LandGrid"){
    const g=landGrid(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 360 266" role="img" aria-label={g.cells+" of 100 squares shaded. Frame has side "+g.edge*10+" metres. Each cell is "+g.edge+" metres across."}>
        <text x="180" textAnchor="middle" y="21">{g.edge*10} m × {g.edge*10} m</text>
        {Array.from({length:100},(_,i)=><rect key={i} x={70+i%10*22} y={34+Math.floor(i/10)*22} width="22" height="22"
          fill={i<g.cells?"var(--jade)":"none"} stroke="currentColor" strokeOpacity=".35"/>)}
        <rect x="70" y="34" width="220" height="220" className={s.span}/>
        <path d="M292 34h8v22h-8" className={s.axis}/>
      </svg>
      <p>Frame · {a?"1 km²":"1 ha"} · {g.cells} shaded cells</p>
      <p>Cell edge · {g.edge} m{show?" · cell area "+g.edge**2+" m²":""}</p>
      <button type="button" onClick={()=>change(3,1-show)}>{show?"Hide cell area":"Show cell area"}</button>
      <button type="button" onClick={()=>change(0,1-a)}>{a?"Use one hectare":"Use one square kilometre"}</button>
    </div>;
  }
  const f=fieldSize(v),u=Math.min(308/a,192/b),x=180-a*u/2,y=126-b*u/2;
  return <div className={s.lab}>
    <svg viewBox="0 0 360 254" role="img" aria-label={a+" by "+b+" metre field, divided into "+c+" equal strips."}>
      <text x="180" y="20" textAnchor="middle">Length · {a} m</text>
      <rect x={x} y={y} width={a*u/c} height={b*u} fill="var(--copper)" opacity=".48"/>
      <rect x={x} y={y} width={a*u} height={b*u} className={s.line}/>
      {Array.from({length:c-1},(_,i)=><line key={i} x1={x+a*u*(i+1)/c} x2={x+a*u*(i+1)/c} y1={y} y2={y+b*u} className={s.guide}/>)}
      <text x="180" y="245" textAnchor="middle">Width · {b} m</text>
    </svg>
    <p>{c} equal {c===1?"strip":"strips"}{show?" · "+(Number.isInteger(f.strip)?f.strip:f.metres+"/"+c)+" m² each":""}</p>
    <button type="button" onClick={()=>change(3,1-show)}>{show?"Hide strip area":"Show strip area"}</button>
    <button type="button" onClick={()=>change(2,c===10?1:c+1)}>{c===10?"Join all strips":"Add a strip"}</button>
  </div>;
}
