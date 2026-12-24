import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {betweenTicks,cardOrder,orders,type LineOrderingModel} from "@/lib/public-s8-ordering-fractions-tools";
import {value} from "@/lib/public-fractions-tools";

export default function LineOrderingLab({model,values:v,change}:ActivityProps<LineOrderingModel>){
  const [a,b,c,d,k]=v;
  if(model==="s8StepCards"){
    const sorted=cardOrder(a),cards=orders[a-1],shown=c&&b===3;
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 420 215" aria-label={cards.map(([n,q],i)=>"Card "+(i+1)+" "+(i<b?value(n,q):"hidden")).join(". ")+(shown?". Increasing order "+sorted.map(t=>t.id).join(", "):"")}>
        {cards.map(([n,q],i)=><g key={i} transform={"translate("+(i*137+12)+" 11)"}>
          <rect width="119" height="113" rx="6" className={i<b?s.line:s.axis}/>
          <text x="60" y="32" textAnchor="middle">Card {i+1}</text>
          <text x="60" y="84" textAnchor="middle" style={{fontSize:24}}>{i<b?value(n,q):"?"}</text>
        </g>)}
        <path className={s.axis} d="M24 182H397l-9 -7m9 7 -9 7"/>
        {shown?sorted.map((t,i)=><text key={t.id} x={68+i*137} y="169" textAnchor="middle">Card {t.id}</text>):
          <text x="210" y="169" textAnchor="middle">Least to greatest</text>}
      </svg>
      <button type="button" onClick={()=>change(1,(b+1)%4)}>{b===3?"Cover cards":"Uncover a card"}</button>
      <button type="button" disabled={b!==3} aria-pressed={!!shown} onClick={()=>change(2,1-c)}>Show order</button>
    </div>;
  }
  const A=a/b,B=c/d,gap=Math.abs(A-B),middle=(A+B)/2,grid=model==="s8Between";
  const span=grid||k?Math.max(1e-6,gap||1):Math.max(1,A,B)-Math.min(0,A,B);
  const centre=grid||k?middle:(Math.max(1,A,B)+Math.min(0,A,B))/2;
  const pos=(x:number)=>228+320*(x-centre)/span;
  const ticks=grid?betweenTicks(v):null,count=ticks?.count??0;
  const marks=ticks&&count<=35?Array.from({length:count},(_,i)=>ticks.first+i):[];
  return <div className={s.lab}>
    <svg viewBox="0 0 456 212" role="img" aria-label={"A equals "+value(a,b)+", B equals "+value(c,d)+(grid?". Grid in parts of 1/"+k+". "+count+" strictly inside.":"")}>
      <path className={s.axis} d="M12 106H444l-11 -8m11 8 -11 8"/>
      {pos(0)>20&&pos(0)<431&&<path className={s.guide} d={"M"+pos(0)+" 62v87"}/>}
      {marks.map(n=><circle key={n} cx={pos(n/k)} cy="106" r="4" className={s.dot}/>)}
      {count>35&&<path className={s.guide} d="M76 98H380"/>}
      {[A,B].map((x,i)=><g key={i}>
        <path className={i?s.span:s.line} d={"M"+pos(x)+" 106v"+(i?grid||k?"52":"13m0 23v16":"-52")}/>
        <text textAnchor="middle" x={pos(x)} y={i?184:37}>{i?"B = "+value(c,d):"A = "+value(a,b)}</text>
      </g>)}
      {!grid&&!k&&[0,1].map(t=><text textAnchor="middle" key={t} x={pos(t)} y="134">{pos(1)-pos(0)>32?t:""}</text>)}
    </svg>
    {grid?<><p>{count>35?count+" interior points. Try a coarser grid.":marks.length?marks.slice(0,8).map(n=>n+"/"+k).join(", ")+(count>8?" …":""):"No interior point on this grid."}</p>
      <button type="button" disabled={k>75} onClick={()=>change(4,k*2)}>Double the denominator</button></>:
      <button type="button" aria-pressed={!!k} onClick={()=>change(4,1-k)}>Zoom to interval</button>}
  </div>;
}
