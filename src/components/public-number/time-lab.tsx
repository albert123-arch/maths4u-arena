import type {ActivityProps} from "@/lib/public-activities";
import {buses,duration,interval,stamp,trains,transferPlan,type TimeModel} from "@/lib/public-time-tools";
import s from "./time-lab.module.css";

type Props=ActivityProps<TimeModel>;
function Transfers({values,change}:Props){
  const [a,b,c,d]=values,p=transferPlan(values);
  const x=(n:number)=>36+(n-420)*3.5;
  return <>
    <table>
      <caption>Morning services · scheduled times</caption>
      <thead><tr><th scope="col">Select</th><th scope="col">From</th><th scope="col">To</th></tr></thead>
      {[buses,trains].map((rows,k)=><tbody key={k}>
        <tr><th colSpan={3} scope="rowgroup">{k?"Train · station to museum":"Bus · park to station"}</th></tr>
        {rows.map(([from,to],i)=><tr key={i} className={(k?b:a)===i+1?s.current:undefined}>
          <th scope="row"><button type="button" aria-pressed={(k?b:a)===i+1} onClick={()=>change(k,i+1)}>{k?"T":"B"}{i+1}</button></th>
          <td>{stamp(from).clock}</td><td>{stamp(to).clock}</td>
        </tr>)}
      </tbody>)}
    </table>
    <p>Bus delay {d} min · walk {c} min</p>
    <svg role="img" viewBox="0 0 520 209" aria-label={"Bus reaches station "+stamp(p.land).clock+", platform ready "+stamp(p.ready).clock+", train leaves "+stamp(p.train).clock}>
      <text x="260" y="23">Bus and walk</text>
      <rect x={x(p.leave)} y="37" height="26" width={x(p.land)-x(p.leave)} className={s.solid}/>
      <rect x={x(p.land)} y="37" height="26" width={c*3.5} className={s.hatched}/>
      <path d={"M"+x(p.ready)+" 30V149"} className={s.guide}/>
      <rect x={x(p.train)} y="89" height="26" width={x(p.finish)-x(p.train)} className={s.solid}/>
      <text x="88" y="110">Train</text>
      <path className={s.axis} d="M36 149H484"/>
      {[0,30,60,90,120].map(t=><g key={t}>
        <path className={s.axis} d={"M"+x(420+t)+" 144v15"}/>
        <text x={x(420+t)} y="188">{stamp(420+t).clock}</text>
      </g>)}
    </svg>
  </>;
}

export default function TimeLab(props:Props){
  const {model,values,change}=props,[a,b,c,d,e]=values;
  if(model==="tmTrain")return <div className={s.lab}><Transfers {...props}/></div>;
  if(model==="tmFace"){
    const time=stamp(a);
    return <div className={s.lab}>
      <p>{b?time.clock+" · "+time.short:time.h<12?"Before noon":"Noon or later"}</p>
      <svg role="img" viewBox="0 0 320 320" className={s.clock} aria-label={"Analogue clock at "+time.short}>
        <circle className={s.face} cx="160" cy="160" r="151"/>
        {Array.from({length:60},(_,i)=><path key={i} transform={"rotate("+i*6+" 160 160)"} d={i%5===0?"M160 14v15":"M160 14v6"} className={s.axis}/>)}
        {Array.from({length:12},(_,i)=><text key={i} x={160+111*Math.sin(i*Math.PI/6)} y={168-111*Math.cos(i*Math.PI/6)}>{i||12}</text>)}
        <path className={s.hour} transform={"rotate("+(time.h%12*30+time.m/2)+" 160 160)"} d="M160 160V88"/>
        <path className={s.minute} transform={"rotate("+time.m*6+" 160 160)"} d="M160 160V66"/>
        <circle cx="160" cy="160" r="7" fill="currentColor"/>
      </svg>
      <button type="button" onClick={()=>change(0,(a+5)%1440)}>Add 5 min</button>
      <button type="button" onClick={()=>change(0,(a+720)%1440)}>Add 12 h</button>
      <button type="button" aria-pressed={!!b} onClick={()=>change(1,1-b)}>{b?"Hide digital":"Show digital"}</button>
    </div>;
  }
  if(model==="tmSpan"){
    const {start,end,low,high}=interval(values);
    const boundary=low<0?0:1440,cross=high>=boundary,ratio=440*(boundary-low)/c;
    return <div className={s.lab}>
      <p>{d?"Given finish":"Given start"} · {stamp(60*a+b).clock} · {duration(c)}</p>
      <svg role="img" viewBox="0 0 520 203" aria-label={start.clock+" "+start.when+" to "+end.clock+" "+end.when}>
        <rect x="40" y="84" width="440" height="32" className={s.solid}/>
        {cross&&<>
          <rect x={40+ratio} y="84" width={440-ratio} height="32" className={s.hatched}/>
          <path className={s.guide} d={"M"+(40+ratio)+" 56V124"}/>
          <text x={Math.max(64,Math.min(456,40+ratio))} y="41">00:00</text>
        </>}
        <text x="70" y="153">{start.clock}</text><text x="450" y="153">{end.clock}</text>
        <text x="83" y="185">{start.when}</text><text x="432" y="185">{end.when}</text>
      </svg>
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Use as start":"Use as finish"}</button>
      <button type="button" disabled={c>1380} onClick={()=>change(2,c+60)}>Add one hour</button>
    </div>;
  }
  const pay=model==="tmPay",width=pay?c:b+c,pause=pay?d:c,moving=width-pause;
  const finish=stamp(60*a+b+c);
  return <div className={s.lab}>
    <p>{pay?stamp(60*a+b).clock+" to "+finish.clock+" ("+finish.when+") · $"+e+"/h":a+" km · "+duration(width)+" in total"}</p>
    <svg role="img" viewBox="0 0 520 170" aria-label={(pay?"Paid ":"Moving ")+moving+" min, "+(pay?"unpaid ":"stopped ")+pause+" min"}>
      <text x="135" y="31">{pay?"Paid":"Moving"} · {moving} min</text>
      <text x="392" y="31">{pay?"Unpaid":"Stop"} · {pause} min</text>
      <rect x="35" y="51" height="42" width={450*moving/width} className={s.solid}/>
      <rect x={35+450*moving/width} y="51" height="42" width={450*pause/width} className={s.hatched}/>
      <path className={s.axis} d="M35 113v12h450v-12"/>
      <text x="260" y="157">Total · {width} min</text>
    </svg>
    <button type="button" onClick={()=>change(pay?3:2,pause?0:30)}>{pause?"Remove break":"Add 30 min break"}</button>
  </div>;
}
