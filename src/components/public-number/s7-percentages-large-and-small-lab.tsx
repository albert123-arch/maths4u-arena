import type {ActivityProps} from "@/lib/public-activities";
import {compareThirds,type ExtremePercentsModel} from "@/lib/public-s7-percentages-large-and-small-tools";
import s from "./curve-plane.module.css";

const indices=(n:number)=>Array.from({length:n},(_,i)=>i);
function Board({n}:{n:number}){
  const rows=Math.floor(n/10);
  return <>
    <path fill="var(--jade)" fillOpacity=".7" d={"M0 0h100v"+10*rows+"h-100Z M0 "+10*rows+"h"+10*(n%10)+"v10H0Z"}/>
    <rect width="100" height="100" className={s.axis}/>
    {indices(9).map(i=><path key={i} d={"M0 "+10*(i+1)+"h100 M"+10*(i+1)+" 0v100"} stroke="currentColor" strokeWidth=".7"/>)}
  </>;
}
export default function ExtremePercentsLab({model,values:v,change}:ActivityProps<ExtremePercentsModel>){
  const [a,b,c]=v;
  if(model==="s7ZoomCell")return <div className={s.lab}>
    <svg viewBox="0 0 336 163" role="img" aria-label={a+" tenths of one cell filled, in a hundred-cell grid worth "+b}>
      <g transform="translate(10 20)"><Board n={0}/>
        <rect x="90" y="40" width={a} height="10" fill="var(--jade)"/>
        <rect x="90" y="40" width="10" height="10" className={s.span}/>
      </g>
      <path d="M110 60L166 20M110 70L166 120" className={s.guide}/>
      <rect x="166" y="20" width={16*a} height="100" fill="var(--jade)" fillOpacity=".7"/>
      <rect x="166" y="20" width="160" height="100" className={s.axis}/>
      {!!c&&indices(9).map(i=><path key={i} className={s.axis} d={"M"+(182+16*i)+" 20v100"}/>)}
      <text x="60" y="149" textAnchor="middle">100%</text><text x="246" y="149" textAnchor="middle">One cell</text>
    </svg>
    <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide tenths":"Split cell"}</button>
    <button type="button" onClick={()=>change(0,5)}>Half a cell</button>
  </div>;
  if(model==="s7ExtraGrid")return <div className={s.lab}>
    <p>One board represents {b}</p>
    <svg viewBox="0 0 360 152" role="img" aria-label={a+" cells filled. Each board of 100 represents "+b}>
      {indices(3).map(i=><g key={i} transform={"translate("+(10+120*i)+" 12)"}>
        <Board n={Math.min(100,Math.max(0,a-100*i))}/>
        {!!c&&a>=100*(i+1)&&<rect x="-5" y="-5" width="110" height="110" className={s.span}/>}
        <text x="50" y="130" textAnchor="middle">Board {i+1}</text>
      </g>)}
    </svg>
    <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide marks":"Mark whole boards"}</button>
    <button type="button" disabled={a>200} onClick={()=>change(0,a+100)}>Add one board</button>
  </div>;
  const {rounded,label}=compareThirds(v),x=30+a*50,y=30+b*3/200;
  return <div className={s.lab}>
    <p>Exact · {label} {c?"· rounded to "+rounded+"%":""}</p>
    <svg viewBox="0 0 360 144" role="img" aria-label={"Exact "+label+" above the line. Trial "+b/100+" per cent below."}>
      <path d="M30 59H330" className={s.axis}/>
      {indices(7).map(i=><path key={i} className={s.axis} d={"M"+(30+i*50)+" 52v14"}/>)}
      <path d={"M"+x+" 59l-8 -14h16Z"} fill="var(--jade)"/>
      <path d={"M"+y+" 59l-8 14h16Z"} fill="var(--copper)"/>
      {[0,100,200].map(n=><text key={n} x={30+1.5*n} y="30" textAnchor="middle">{n}%</text>)}
      <text textAnchor="middle" x="180" y="104">Trial · {b/100}%</text>
      <text textAnchor="middle" x="180" y="132">Three trials · {3*b/100}%</text>
    </svg>
    <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide rounded value":"Round to 0.01%"}</button>
    <button type="button" disabled={!b} onClick={()=>change(1,b-1)}>−0.01%</button>
    <button type="button" disabled={b===20000} onClick={()=>change(1,b+1)}>+0.01%</button>
  </div>;
}
