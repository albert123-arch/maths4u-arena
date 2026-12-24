import type {ActivityProps} from "@/lib/public-activities";
import {imageAt,linear,lineFamily,windowSegment,type FunctionGraphsModel,type Rule} from "@/lib/public-s7-graphs-of-functions-tools";
import s from "./curve-plane.module.css";

const list=(n:number)=>Array.from({length:n},(_,i)=>i);
const name=({m,c}:Rule)=>"y = "+(m===0?"0":(m===1?"":m===-1?"−":String(m))+"x")+(c?(c>0?" + ":" − ")+Math.abs(c):"");
export default function FunctionGraphsLab({model,values:v,change}:ActivityProps<FunctionGraphsModel>){
  const [a,b,c,d,e]=v;
  if(model==="s7GraphDomain"){
    const ok=!!c||Number.isInteger(b);
    return <div className={s.lab}>
      <p>y = {a}x · {c?"measured length":"whole items"}</p>
      <svg viewBox="0 0 360 302" role="img" aria-label={"Rate "+a+(c?", line segment":", whole inputs only")+(ok?", trial ("+b+", "+b*a+")":", trial not permitted")}>
        {list(6).map(i=><g key={i}>
          <path d={"M48 "+(258-46*i)+"H328M"+(48+i*56)+" 28V258"} className={i?s.grid:s.axis}/>
          <text x={48+i*56} y="282" textAnchor="middle">{i}</text><text x="37" y={264-46*i} textAnchor="end">{a*i}</text>
        </g>)}
        <text x="340" y="264">x</text><text x="44" y="19">y</text>
        {c?<path d="M48 258L328 28" className={s.line}/>:list(6).map(i=><circle key={i} cx={48+i*56} cy={258-46*i} r="6" className={s.partner}/>)}
        {ok&&<circle cx={48+b*56} cy={258-b*46} r="10" className={s.span}/>}
      </svg>
      {!ok&&<p>Half an item is outside this model.</p>}
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Use whole items":"Allow lengths"}</button>
    </div>;
  }
  const build=model==="s7BuildLine",test=model==="s7PointGap";
  const rules=build||test?[linear(a,b)]:lineFamily(v),rule=rules[0],x=build||test?c:d,ys=rules.map(r=>imageAt(r,x));
  const step=build?d:Math.max(1,Math.ceil(Math.max(test?Math.abs(d):0,...rules.map(r=>5*Math.abs(r.m)+Math.abs(r.c)))/5));
  const X=(u:number)=>188+28*u,Y=(u:number)=>166-28*u/step;
  const points=[x-1,x,x+1].map(i=>[i,imageAt(rule,i)]),inside=(y:number)=>Math.abs(y)<=step*5;
  const title=rules.length===1?name(rule):"A solid · "+name(rule)+" / B dashed · "+name(rules[1]);
  return <div className={s.lab}>
    <p>{title}</p>
    <svg viewBox="0 0 366 354" role="img" aria-label={title+". Vertical step "+step+(test?". Trial ("+c+", "+d+")":". Read at x = "+x)}>
      {list(11).map(i=><g key={i}>
        <path d={"M48 "+Y(step*(5-i))+"H328M"+X(i-5)+" 26V306"} className={i===5?s.axis:s.grid}/>
        <text x={X(i-5)} y="330" textAnchor="middle">{i-5}</text>
        <text x="38" y={Y(step*(5-i))+6} textAnchor="end">{(5-i)*step}</text>
      </g>)}
      <text x="342" y="172">x</text><text x="184" y="18">y</text>
      {(!build||!!e)&&rules.map((r,i)=>{
        const [lo,hi]=windowSegment(r,step);
        return <line key={i} x1={X(lo)} y1={Y(imageAt(r,lo))} x2={X(hi)} y2={Y(imageAt(r,hi))} className={i?s.other:s.line}/>;
      })}
      {build?points.map(([u,y])=>inside(y)&&<circle key={u} cx={X(u)} cy={Y(y)} r="6" className={s.point}/>):test?<g>
        {!!e&&<><line x1={X(x)} x2={X(x)} y1={Y(d)} y2={Y(ys[0])} className={s.other}/>
          <circle cx={X(x)} cy={Y(ys[0])} r="9" className={s.axis}/></>}
        <circle cx={X(x)} cy={Y(d)} r="6" className={s.point}/>
      </g>:!!e&&<g>
        <line x1={X(x)} x2={X(x)} y1="26" y2="306" className={s.guide}/>
        <circle cx={X(x)} cy={Y(ys[0])} r="6" className={s.partner}/>
        <circle cx={X(x)} cy={Y(ys[1])} r="9" className={s.span}/>
      </g>}
    </svg>
    {build&&<>
      <table><caption>Points to plot</caption><tbody>{["x","y"].map((key,j)=><tr key={key}><th scope="row">{key}</th>{points.map(p=><td key={p[0]}>{p[j]}</td>)}</tr>)}</tbody></table>
      {points.some(p=>!inside(p[1]))&&<p>Increase the vertical scale to see all three points.</p>}
    </>}
    <button type="button" onClick={()=>change(4,1-e)}>{build?(e?"Hide line":"Draw line"):test?(e?"Hide gap":"Show gap"):(e?"Hide readings":"Mark readings")}</button>
  </div>;
}
