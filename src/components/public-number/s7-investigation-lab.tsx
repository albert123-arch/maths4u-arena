import type {ActivityProps} from "@/lib/public-activities";
import {boundaryTest,estimateErrors,kinds,pilotRolls,readTenths,rollData,surveyCards,type InvestigationModel} from "@/lib/public-s7-investigation-tools";
import s from "./curve-plane.module.css";

const range=(n:number)=>Array.from({length:n},(_,i)=>i);

export default function InvestigationLab({model,values:v,change}:ActivityProps<InvestigationModel>){
  const [a,b,c,d]=v;
  if(model==="s7FieldCards"){
    const name=surveyCards[a-1][0];
    return <div className={s.lab}>
      <svg viewBox="0 0 360 142" role="img" aria-label={"Card "+a+" "+name+" · your group "+kinds[b-1]}>
        <rect x="10" y="9" width="340" height="121" rx="9" className={s.line}/>
        <text x="180" y="37" textAnchor="middle">Card {a} of {surveyCards.length}</text>
        <text x="180" y="74" textAnchor="middle" style={{fontSize:22}}>{name}</text>
        <text x="180" y="108" textAnchor="middle">Your group · {kinds[b-1]}</text>
      </svg>
      {kinds.map((label,i)=><button type="button" key={i} onClick={()=>change(1,i+1)} aria-pressed={b===i+1}>{label}</button>)}
      <button type="button" onClick={()=>change(0,a%surveyCards.length+1)}>Next card</button>
    </div>;
  }
  if(model==="s7Sensors"){
    const unit=c?" s":" m/s";
    return <div className={s.lab}>
      <svg viewBox="0 0 380 256" role="img" aria-label={"A "+readTenths(a)+unit+", B "+readTenths(b)+unit+(d?", B taken one tick later":", simultaneous")}>
        {[a,b].map((x,i)=><g key={i} transform={"translate(30 "+(56+80*i)+")"}>
          <text x="160" y="-24" textAnchor="middle">{i?"B":"A"} · {readTenths(x)}{unit}</text>
          <path d="M0 0H320" className={s.axis}/>
          {range(21).map(j=><g key={j} transform={"translate("+16*j+" 0)"}>
            <path d={"M0 -6v"+(j%5?10:14)} className={s.axis}/>
            {j%5===0&&<text y="27" textAnchor="middle">{j}</text>}
          </g>)}
          <circle cx={x*1.6} r="7" className={i?s.point:s.partner}/>
        </g>)}
        <path d="M50 212H330M190 179V241M250 179V241" className={s.grid}/>
        <text x="14" y="211">Time →</text>
        <text x="190" y="204" textAnchor="middle">A</text>
        <text x={190+d*60} y="236" textAnchor="middle">B</text>
      </svg>
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Synchronise":"Delay B"}</button>
    </div>;
  }
  if(model==="s7TimeClasses"){
    const {first,second}=boundaryTest(v),x=36+5*a,y=36+5*d;
    return <div className={s.lab}>
      <p>Group 1 · 0 to {a} min {b?"inclusive":"excluded at the top"}</p>
      <p>Group 2 · {c?"from":"over"} {a} to 60 min</p>
      <svg viewBox="0 0 372 172" role="img" aria-label={d+" minutes. First group "+(first?"yes":"no")+", second group "+(second?"yes":"no")}>
        <path d={"M36 56H"+x} className={s.line}/><path d={"M"+x+" 107H336"} className={s.span}/>
        {[b,c].map((closed,i)=><circle key={i} cx={x} cy={56+i*51} r="7" stroke="currentColor" strokeWidth="2" fill={closed?"currentColor":"var(--page)"}/>)}
        <path d={"M"+y+" 30V129"} className={s.guide}/>
        <text x={y} y="22" textAnchor="middle">{d} min</text>
        <text x="18" y="61">1</text><text x="18" y="112">2</text>
        {[0,15,30,45,60].map(n=><text key={n} x={36+n*5} y="151" textAnchor="middle">{n}</text>)}
      </svg>
      <p>Filled circle · included. Open circle · excluded.</p>
      <button type="button" onClick={()=>change(3,a)}>Test boundary</button>
    </div>;
  }
  if(model==="s7EstimateTrial"){
    const {errors}=estimateErrors(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 400 246" role="img" aria-label={"True count "+a+". Estimates "+v.slice(1).join(", ")+". Distances "+errors.join(", ")}>
        <text x="200" y="24" textAnchor="middle">Count {a} · distance from count</text>
        <path d={"M"+(76+3*a)+" 37v195"} className={s.guide}/>
        {v.slice(1).map((x,i)=><g key={i} transform={"translate(0 "+(60+i*49)+")"}>
          <text x="9" y="5">{"ABCD"[i]} · {x}</text>
          <path d="M76 0H316" className={s.grid}/>
          <path d={"M"+(76+3*a)+" 0H"+(76+3*x)} className={s.line}/>
          <circle cx={76+3*x} r="6" className={s.point}/>
          <text x="357" y="5" textAnchor="middle">{errors[i]}</text>
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(1,a)}>Match A to count</button>
    </div>;
  }
  const {freq,data}=rollData(v);
  return <div className={s.lab}>
    <p>Totals in order · {data.join(", ")}</p>
    <svg viewBox="0 0 384 236" role="img" aria-label={d?"Frequencies from sum 2 to 12 are "+freq.join(", "):"Empty chart for a tally of totals 2 to 12"}>
      <text x="192" y="22" textAnchor="middle">{c?"More than ":"At least "}{b} · marked below</text>
      {range(6).map(i=><g key={i}>
        <path d={"M27 "+(185-28*i)+"H379"} className={s.grid}/>
        <text x="7" y={191-28*i}>{i}</text>
      </g>)}
      {freq.map((f,i)=><g key={i} transform={"translate("+(43+32*i)+" 0)"}>
        {!!d&&f>0&&<rect x="-9" width="18" y={185-28*f} height={28*f} fill="var(--jade)"/>}
        <text y="207" textAnchor="middle">{i+2}</text>
        {(c?i+2>b:i+2>=b)&&<path d="M-11 218h22" className={s.span}/>}
      </g>)}
    </svg>
    <button type="button" disabled={a===pilotRolls.length} onClick={()=>change(0,a+1)}>Next trial</button>
    <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide bars":"Show bars"}</button>
    <button type="button" onClick={()=>change(2,1-c)}>{c?"Use at least":"Use more than"}</button>
  </div>;
}
