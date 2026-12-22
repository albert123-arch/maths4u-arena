import type {ActivityProps} from "@/lib/public-activities";
import {describe,samples,type RangesModel} from "@/lib/public-ranges-tools";
import s from "./ranges-lab.module.css";

type Props=ActivityProps<RangesModel>;

function Dots({row,x,y,r,limit}:{row:number[];x:(n:number)=>number;y:number;r:number;limit?:number}){
  return <>{row.map((n,i)=><circle key={i} r={r} cx={x(n)} cy={y-13-row.slice(0,i).filter(v=>v===n).length*(2*r+4)}
    className={limit!==undefined&&n>limit?s.pale:s.dot}/>)}</>;
}

function Span({values,change}:Props){
  const data=values.slice(0,5),{low,high}=describe(data);
  const x=(n:number)=>40+11*(10+n);
  return <>
    <p>Values · {data.join(", ")}</p>
    <svg role="img" viewBox="0 0 520 240" aria-label={"Readings "+data.join(", ")+(values[5]?", marked from "+low+" to "+high:"")}>
      <path className={s.axis} d="M40 182H480"/>
      <Dots row={data} x={x} y={182} r={5}/>
      {Array.from({length:9},(_,i)=><g key={i}>
        <path d={"M"+(40+i*55)+" 182v9"} className={s.axis}/>
        <text x={40+i*55} y="222">{5*i-10}</text>
      </g>)}
      {!!values[5]&&<g>
        <path d={"M"+x(low)+" 160V60H"+x(high)+"V160"} className={s.span}/>
        <text x={260} y={34}>Least {low} · greatest {high}</text>
      </g>}
    </svg>
    <button type="button" onClick={()=>change(5,1-values[5])}>{values[5]?"Hide span":"Show span"}</button>
    <button type="button" onClick={()=>change(2,values[2]===30?1:30)}>{values[2]===30?"Try 1":"Try 30"}</button>
  </>;
}

function Pair({model,values:[n,mark],change}:Props){
  const {a,b,title}=samples(model,n),goal=model==="rngGoal";
  const x=(v:number)=>58+18*v;
  const label=goal?"At most "+n+" min":mark===1?"Means":mark===2?"Medians":"Each dot is one observation";
  return <>
    <table>
      <caption>{title}</caption>
      <thead><tr><th scope="col">Set</th><th scope="col">Readings</th></tr></thead>
      <tbody>{[a,b].map((v,i)=><tr key={i}><th scope="row">{i?"B":"A"}</th><td>{v.join(", ")}</td></tr>)}</tbody>
    </table>
    <svg role="img" viewBox="0 0 520 312" aria-label={label+". A: "+a.join(", ")+". B: "+b.join(", ")}>
      {Array.from({length:7},(_,i)=><g key={i}>
        <path d={"M"+x(4*i)+" 18V266"} className={s.grid}/>
        <text x={x(4*i)} y="297">{4*i}</text>
      </g>)}
      {[a,b].map((v,i)=>{
        const y=122+134*i,{low,high,mean,median}=describe(v);
        const target=mark===1?mean:median;
        return <g key={i}>
          <text x="24" y={y-25}>{i?"B":"A"}</text>
          <path className={s.axis} d={"M58 "+y+"H490"}/>
          <path className={s.span} d={"M"+x(low)+" "+(y+6)+"H"+x(high)}/>
          <Dots row={v} x={x} y={y} r={8} limit={goal?n:undefined}/>
          {!!mark&&<path className={s.arrow} d={"M"+x(target)+" "+(y-99)+"v26l-8 -9m8 9l8 -9"}/>}
        </g>;
      })}
      {goal&&<path className={s.target} d={"M"+x(n)+" 13V266"}/>}
    </svg>
    <p>{label} · line below each row shows its range</p>
    {goal?<>
      <button type="button" onClick={()=>change(0,5)}>At most 5</button>
      <button type="button" onClick={()=>change(0,9)}>At most 9</button>
    </>:<>
      <button type="button" aria-pressed={mark===1} onClick={()=>change(1,mark===1?0:1)}>Mark means</button>
      <button type="button" aria-pressed={mark===2} onClick={()=>change(1,mark===2?0:2)}>Mark medians</button>
      {model==="rngPair"?<button type="button" onClick={()=>change(0,n%4+1)}>Next pair</button>:
        <button type="button" onClick={()=>change(0,n===10?20:10)}>{n===10?"Try 20":"Try 10"}</button>}
    </>}
  </>;
}

export default function RangesLab(props:Props){
  return <div className={s.lab}>{props.model==="rngSpan"?<Span {...props}/>:<Pair {...props}/>}</div>;
}
