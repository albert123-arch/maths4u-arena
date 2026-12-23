import type {ActivityProps} from "@/lib/public-activities";
import {digitsOf,packs,ranked,road,type OrderingFractionsModel} from "@/lib/public-s7-ordering-fractions-tools";
import {mixed} from "@/lib/public-equivalent-tools";
import s from "./curve-plane.module.css";

export default function OrderingFractionsLab({model,values:v,change}:ActivityProps<OrderingFractionsModel>){
  const [a,b,c,d,e,f]=v;
  if(model==="s7FractionRoad"){
    const {first,last,whole}=road(v),x=(n:number)=>32+324*n/a;
    return <div className={s.lab}>
      <svg viewBox="0 0 388 188" role="img" aria-label={"Route of "+a+" equal parts. A at "+first+" and B at "+last+" intervals. Each part is "+d+" km."}>
        <path d="M32 92H356" className={s.axis}/>
        {Array.from({length:a+1},(_,i)=><path key={i} d={"M"+x(i)+" 81v22"} className={s.axis}/>)}
        <path d={"M32 67H"+x(first)+"V86"} className={s.line}/>
        <path d={"M32 117H"+x(last)+"V98"} className={s.span}/>
        <text x={x(first)} y="48" textAnchor="middle">A</text><text x={x(last)} y="146" textAnchor="middle">B</text>
        <text x="32" y="177" textAnchor="middle">0</text><text x="356" y="177" textAnchor="middle">{whole} km</text>
      </svg>
      <p>A · {first} of {a} intervals. B · {last} of {a} intervals.</p>
      <button type="button" disabled={first>=a} onClick={()=>change(1,first+1)}>Advance A</button>
      <button type="button" disabled={last>=a} onClick={()=>change(2,last+1)}>Advance B</button>
    </div>;
  }
  if(model==="s7DigitRace"){
    const rows=[digitsOf(a,b,e,f),digitsOf(c,d,e,f)],x=rows[0],y=rows[1];
    return <div className={s.lab}>
      <svg viewBox="0 0 380 151" role="img" aria-label={"A "+a+"/"+b+" shown as "+x.label+" and B "+c+"/"+d+" shown as "+y.label+(f?", rounded":", cut off")}>
        {rows.map((r,i)=><g key={i} transform={"translate(0 "+(i*60)+")"}>
          <text x="12" y="31">{i?"B":"A"} · {i?c:a}/{i?d:b}</text>
          <text x="363" y="31" textAnchor="end">{r.label}</text>
          <path d="M10 48H370" className={i?s.span:s.line}/>
        </g>)}
        <text x="190" y="137" textAnchor="middle">{f?"Rounded":"Cut off"} · {e} decimal {e===1?"place":"places"}</text>
      </svg>
      <table><caption>Division before rounding</caption>
        <thead><tr><th scope="col">Place</th><th scope="col">A digit</th><th scope="col">A rem.</th><th scope="col">B digit</th><th scope="col">B rem.</th></tr></thead>
        <tbody>
          <tr><th scope="row">Units</th><td>{Math.floor(a/b)}</td><td>{x.remainders[0]}</td><td>{Math.floor(c/d)}</td><td>{y.remainders[0]}</td></tr>
          {x.digits.map((n,i)=><tr key={i}><th scope="row">{i+1}</th><td>{n}</td><td>{x.remainders[i+1]}</td><td>{y.digits[i]}</td><td>{y.remainders[i+1]}</td></tr>)}
        </tbody>
      </table>
      <p>Rem. means remainder. {rows.map((r,i)=>(i?"B":"A")+(r.last===0?" terminates.":r.cycle?" repeats.":" needs more division.")).join(" ")}</p>
      <button type="button" disabled={e===8} onClick={()=>change(4,e+1)}>Another digit</button>
      <button type="button" onClick={()=>change(5,1-f)}>{f?"Cut off":"Round"}</button>
    </div>;
  }
  const list=c?ranked(a):packs[a-1].map(([n,d],i)=>({n,d,id:i+1})),max=Math.max(...list.map(x=>x.n/x.d));
  return <div className={s.lab}>
    <svg viewBox="0 0 380 260" role="img" aria-label={list.map(x=>"Card "+x.id+" is "+mixed(x.n,x.d).label).join(". ")+". Following card "+b}>
      {list.map(({id,n,d},i)=><g key={id} transform={"translate(0 "+(6+63*i)+")"}>
        {id===b&&<rect x="4" y="0" width="372" height="55" className={s.span} rx="7"/>}
        <text x="15" y="24">Card {id}</text>
        <text x="365" y="24" textAnchor="end">{mixed(n,d).label}</text>
        <path d="M16 40H364" className={s.grid}/>
        <path d={"M16 40h"+348*n/d/max} className={s.line} style={{strokeWidth:8}}/>
      </g>)}
    </svg>
    <button type="button" onClick={()=>change(2,1-c)}>{c?"Restore order":"Sort cards"}</button>
    <button type="button" onClick={()=>change(1,b%4+1)}>Follow next card</button>
  </div>;
}
