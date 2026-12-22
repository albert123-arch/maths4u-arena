import type {ActivityProps} from "@/lib/public-activities";
import {band,extremes,operations,rectangle,reliable,steps,testFit,whole,type BoundsModel} from "@/lib/public-bounds-tools";
import s from "./bounds-lab.module.css";

function Segment({x=60,y=74,w=400,upper=false,arrow=false}:{x?:number;y?:number;w?:number;upper?:boolean;arrow?:boolean}){
  const radius=Math.min(8,w/3);
  return <g>
    <path d={"M"+x+" "+y+"h"+w} className={s.segment}/>
    <circle className={s.included} cx={x} cy={y} r={radius}/>
    <circle className={s.excluded} cx={x+w} cy={y} r={radius}/>
    {arrow&&<path d={"M"+(upper?x+w:x)+" "+(y-44)+"v28m-8 -8 8 8 8 -8"} className={s.arrow}/>}
  </g>;
}
export default function BoundsLab({model,values,change}:ActivityProps<BoundsModel>){
  const [a,b,c,d]=values;
  const flip=(k:number,off:string,on:string)=><button type="button" aria-pressed={!!values[k]} onClick={()=>change(k,1-values[k])}>{values[k]?on:off}</button>;
  const pick=(k:number,v:number,label:string)=><button type="button" aria-pressed={values[k]===v} onClick={()=>change(k,v)}>{label}</button>;
  if(model==="bdBand"||model==="bdIntegers"){
    const real=model==="bdBand",r=band(values),w=whole(real?[1,1]:values);
    const centre=real?r.record:w.centre,unit=real?r.u:w.unit;
    const show=real?d:c,lo=real?r.lo:centre-unit/2,hi=real?r.hi:centre+unit/2;
    return <div className={s.lab}>
      <p>Record {centre} · nearest {unit}</p>
      <label>Rounding unit <select aria-label="Rounding unit" value={b} onChange={e=>change(1,Number(e.target.value))}>
        {(real?steps:[2,5,10,20,50,100]).map((n,i)=><option value={i+1} key={n}>{n}</option>)}
      </select></label>
      <svg role="img" viewBox="0 0 520 178" aria-label={"From "+lo+" inclusive to "+hi+" exclusive"+(real?", trial "+r.trial:"")}>
        <path className={s.axis} d="M15 85H505M260 72V98"/>
        <Segment y={85}/>
        <text x="60" y="133">L</text><text x="260" y="133">Record</text><text x="460" y="133">U</text>
        {real?<path className={s.arrow} d={"M"+(260+40*c)+" 20v45m-9 -9 9 9 9 -9"}/>:!!show&&
          Array.from({length:w.max-w.min+1},(_,i)=><circle key={i} className={s.included} r={Math.min(7,145/unit)} cx={60+(w.min+i-lo)*400/unit} cy="53"/>)}
        <text x="260" y="168">Width · {unit}</text>
      </svg>
      {!!show&&<p>L = {lo} · U = {hi}</p>}
      {real?<><p>Trial · {r.trial}</p>{pick(2,-5,"Lower")}{pick(2,0,"Centre")}{pick(2,5,"Upper")}{flip(3,"Show ends","Hide ends")}</>:flip(2,"Show counts","Hide counts")}
    </div>;
  }
  if(model==="bdPair"){
    const {down}=extremes(values);
    return <div className={s.lab}>
      <p>{d?"Upper":"Lower"} limit of {operations[c-1]}</p>
      <svg role="img" viewBox="0 0 520 273" aria-label={"A uses "+(d?"upper":"lower")+" end, B uses "+(!!d!==down?"upper":"lower")+" end. Both intervals include only the lower endpoint."}>
        {[a,b].map((n,i)=><g key={i} transform={"translate(0 "+130*i+")"}>
          <text x="260" y="35">{i?"B":"A"} · {n}</text>
          <Segment upper={i?!!d!==down:!!d} arrow/>
          <text x="60" y="116">{n-.5}</text><text x="460" y="116">{n+.5}</text>
        </g>)}
      </svg>
      {operations.map((name,i)=><span key={i}>{pick(2,i+1,name)}</span>)}
      <div>{flip(3,"Upper limit","Lower limit")}</div>
    </div>;
  }
  if(model==="bdPanel"){
    const {x,y}=rectangle(values),k=Math.min(380/(a+.5),205/(b+.5));
    return <div className={s.lab}>
      <p>{["Smallest rectangle","Recorded rectangle","Upper outline · excluded"][c]}</p>
      <svg role="img" viewBox="0 0 520 310" aria-label={"Sides "+x+" and "+y+" cm"+(c===2?", limiting outline":"")}>
        <rect x="72" y={245-y*k} width={x*k} height={y*k} className={s.panel}/>
        <rect x="72" y={245-b*k} width={a*k} height={b*k} className={s.guide}/>
        <text x="260" y="285">{x} cm</text>
        <text transform="translate(37 151) rotate(-90)">{y} cm</text>
      </svg>
      {["Lower","Record","Upper"].map((label,i)=><span key={label}>{pick(2,i,label)}</span>)}
    </div>;
  }
  if(model==="bdFit"){
    const {left,right,limit,top}=testFit(values);
    const origin=Math.min(left,limit),k=400/(Math.max(right,top)-origin);
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 520 260" aria-label={"Insert from "+left+" to "+right+" mm, gap from "+limit+" to "+top+" mm. Both upper ends are excluded."}>
        {[[left,right],[limit,top]].map(([l,r],i)=><g key={i} transform={"translate(0 "+(i*113)+")"}>
          <text x="260" y="34">{i?"Gap":"Insert"} · {l} ≤ {i?"g":"w"} &lt; {r} mm</text>
          <Segment x={60+k*(l-origin)} w={k*(r-l)}/>
        </g>)}
        <path d={"M"+(60+k*(limit-origin))+" 48V223"} className={s.guide}/>
        <text x="260" y="251">Guide · smallest gap</text>
      </svg>
      <button type="button" disabled={b===3} onClick={()=>change(1,b-1)}>Narrow by 1 mm</button>
      <button type="button" disabled={b===99} onClick={()=>change(1,b+1)}>Widen by 1 mm</button>
    </div>;
  }
  const {lo,hi,width,step,first,last}=reliable(values),pos=(n:number)=>260+(n-a)*212/width;
  return <div className={s.lab}>
    <p>{lo/100} ≤ x &lt; {hi/100} · nearest {c?"0.1":"1"}</p>
    <svg role="img" viewBox="0 0 520 152" aria-label={"Interval from "+lo/100+" inclusive to "+hi/100+" exclusive. Rounding boundaries shown as dashed lines."}>
      <path className={s.axis} d="M28 74H492"/>
      {Array.from({length:(last-first)/step+2},(_,i)=>first-step/2+i*step).map(v=>
        pos(v)>20&&pos(v)<500&&<path key={v} className={s.guide} d={"M"+pos(v)+" 15V110"}/>)}
      <Segment x={pos(lo)} w={pos(hi)-pos(lo)}/>
      <text x="260" y="145">Dashed lines · halfway marks</text>
    </svg>
    {flip(2,"Round to tenths","Round to units")}
    <button type="button" disabled={b===1} onClick={()=>change(1,Math.max(1,Math.floor(b/2)))}>Narrow interval</button>
  </div>;
}
