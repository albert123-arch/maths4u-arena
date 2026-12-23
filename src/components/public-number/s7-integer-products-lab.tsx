import type {ActivityProps} from "@/lib/public-activities";
import {factFamily,frameProducts,stopList,wheelDivisors,wheelTotals,type IntegerProductsModel} from "@/lib/public-s7-integer-products-tools";
import s from "./curve-plane.module.css";

const num=(x:number)=>String(x).replace("-","−");
const labelStyle={fontSize:21};
export default function IntegerProductsLab({model,values:v,change}:ActivityProps<IntegerProductsModel>){
  if(model==="ipTrail"){
    const [step,n,show]=v,points=stopList(v);
    const x=(i:number)=>step===0?210:step>0?32+356*i/(n||1):388-356*i/(n||1);
    return <div className={s.lab}>
      <p>{n} jumps of {num(step)} from 0</p>
      <svg viewBox="0 0 420 151" role="img" aria-label={step&&n?"Equal jumps through "+points.map((p,i)=>!show&&i===n?"unknown":p).join(", "):"No movement from zero"}>
        <path d="M15 80H405" className={s.axis}/>
        {(step?points:[0]).map((p,i)=>{
          const z=x(i),a=x(i-1),k=Math.sign(step);
          return <g key={i}>
            {i>0&&<>
              <path d={"M"+a+" 75 Q"+(z+a)/2+" -23 "+z+" 75"} className={s.line}/>
              <path d={"M"+(z-10*k)+" 70L"+z+" 75l"+(-2*k)+" -12"} className={s.line}/>
            </>}
            <circle cx={z} cy="80" r="6" className={i===n?s.point:s.partner}/>
            {(n<8||i%2===0||i===n)&&<text x={z} y={i%2?137:109} textAnchor="middle">{!show&&i===n&&i?"?":num(p)}</text>}
          </g>;
        })}
      </svg>
      <button type="button" onClick={()=>change(1,Math.min(12,n+1))} disabled={n===12}>One more jump</button>
      <button type="button" onClick={()=>change(0,-step)}>Reverse step</button>
      <button type="button" onClick={()=>change(2,show?0:1)}>{show?"Cover end":"Reveal end"}</button>
    </div>;
  }
  if(model==="ipFacts"){
    const [n,a,total]=factFamily(v),left=v[2]===1?"?":num(a),right=v[2]===2?"?":num(total);
    return <div className={s.lab}>
      <svg viewBox="0 0 370 220" role="img" aria-label={"Each "+left+" times "+n+" gives "+right+". Divide the total by "+n+" to go back."}>
        {["Each","Total"].map((t,i)=><g key={t}>
          <text x={i?309:61} y="55" textAnchor="middle">{t}</text>
          <rect x={i?256:8} y="72" width="106" height="76" rx="9" className={s.axis}/>
          <text x={i?309:61} y="118" textAnchor="middle" style={labelStyle}>{i?right:left}</text>
        </g>)}
        <path d="M113 88Q185 10 256 88l-16 -3m16 3l-3 -16" className={s.line}/>
        <path d="M256 132Q185 210 113 132l16 3m-16 -3l3 16" className={s.span}/>
        <text x="185" y="30" textAnchor="middle" style={labelStyle}>× {n}</text>
        <text x="185" y="204" textAnchor="middle" style={labelStyle}>÷ {n}</text>
      </svg>
      {["Show both","Hide each","Hide total"].map((t,i)=><button type="button" key={t} aria-pressed={v[2]===i} onClick={()=>change(2,i)}>{t}</button>)}
    </div>;
  }
  const wheel=model==="ipWheel",index=wheel?1:4,hidden=!!v[index],centre=hidden?"?":num(v[0]);
  const edges=wheel?wheelTotals(v[0]):frameProducts(v.slice(0,4));
  const corners=v.slice(0,4).map((x,i)=>"ABCD"[i]+" "+(hidden?"?":num(x)));
  const alt=wheel?"Centre "+centre+". Outside totals clockwise from top "+edges.map((e,i)=>e+" divided by "+wheelDivisors[i]).join(", "):"Corners from top left "+corners.join(", ")+". Products clockwise from top "+edges.join(", ");
  return <div className={s.lab}>
    <p>{wheel?"Outside ÷ spoke = centre":"Multiply neighbouring corners"}</p>
    <svg viewBox="0 0 360 300" role="img" aria-label={alt}>
      {wheel?<g>
        <path d="M180 26V274M49 150H311" className={s.axis}/>
        <circle cx="180" cy="150" r="33" stroke="currentColor" strokeWidth="2" fill="var(--page)"/>
        <text x="180" y="157" textAnchor="middle" style={labelStyle}>{centre}</text>
        {wheelDivisors.map((d,i)=><text key={i} x={[204,253,204,106][i]} y={[87,137,225,137][i]} textAnchor="middle">÷ {d}</text>)}
      </g>:<g>
        <path d="M49 50H311V250H49Z" className={s.axis}/>
        {corners.map((t,i)=><text key={i} x={i===0||i===3?49:311} y={i<2?30:285} textAnchor="middle">{t}</text>)}
      </g>}
      {edges.map((e,i)=>{
        const x=[180,311,180,49][i],y=[wheel?26:50,150,wheel?274:250,150][i];
        return <g key={i}>
          <rect x={x-40} y={y-21} width="80" height="42" rx="8" fill="var(--page)" stroke="var(--jade)" strokeWidth="3"/>
          <text x={x} y={y+7} textAnchor="middle" style={labelStyle}>{num(e)}</text>
        </g>;
      })}
    </svg>
    <button type="button" onClick={()=>change(index,hidden?0:1)}>{hidden?"Reveal":"Hide"} {wheel?"centre":"corners"}</button>
  </div>;
}
