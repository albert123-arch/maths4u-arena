import type {ActivityProps} from "@/lib/public-activities";
import {groupOdds,pairGrid,pairRules,rankGame,type ExclusiveModel} from "@/lib/public-s7-mutually-exclusive-outcomes-tools";
import {value} from "@/lib/public-fractions-tools";
import s from "./curve-plane.module.css";

export default function ExclusiveLab({model,values:v,change}:ActivityProps<ExclusiveModel>){
  const [a,b,c,d,e,f]=v;
  if(model==="s7Ranks"){
    const g=rankGame(v),n=g.hidden.length;
    return <div className={s.lab}>
      <p>Showing {g.face} · {n} hidden</p>
      <svg viewBox="0 0 364 130" role="img" aria-label={"Current rank "+g.face+". Turned in order: "+g.seen.join(", ")}>
        {Array.from({length:13},(_,i)=>{
          const rank=i+1;
          return <g key={i} transform={"translate("+(10+50*(i%7))+" "+(6+61*Math.floor(i/7))+")"}>
            <rect width="42" height="52" rx="5" className={g.face===rank?s.span:s.axis}/>
            <text x="21" y="33" textAnchor="middle">{rank}</text>
            {g.seen.includes(rank)&&<path d="M3 48L39 4" className={s.line}/>}
          </g>;
        })}
      </svg>
      <p>Turned · {g.seen.join(" → ")}</p>
      {d===1&&<p>{n?"Lower "+value(g.lower,n)+" · higher "+value(g.higher,n):"End of pack"}</p>}
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide chances":"Show chances"}</button>
      <button type="button" disabled={!n} onClick={()=>change(2,c+1)}>Turn next card</button>
      <button type="button" onClick={()=>change(2,1)}>Replay pack</button>
    </div>;
  }
  if(model==="s7PairGrid"){
    const g=pairGrid(v);
    return <div className={s.lab}>
      <p>{pairRules[a-1]}{a>=3?" · target "+b:""}</p>
      <svg viewBox="0 0 360 346" role="img" aria-label={"Rows and columns from 0 to 9. "+(c?g.count+" marked codes.":"Matches hidden.")}>
        {Array.from({length:10},(_,i)=><g key={i}>
          <text x={51+31*i} y="22" textAnchor="middle">{i}</text>
          <text x="18" y={52+31*i} textAnchor="middle">{i}</text>
        </g>)}
        {g.hits.map((hit,i)=><g key={i} transform={"translate("+(51+31*(i%10))+" "+(46+31*Math.floor(i/10))+")"}>
          <rect x="-15" y="-15" width="30" height="30" className={s.grid}/>
          {c===1&&hit&&<circle r="10" fill="var(--jade)"/>}
        </g>)}
      </svg>
      {c===1&&<p>{g.count} matching codes · chance {g.chance}</p>}
      <button type="button" onClick={()=>change(0,a%5+1)}>Next rule</button>
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide matches":"Mark codes"}</button>
    </div>;
  }
  const {items,total,odds}=groupOdds(v),at=(e-1)%total,step=360/total;
  const label=a+" A, "+b+" B, "+c+" C. Position "+(at+1)+" is "+items[at];
  return <div className={s.lab}>
    <p>{total} positions · {label}</p>
    {d?<svg viewBox="0 0 360 330" role="img" aria-label={"Wheel of equal sectors. "+label}>
      <g transform="translate(180 165)">
        <circle r="143" className={s.axis}/>
        {items.map((item,i)=><g key={i} transform={"rotate("+i*step+")"}>
          {total>1&&<path d="M0 0V-143" className={s.axis} style={{strokeWidth:1}}/>}
          <g transform={"rotate("+step/2+")"}>
            {total<=24?<text y="-106" textAnchor="middle" transform={"rotate("+(-step*(i+.5))+" 0 -112)"}>{item}</text>:
              item==="A"?<circle cy="-116" r="4.5" fill="var(--jade)"/>:
                item==="B"?<path d="M0 -109v-16" className={s.span}/>:<path d="M-3 -109v-16M3 -109v-16" className={s.axis}/>}
          </g>
        </g>)}
        <path transform={"rotate("+(at+.5)*step+")"} d="M-4 0V-68H-9L0 -92 9 -68H4V0Z" fill="var(--copper)"/>
      </g>
    </svg>:<svg viewBox={"0 0 360 "+(8+40*Math.ceil(total/10))} role="img" aria-label={"Equally likely tickets. "+label}>
      {items.map((item,i)=><g key={i} transform={"translate("+(6+35*(i%10))+" "+(6+40*Math.floor(i/10))+")"}>
        <rect width="31" height="35" rx="3" className={at===i?s.span:s.axis}/>
        <text x="16" y="24" textAnchor="middle">{item}</text>
      </g>)}
    </svg>}
    {d===1&&total>24&&<p>A dot · B one line · C two lines</p>}
    {f===1&&<p>A {odds[0]} · B {odds[1]} · C {odds[2]}</p>}
    <button type="button" onClick={()=>change(3,1-d)}>{d?"Use tickets":"Use wheel"}</button>
    <button type="button" onClick={()=>change(4,(at+1)%total+1)}>Next position</button>
    <button type="button" onClick={()=>change(5,1-f)}>{f?"Hide chances":"Show chances"}</button>
  </div>;
}
