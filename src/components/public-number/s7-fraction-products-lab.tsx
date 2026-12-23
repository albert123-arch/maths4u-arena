import type {ActivityProps} from "@/lib/public-activities";
import {joined,portions,productMark,type FractionProductsModel} from "@/lib/public-s7-fraction-products-tools";
import s from "./curve-plane.module.css";

function Grid({cols,rows}:{cols:number;rows:number}){
  return <g stroke="currentColor" strokeOpacity=".56">
    {Array.from({length:cols+1},(_,i)=><path key={"x"+i} d={"M"+(20+320*i/cols)+" 20v200"}/>)}
    {Array.from({length:rows+1},(_,i)=><path key={"y"+i} d={"M20 "+(20+200*i/rows)+"h320"}/>)}
  </g>;
}
export default function FractionProductsLab({model,values:v,change}:ActivityProps<FractionProductsModel>){
  const [a,b,c,d,e,f]=v;
  if(model==="s7Portions"){
    const {total}=portions(v),w=320*a/(a+b);
    return <div className={s.lab}>
      <p>{total} items · {e} per cell</p>
      <svg viewBox="0 0 360 247" role="img" aria-label={a+" of "+(a+b)+" columns selected."+(f?" Within them "+c+" of "+(c+d)+" rows selected.":"")}>
        <rect x="20" y="20" width={w} height="200" fill="var(--jade)" opacity=".4"/>
        {!!f&&<rect x="20" y="20" width={w} height={200*c/(c+d)} fill="var(--copper)" opacity=".84"/>}
        <Grid cols={a+b} rows={c+d}/>
        <path d={"M"+(20+w)+" 12V228"} className={s.guide}/>
      </svg>
      <p>First {a}/{a+b} · then {c}/{c+d} of that group</p>
      <button type="button" onClick={()=>change(5,1-f)}>{f?"Hide second share":"Show second share"}</button>
    </div>;
  }
  if(model==="s7ProductMark"){
    const {p,q,valid}=productMark(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 380 265" role="img" aria-label={valid?"Two fractions "+a+"/"+b+" and "+c+"/"+d+" on the same scale."+(e?" Product at "+p+"/"+q+".":""):"A numerator must be smaller than its denominator"}>
        {valid?<><path d="M190 26V220" className={s.guide}/>
          {["A · "+a+"/"+b,"B · "+c+"/"+d,"Product"].map((label,i)=>{
            const size=320*[a/b,c/d,p/q][i];
            return <g key={label} transform={"translate(30 "+(49+76*i)+")"}>
              <text y="-15">{label}</text>
              <path d="M0 0H320" className={s.axis}/>
              {i<2||e?<><path d={"M0 0h"+size} className={i===2?s.span:s.line} style={{strokeWidth:7}}/>
                <circle cx={size} r="6" className={s.dot}/></>:<text x="154" y="-10">?</text>}
            </g>;
          })}
          <text x="25" y="245">0</text><text x="190" y="245" textAnchor="middle">1/2</text><text x="345" y="245">1</text>
        </>:<text x="190" y="128" textAnchor="middle">Use two proper fractions</text>}
      </svg>
      <button type="button" disabled={!valid} onClick={()=>change(4,1-e)}>{e?"Hide product":"Reveal product"}</button>
    </div>;
  }
  const {cols,valid}=joined(v),w=320*a/cols;
  return <div className={s.lab}>
    <svg viewBox="0 0 360 244" role="img" aria-label={valid?"Grid of "+cols+" by "+c+". Left "+a+" columns shaded "+d+" rows high. Right "+b+" shaded "+e+" rows high.":"Too many shaded rows"}>
      {valid?<><rect x="20" y={220-200*d/c} width={w} height={200*d/c} fill="var(--jade)" opacity=".6"/>
        <rect x={20+w} y={220-200*e/c} width={320-w} height={200*e/c} fill="var(--copper)" opacity=".6"/>
        <Grid cols={cols} rows={c}/>
        {!!f&&<path d={"M"+(20+w)+" 10V230"} className={s.guide}/>}</>:<text x="180" y="125" textAnchor="middle">Too many shaded rows</text>}
    </svg>
    <p>Left {a}/{cols} by {d}/{c} · right {b}/{cols} by {e}/{c}</p>
    <button type="button" onClick={()=>change(5,1-f)}>{f?"Hide divider":"Mark divider"}</button>
  </div>;
}
