import type {ActivityProps} from "@/lib/public-activities";
import {compareOne,routes,tiles,type FractionDivisionModel} from "@/lib/public-s7-fraction-division-tools";
import s from "./curve-plane.module.css";

export default function FractionDivisionLab({model,values:v,change}:ActivityProps<FractionDivisionModel>){
  const [a,b,c,d,e]=v;
  if(model==="s7HundredGroups"){
    const {whole,remaining}=tiles(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 320 320" role="img" aria-label={a+" hundredths in groups of "+b+(c?". "+whole+" complete groups with "+remaining+" cells left.":"")}>
        {Array.from({length:100},(_,i)=>{
          const group=Math.floor(i/b),marked=c&&i<a;
          return <g key={i} transform={"translate("+(11+i%10*30)+" "+(11+Math.floor(i/10)*30)+")"}>
            <rect width="28" height="28" rx="2" stroke="currentColor" strokeOpacity=".45" fill={i>=a?"none":marked&&group%2?"var(--copper)":"var(--jade)"} fillOpacity={marked&&group>=whole?.25:.7}/>
            {!!marked&&i%b===0&&<path d="M3 25V3H24" className={s.axis}/>}
            {!!marked&&group>=whole&&<path d="M4 23L23 4" className={s.axis}/>}
          </g>;
        })}
      </svg>
      <p>{a} cells in groups of {b}. {c?"Corners start groups. Slashes mark leftovers.":""}</p>
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide groups":"Mark groups"}</button>
    </div>;
  }
  if(model==="s7DivisionRoutes"){
    const [top,next]=routes(v)[e-1],heading=["Use common units","Scale both quantities","Use the reciprocal"][e-1];
    return <div className={s.lab}>
      <svg viewBox="0 0 370 212" role="img" aria-label={a+"/"+b+" divided by "+c+"/"+d+". "+heading+". "+top+", then "+next}>
        <text x="185" y="30" textAnchor="middle" style={{fontSize:24}}>{a}/{b} ÷ {c}/{d}</text>
        <path d="M185 45v23l-6 -6m6 6 6-6" className={s.line}/>
        <text x="185" y="99" textAnchor="middle">{heading}</text>
        <text x="185" y="138" textAnchor="middle" style={{fontSize:21}}>{top}</text>
        <text x="185" y="184" textAnchor="middle" style={{fontSize:21}}>{next}</text>
      </svg>
      {["Common units","Scale both","Reciprocal"].map((name,i)=><button type="button" key={i} aria-pressed={i+1===e} onClick={()=>change(4,i+1)}>{name}</button>)}
    </div>;
  }
  const {x,y,result}=compareOne(v),k=298/Math.max(x,y),scale=298/Math.max(2,x/y);
  return <div className={s.lab}>
    <svg viewBox="0 0 370 270" role="img" aria-label={"Amount "+a+"/"+b+" and group size "+c+"/"+d+(e?". Quotient "+result:"")}>
      {[x,y].map((len,i)=><g key={i} transform={"translate(34 "+(40+62*i)+")"}>
        <text y="-12">{i?"Group "+c+"/"+d:"Amount "+a+"/"+b}</text>
        <rect width={len*k} height="18" fill={i?"var(--copper)":"var(--jade)"}/>
      </g>)}
      <text x="34" y="159">Number of groups · {e?result:"?"}</text>
      <path d="M34 204H332M34 194v20" className={s.axis}/>
      <path d={"M"+(34+scale)+" 175V223"} className={s.guide}/>
      {!!e&&<circle cx={34+scale*x/y} cy="204" r="7" className={s.point}/>}
      <text x="34" y="245">0</text>
      <text x={34+scale} y={scale<20?189:245} textAnchor={scale<20?"start":"middle"}>1</text>
    </svg>
    <button type="button" onClick={()=>change(4,1-e)}>{e?"Hide quotient":"Reveal quotient"}</button>
  </div>;
}
