import type {ActivityProps} from "@/lib/public-activities";
import {shareClue,wholeSets,type RatioSharesModel} from "@/lib/public-s7-sharing-in-a-ratio-tools";
import s from "./curve-plane.module.css";

export default function RatioSharesLab({model,values:v,change}:ActivityProps<RatioSharesModel>){
  const [a,b,n,m,show]=v;
  if(model==="s7WholeSets"){
    const {u,v:w}=wholeSets(v),x=m?u:a,y=m?w:b,unit=324/(x+y);
    const count=Math.floor(n/(x+y)),spare=n-count*(x+y),r=Math.min(12,.42*unit);
    return <div className={s.lab}>
      <p>{m?"Smallest":"Original"} repeat · {x} A and {y} B</p>
      <svg viewBox="0 0 364 144" role="img" aria-label={"Set of "+x+" squares and "+y+" circles. "+spare+" objects left over."}>
        {Array.from({length:x+y},(_,i)=>{
          const cx=20+unit*(i+.5);
          return i<x?<rect key={i} x={cx-r} y={30-r} width={2*r} height={2*r} fill="var(--jade)"/>:
            <circle key={i} cx={cx} cy="30" r={r} fill="var(--copper)"/>;
        })}
        <text x="20" y="78">{count} complete · {spare} towards the next</text>
        {Array.from({length:x+y},(_,i)=><rect key={i} x={20+unit*i} y="94" width={unit} height="28" className={s.axis} style={{fill:i<spare?"var(--jade)":"none"}}/>)}
      </svg>
      <p>{x*count} A + {y*count} B + {spare} spare = {n}</p>
      <button type="button" onClick={()=>change(3,1-m)}>{m?"Original repeat":"Reduce repeat"}</button>
      <button type="button" disabled={n+x+y-spare>500} onClick={()=>change(2,n+x+y-spare)}>Complete next set</button>
    </div>;
  }
  const info=shareClue(v),name=["Total","A","B","Gap"][m-1],step=302/(m===1?a+b:Math.max(a,b));
  const start=40+(m===4?Math.min(a,b)*step:0);
  return <div className={s.lab}>
    <p>{name} = {n} · {info?info.parts+" equal parts":"No solution with this gap"}</p>
    <svg viewBox="0 0 364 183" role="img" aria-label={"A has "+a+" boxes, B has "+b+". "+name+" is "+n}>
      {[a,b].map((length,i)=>{
        const x=40+(i&&m===1?a*step:0);
        return <g key={i} transform={"translate("+x+" "+(12+i*53)+")"}>
          <text x={14-x} y="25">{i?"B":"A"}</text>
          {Array.from({length},(_,j)=><rect key={j} x={step*j} width={step} height="36" className={i?s.span:s.line} style={{strokeWidth:2}}/>)}
        </g>;
      })}
      {info&&<path d={"M"+start+" 113v14h"+step*info.parts+"v-14"} className={s.axis}/>}
      <text x="182" y="160" textAnchor="middle">{name} = {n}</text>
    </svg>
    {show===1&&info&&<p>One part {info.unit} · A {info.first} · B {info.second} · sum {info.total}</p>}
    <button type="button" onClick={()=>change(3,m%4+1)}>Move bracket</button>
    <button type="button" onClick={()=>change(4,1-show)}>{show?"Hide shares":"Show shares"}</button>
  </div>;
}
