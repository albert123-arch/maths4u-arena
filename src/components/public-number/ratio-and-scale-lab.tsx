import type {ActivityProps} from "@/lib/public-activities";
import {displayScale,mapRoute,normalise,room,stops,type RatioScaleModel} from "@/lib/public-ratio-and-scale-tools";
import s from "./curve-plane.module.css";

export default function RatioScaleLab({model,values:v,change}:ActivityProps<RatioScaleModel>){
  const [a,b,c,d,inside]=v;
  const toggle=(i:number,name:string)=><button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{name}</button>;
  if(model==="rsUnit"){
    const result=normalise(v).map(displayScale);
    return <div className={s.lab}>
      <p>Start with {a} : {b}</p>
      <svg viewBox="0 0 430 207" role="img" aria-label={"Divide by "+v[c]+" to obtain "+result.join(" to ")}>
        {[a,b].map((t,i)=><g key={i}>
          <text x="25" y={31+i*99}>{t} ÷ {v[c]} {t/v[c]===result[i]?"=":"≈"} {result[i]}</text>
          <rect x="25" y={47+i*99} width={380*t/Math.max(a,b)} height="32" fill={i?"var(--copper)":"var(--jade)"} fillOpacity=".55" stroke="currentColor"/>
        </g>)}
      </svg>
      <button type="button" aria-pressed={!c} onClick={()=>change(2,0)}>First term 1</button>
      <button type="button" aria-pressed={!!c} onClick={()=>change(2,1)}>Second term 1</button>
    </div>;
  }
  if(model==="rsRoute"){
    const {i,j}=mapRoute(v),names="ABCD";
    const vertices=stops.map(([x,y])=>[54+x*4,202-y*4]);
    return <div className={s.lab}>
      <p>Scale 1 : {c} · grid 10 mm</p>
      <svg viewBox="0 0 430 262" role="img" aria-label={(d?"Track":"Direct line")+" between "+names[a]+" and "+names[b]}>
        {Array.from({length:9},(_,n)=><line key={n} className={s.grid} x1={54+n*40} x2={54+n*40} y1="42" y2="202"/>)}
        {Array.from({length:5},(_,n)=><line key={n} className={s.grid} y1={42+n*40} y2={42+n*40} x1="54" x2="374"/>)}
        <polyline points={vertices.map(p=>p.join(",")).join(" ")} className={s.guide}/>
        <polyline points={(d?vertices.slice(i,j+1):[vertices[i],vertices[j]]).map(p=>p.join(",")).join(" ")} className={s.line} style={{strokeWidth:5}}/>
        {vertices.map(([x,y],k)=><g key={k}>
          <circle cx={x} cy={y} r="7" className={k===a||k===b?s.point:s.dot}/>
          <text x={x+11} y={y-11}>{names[k]}</text>
        </g>)}
        <path d="M54 224v6h120v-6" className={s.axis}/>
        <text x="114" y="253" textAnchor="middle">30 mm</text>
      </svg>
      {[a,b].map((n,k)=><div key={k}>{k?"To ":"From "}{[...names].map((t,l)=><button type="button" key={l} aria-label={(k?"To ":"From ")+t} aria-pressed={l===n} onClick={()=>change(k,l)}>{t}</button>)}</div>)}
      {toggle(3,"Follow path")}
    </div>;
  }
  const k=Math.min(302/a,210/b),w=a*k,h=b*k,x=210-w/2,y=145-h/2,t=c*k;
  const {width,depth}=room(v),m=inside?t:0;
  return <div className={s.lab}>
    <p>Scale 1 : {d} · walls {c} mm on plan</p>
    <svg viewBox="0 0 448 307" role="img" aria-label={(inside?"Inside":"Outside")+" dimensions "+width+" by "+depth+" millimetres"}>
      <path fill="var(--jade)" fillOpacity=".4" fillRule="evenodd"
        d={"M"+x+" "+y+"h"+w+"v"+h+"h"+(-w)+"Z M"+(x+t)+" "+(y+t)+"h"+(w-2*t)+"v"+(h-2*t)+"h"+(2*t-w)+"Z"}/>
      <rect x={x+m} y={y+m} width={w-2*m} height={h-2*m} className={s.span}/>
      <path className={s.axis} d={"M"+(x+m)+" "+(y-15)+"v-6h"+(w-2*m)+"v6"}/>
      <path className={s.axis} d={"M"+(x+w+10)+" "+(y+m)+"h6v"+(h-2*m)+"h-6"}/>
      <text x="210" y={y-26} textAnchor="middle">{width} mm</text>
      <text x={x+w+22} y="151">{depth}</text>
      <text x="210" y="288" textAnchor="middle">Plan lengths in mm</text>
    </svg>
    {toggle(4,"Use inner faces")}
  </div>;
}
