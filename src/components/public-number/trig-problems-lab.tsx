import type {ActivityProps} from "@/lib/public-activities";
import {bridge,fan,observer,pyramid,type TrigProblemsModel} from "@/lib/public-trig-problems-tools";
import {approx,rad} from "@/lib/public-right-triangle-ratios-tools";
import {SolidTurn} from "./solid-turn";
import s from "./trig-problems-lab.module.css";

type Props=ActivityProps<TrigProblemsModel>;
function Switch({index,label,values,change}:Props&{index:number;label:string}){
  return <button type="button" aria-pressed={!!values[index]} onClick={()=>change(index,1-values[index])}>{label}</button>;
}

function Bridge(props:Props){
  const v=props.values,[length,angle,show]=v,k=174/length,{rise,reach}=bridge(v);
  const y=213-rise*k,x=36+reach*k;
  return <>
    <p>Leaf {length} · opening {angle}°</p>
    <svg viewBox="0 0 420 284" role="img" aria-label={"Two leaves of length "+length+" raised "+angle+" degrees above level at opposite ends of a "+2*length+" span."}>
      <path className={s.water} d="M36 237H384V265H36Z"/>
      <path className={s.faint} d="M36 213H384"/>
      {[0,1].map(i=><g key={i} transform={i?"translate(420 0) scale(-1 1)":""}>
        <rect x="10" y="213" width="26" height="52" className={s.base}/>
        <line className={s.beam} x1="36" y1="213" x2={x} y2={y}/>
        <circle className={s.dot} cx="36" cy="213" r="6"/>
        {!!show&&<path className={s.dash} d={"M"+x+" "+y+"V213"}/>}
      </g>)}
      {angle>0&&<>
        <path className={s.arc} d={"M"+x+" "+y+"H"+(420-x)}/>
        <text x="210" y={y-12}>Gap</text>
      </>}
      <text x="210" y="258">Span {2*length}</text>
    </svg>
    <Switch {...props} index={2} label="Drop perpendiculars"/>
    <button type="button" onClick={()=>props.change(1,0)}>Close bridge</button>
  </>;
}

function Height(props:Props){
  const v=props.values,[run,a,eye,show]=v,{height}=observer(v);
  const k=Math.min(296/run,200/height),w=k*run,y=246-eye*k,top=246-height*k,r=Math.min(42,w/2);
  const arc="M"+r+" 0A"+r+" "+r+" 0 0 0 "+r*Math.cos(a*rad)+" "+(-r*Math.sin(a*rad));
  return <>
    <p>Run {run} · elevation {a}° · observer height {eye}</p>
    <svg viewBox="0 0 420 288" role="img" aria-label={"Angle of elevation "+a+" degrees at height "+eye+". The base of the object is "+run+" away on level ground."}>
      <g transform={"translate("+(210-w/2)+" 0)"}>
        <path className={s.ink} d={"M-40 246H"+(w+40)+"M0 246V"+y+"M"+w+" 246V"+top}/>
        <path className={s.faint} d={"M-24 "+y+"H"+(w+22)}/>
        <path className={s.line} d={"M0 "+y+"L"+w+" "+top}/>
        <path className={s.arc} transform={"translate(0 "+y+")"} d={arc}/>
        {!!show&&<g transform={"translate("+w+" "+top+") rotate(180)"}>
          <path className={s.faint} d={"M-22 0H"+(w+20)}/><path className={s.arc} d={arc}/>
        </g>}
        <circle className={s.dot} cy={y} r="5"/>
        <text x="-32" y={y-10}>Eye</text>
        <text x={w+15} y={top-14}>Top</text>
        <text x={w/2} y="276">{run}</text>
      </g>
    </svg>
    <Switch {...props} index={3} label="Upper horizontal"/>
  </>;
}

function Slice(props:Props){
  const v=props.values,[side,h,diagonal,turn,flat]=v,p=pyramid(v);
  const k=Math.min(276/p.run,145/h),w=p.run*k,y=h*k,r=Math.min(13,w*.38,y*.38),end=diagonal?"V":"M";
  return <>
    <p>Square side {side} · vertical height {h}</p>
    <SolidTurn mesh={p.mesh} turn={turn} rotate={a=>props.change(3,a)} label={"Square pyramid. Section through apex P, centre O and "+(diagonal?"corner V":"side midpoint M")} overlay={({point})=>{
      const a=point(p.top),b=point(p.centre),c=point(p.end);
      return <>
        <polygon className={s.slice} points={[a,b,c].join(" ")}/>
        <path className={s.dash} d={"M"+a+"L"+b+"L"+c}/>
        <path className={s.line} d={"M"+a+"L"+c}/>
        {[a,b,c].map((u,i)=><circle key={i} transform={"translate("+u+")"} className={s.dot} r="5"/>)}
      </>;
    }}/>
    <p>Section PO{end} · O is the base centre<br/>{diagonal?"V is a base corner":"M is a side midpoint"}</p>
    <button type="button" onClick={()=>props.change(2,1-diagonal)}>{diagonal?"Through midpoint":"Through corner"}</button>
    <Switch {...props} index={4} label="Flat section"/>
    {!!flat&&<svg viewBox="0 0 420 226" role="img" aria-label={"True shape of the right triangle. PO is perpendicular to O"+end+". The angle with the base is at "+end+"."}>
      <g transform={"translate("+(210-w/2)+" "+(111+y/2)+")"}>
        <path className={s.slice} d={"M0 0V-"+y+"L"+w+" 0Z"}/>
        <path className={s.line} d={"M0 -"+y+"L"+w+" 0"}/>
        <path className={s.ink} d={"M0 -"+r+"h"+r+"v"+r}/>
        <text x="-16" y={-y-8}>P</text><text x="-16" y="28">O</text><text x={w+15} y="28">{end}</text>
      </g>
    </svg>}
  </>;
}

function Polygon(props:Props){
  const v=props.values,[n,length,side,all]=v,{theta}=fan(v);
  const pt=(i:number)=>[125*Math.sin((2*i-1)*theta*rad),-125*Math.cos((2*i-1)*theta*rad)].join(",");
  const points=Array.from({length:n},(_,i)=>pt(i));
  const top=-125*Math.cos(theta*rad),r=Math.min(11,50*Math.sin(theta*rad));
  return <>
    <p>{n} sides · {side?"side":"radius"} {length}</p>
    <svg viewBox="0 0 420 312" role="img" aria-label={"Regular "+n+"-sided polygon. One central triangle is split by the perpendicular from O to its side."}>
      <g transform="translate(210 158)">
        <polygon className={s.base} points={points.join(" ")}/>
        {!!all&&points.map((p,i)=><path key={i} className={s.faint} d={"M0 0L"+p}/>)}
        <path className={s.slice} d={"M0 0L"+points[0]+"L"+points[1]+"Z"}/>
        <path className={s.line} d={"M0 0L"+points[1]}/>
        <path className={s.arc} d={"M0 0V"+top}/>
        <path className={s.ink} d={"M0 "+(top+r)+"h"+r+"v-"+r}/>
        <circle className={s.dot} r="4"/>
        <text x="0" y={top-10}>M</text>
      </g>
    </svg>
    <p>O is the centre dot. OM is the apothem, the perpendicular from O to the side.</p>
    <Switch {...props} index={3} label="Show all sectors"/>
    <button type="button" onClick={()=>props.change(2,1-side)}>{side?"Give radius":"Give side"}</button>
    {!!all&&<p>Half central angle ≈ {approx(theta)}°</p>}
  </>;
}

export default function TrigProblemsLab(props:Props){
  const View={tpGate:Bridge,tpHeight:Height,tpSlice:Slice,tpFan:Polygon}[props.model];
  return <div className={s.lab}><View {...props}/></div>;
}
