import type {ActivityProps} from "@/lib/public-activities";
import {drive,limitsOfTriangle,rounded,spring,twoBlue,type FinalStructuredModel} from "@/lib/public-units-4-6-structured-questions-tools";
import s from "./curve-plane.module.css";

export default function FinalStructuredLab({model,values:v,change}:ActivityProps<FinalStructuredModel>){
  if(model==="suBounds"){
    const {x,y,limit,area,square}=limitsOfTriangle(v);
    const factor=216/(Math.max(v[0],v[1])+.5),w=x*factor,h=y*factor;
    return <div className={s.lab}>
      <p>Recorded to the nearest centimetre</p>
      <svg viewBox="0 0 360 292" role="img" aria-label={"Right triangle with legs "+x+" and "+y+" cm. "+(limit?"Upper limit only.":"Possible measurements.")}>
        <path d={"M93 241h"+w+"L93 "+(241-h)+"Z"} className={limit?s.other:s.line}/>
        <path d="M93 230h11v11" className={s.axis}/>
        <text x={93+w/2} y="271" textAnchor="middle">{x} cm</text>
        <text x="82" y={247-h/2} textAnchor="end">{y} cm</text>
        <text x={109+w/2} y={226-h/2}>c</text>
      </svg>
      {[0,1].map(i=><div key={i}>
        <p>{i?"Height":"Base"} · {v[i]-.5} ≤ {i?"b":"a"} &lt; {v[i]+.5}</p>
        {["Lower","Recorded","Upper"].map((word,j)=><button type="button" key={word} aria-label={(i?"Height ":"Base ")+word} aria-pressed={v[i+2]===j} onClick={()=>change(i+2,j)}>{word}</button>)}
      </div>)}
      <p>{limit?"Limit only":"Possible"} · c² = {square} · area = {area} cm²</p>
    </div>;
  }
  if(model==="suSpring"){
    const [x,k,energy]=v,length=90+16*x;
    const output=(t:number)=>energy?spring([t,k]).energy:spring([t,k]).force;
    const max=output(12),plot=(t:number)=>(62+23*t)+","+(270-154*output(t)/max);
    return <div className={s.lab}>
      <div>{["Force","Energy"].map((word,j)=><button type="button" aria-pressed={j===energy} key={word} onClick={()=>change(2,j)}>{word}</button>)}</div>
      <svg viewBox="0 0 370 332" role="img" aria-label={"Spring extension "+x+" cm, "+(energy?"energy "+output(x)+" J":"force "+output(x)+" N")}>
        <path d="M25 10V72M25 41h10" className={s.axis}/>
        <polyline points={Array.from({length:25},(_,i)=>(35+i*length/24)+","+(i===0||i===24?41:i%2?18:64)).join(" ")} className={s.line}/>
        <path d={"M"+(35+length)+" 41h22"} className={s.span}/>
        <path d="M62 107V270H348" className={s.axis}/>
        <text x="67" y="97">{energy?"Energy (J)":"Force (N)"}</text>
        <text x="52" y="122" textAnchor="end">{max}</text>
        <polyline points={Array.from({length:49},(_,i)=>plot(i/4)).join(" ")} className={s.line}/>
        <line x1={62+23*x} y1="270" x2={62+23*x} y2={270-154*output(x)/max} className={s.guide}/>
        <circle cx={62+23*x} cy={270-154*output(x)/max} r="6" className={s.point}/>
        {[0,3,6,9,12].map(t=><text key={t} x={62+23*t} y="293" textAnchor="middle">{t}</text>)}
        <text x="200" y="322" textAnchor="middle">Extension (cm)</text>
      </svg>
      <p>{x} cm · {energy?output(x)+" J":output(x)+" N"}</p>
    </div>;
  }
  if(model==="suBag"){
    const [r,b,d]=v,{n,p,delta,top,bottom}=twoBlue(v);
    return <div className={s.lab}>
      <p>Two blues without replacement</p>
      <svg viewBox="0 0 360 215" role="img" aria-label={b+" of "+n+" are blue. After blue, "+(b-1)+" of "+(n-1)+" are blue."}>
        {[0,1].map(i=><g key={i} transform={"translate(0 "+(i*105)+")"}>
          <text x="10" y="24">{i?"After blue":"Initially"} · {r} red and {b-i} blue</text>
          {Array.from({length:n-i},(_,j)=><circle key={j} cx={14+23*(j%15)} cy={51+28*Math.floor(j/15)} r="9" fill={j<r?"#d44b47":"#256cce"} stroke="currentColor"/>)}
        </g>)}
      </svg>
      <p>{b}/{n} × {b-1}/{n-1} = {p}</p>
      <p>{d} × {top} {delta===0?"=":delta>0?">":"<"} {bottom}</p>
      <div><button type="button" disabled={r===1} onClick={()=>change(0,r-1)}>Remove red</button>
        <button type="button" disabled={r===18} onClick={()=>change(0,r+1)}>Add red</button></div>
    </div>;
  }
  const [km,,,,,total]=v,{time,stops,end,away,travelled}=drive(v);
  const x=(t:number)=>49+284*t/end,y=(d:number)=>238-186*d/(total?2*km:km);
  const distance=total?travelled:away,heights=[0,km,km,total?2*km:0];
  const label=total?"Distance travelled":"Distance from home";
  return <div className={s.lab}>
    <div>{["From home","Total distance"].map((word,i)=><button type="button" key={word} aria-pressed={i===total} onClick={()=>change(5,i)}>{word}</button>)}</div>
    <svg viewBox="0 0 365 298" role="img" aria-label={label+" in kilometres. "+stops.map((t,i)=>t+" min, "+heights[i]+" km").join(". ")}>
      <path d="M49 39V238H351" className={s.axis}/>
      <text x="49" y="24">{label} (km)</text>
      <text x="39" y={y(km)+6} textAnchor="end">{km}</text>
      {!!total&&<text x="39" y="58" textAnchor="end">{2*km}</text>}
      <polyline points={stops.map((t,i)=>x(t)+","+y(heights[i])).join(" ")} className={s.line}/>
      <path d={"M49 "+y(distance)+"H"+x(time)+"V238"} className={s.guide}/>
      <circle cx={x(time)} cy={y(distance)} r="6" className={s.point}/>
      <text x="49" y="261" textAnchor="middle">0</text><text x="333" y="261" textAnchor="middle">{end}</text>
      <text x="191" y="286" textAnchor="middle">Time (min)</text>
    </svg>
    <p>{time} min · {rounded(distance)} km</p>
    <div>{["Start","Arrive","Leave","Finish trip"].map((word,i)=><button type="button" key={word} onClick={()=>change(4,stops[i])}>{word}</button>)}</div>
    <table><caption>Journey checkpoints</caption><tbody>
      <tr><th scope="row">min</th>{stops.map(t=><td key={t}>{t}</td>)}</tr>
      <tr><th scope="row">km</th>{heights.map((d,i)=><td key={i}>{d}</td>)}</tr>
    </tbody></table>
  </div>;
}
