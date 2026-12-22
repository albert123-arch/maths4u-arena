import type {ActivityProps} from "@/lib/public-activities";
import {corrected,crossings,label,polyText,type CompletingModel} from "@/lib/public-completing-tools";
import {value} from "@/lib/public-fractions-tools";
import s from "./completing-lab.module.css";

const tick=[-6,-4,-2,0,2,4,6];
const X=(offset:number)=>215+28*offset;
const bracket=(m:number)=>m===0?"x²":"(x "+(m<0?"+":"−")+" "+Math.abs(m)+")²";

export default function CompletingLab({model,values:v,change}:ActivityProps<CompletingModel>){
  if(model==="csTiles"){
    const [h,x,r]=v,scale=252/Math.max(x,x+h),base=x*scale,side=(x+h)*scale;
    const u=Math.min(base,side),strip=Math.abs(h)*scale,paint=h<0?s.cut:s.extra;
    return <div className={s.lab}>
      <p>{label(x)}² {h<0?"−":"+"} 2 × {x} × {Math.abs(h)} {r?" + "+h*h:""}</p>
      <svg viewBox="0 0 430 305" role="img" aria-label={"Side "+x+". Two strips of width "+Math.abs(h)+(h<0?" cut away":" added")+". Corner "+(r?"restored":"pending")}>
        <g transform="translate(88 32)">
          <rect className={s.base} width={base} height={base}/>
          <rect className={paint} x={u} width={strip} height={base}/>
          <rect className={paint} y={u} width={base} height={strip}/>
          <rect className={r?s.corner:s.grid} x={u} y={u} width={strip} height={strip}/>
          <text x={base/2} y="-10">{x}</text>
          {!!h&&<><text x={u+strip/2} y={-10} dx={h<0?36:0}>{label(h)}</text>
            <text x="-38" y={u+strip/2+7}>{label(h)}</text></>}
          <path d={"M0 0H"+side+"V"+side+"H0Z"} className={s.curve}/>
        </g>
      </svg>
      <p>{h<0?"The cuts overlap. Add back one overlap.":h?"Fill the gap between the strips.":"The original square is unchanged."}</p>
      <button type="button" onClick={()=>change(0,-h||-2)}>Reverse shift</button>
      <button type="button" aria-pressed={!!r} onClick={()=>change(2,1-r)}>{r?"Undo correction":"Add corner"}</button>
    </div>;
  }
  if(model==="csMatch"){
    const [a,b,c,x]=v,t=corrected(v);
    const top=t?[a*x*x,b*x,c]:[b*x,c],bottom=t?[t.square/t.divisor,t.offset/t.divisor]:top;
    const span=Math.max(1,...[top,bottom].flatMap(row=>row.map((_,i)=>Math.abs(row.slice(0,i+1).reduce((a,b)=>a+b,0)))));
    const pos=(n:number)=>215+n*166/span;
    return <div className={s.lab}>
      <p>{polyText(v)} · x = {label(x)}</p>
      <svg viewBox="0 0 430 258" role="img" aria-label={"Signed sums at x = "+x+". "+(t?"Both end at "+t.total:"No squared term.")}>
        <path className={s.grid} d="M215 29V228"/><text x="215" y="23">0</text>
        {[top,bottom].map((row,j)=>row.map((amount,i)=>{
          const from=row.slice(0,i).reduce((a,b)=>a+b,0),y=36+j*110+i*29;
          return <g key={j+"-"+i}>
            <rect x={pos(Math.min(from,from+amount))} y={y} height="22" width={Math.abs(amount)*166/span} className={amount<0?s.cut:s.extra}/>
            <circle cx={pos(from+amount)} cy={y+11} r="5" fill="currentColor"/>
          </g>;
        }))}
        <path className={s.line} d={"M"+pos(a*x*x+b*x+c)+" 28v195"}/>
        <text x="215" y="249">Dashed line · common total</text>
      </svg>
      <table><caption>Contributions in order</caption><tbody>
        <tr><th scope="row">Expanded</th><td>{top.map(label).join(", ")}</td></tr>
        {t&&<tr><th scope="row">Square form</th><td>{value(t.square,t.divisor)}, {value(t.offset,t.divisor)}</td></tr>}
      </tbody></table>
      {!t&&<p>Choose a non-zero a to complete a square.</p>}
      <button type="button" onClick={()=>change(1,-b||2)}>Reverse b</button>
      <button type="button" onClick={()=>change(3,x<8?x+1:-8)}>Next input</button>
    </div>;
  }
  const [m,k,flag,y]=v,graph=model==="csVertex",a=flag?1:-1;
  const d=graph?a*(y-k):k,points=crossings(m,d);
  const Y=(offset:number)=>180-4*offset;
  const eq=graph?"y = "+(a<0?"−":"")+bracket(m)+(k<0?" − ":" + ")+Math.abs(k):bracket(m)+" = "+label(d);
  return <div className={s.lab}>
    <p>{eq}</p>
    <svg viewBox={"0 0 430 "+(graph?425:168)} role="img" aria-label={eq+(graph?". Horizontal line y = "+y+".":". Centre "+m+".")+((graph||flag)?" Solutions "+(points.map(label).join(", ")||"none"):"")}>
      {graph?<><path d="M215 13V351M30 180H400" className={s.grid}/>
        <path d={"M47 "+Y(a*36)+"Q215 "+Y(-a*36)+" 383 "+Y(a*36)} className={s.curve}/>
        <path className={s.line} d={"M24 "+Y(y-k)+"H406"}/>
        <circle cx="215" cy="180" r="5" fill="currentColor"/>
        <text x="215" y={a>0?222:153}>({label(m)}, {label(k)})</text>
      </>:<><path className={s.edge} d="M22 100H408"/><text x="215" y="28">Centre {label(m)}</text>
        <path className={s.grid} d="M215 39V110"/>
        {!!flag&&d>0&&<path className={s.line} d={"M"+X(-Math.sqrt(d))+" 98V60H"+X(Math.sqrt(d))+"V98"}/>}
      </>}
      {(graph||!!flag)&&points.map(x=><circle key={x} className={s.dot} cx={X(x-m)} cy={graph?Y(y-k):100} r="8"/>)}
      {tick.map(t=><g key={t} transform={"translate("+X(t)+" "+(graph?357:100)+")"}>
        <path className={s.edge} d="M0 0V10"/><text y={t%4===0?34:58} fontSize="18">{label(m+t)}</text>
      </g>)}
    </svg>
    {graph?<><p>Dashed line y = {label(y)} · x values below</p>
      <button type="button" onClick={()=>change(3,k)}>Through the turn</button>
      <button type="button" onClick={()=>change(2,1-flag)}>Reflect curve</button></>:<>
      <button type="button" aria-pressed={!!flag} onClick={()=>change(2,1-flag)}>{flag?"Hide points":"Show points"}</button>
      <button type="button" onClick={()=>change(1,0)}>Set d to zero</button>
    </>}
  </div>;
}
