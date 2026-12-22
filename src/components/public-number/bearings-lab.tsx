import type {ActivityProps} from "@/lib/public-activities";
import {cardinal,joined,segment,stationNames,stations,turn,type BearingsModel,type Place} from "@/lib/public-bearings-tools";
import {bearingText,compassPoint} from "@/lib/public-scale-drawings-tools";
import s from "./bearings-lab.module.css";

type Props=ActivityProps<BearingsModel>;
const steps=(n:number)=>Array.from({length:n},(_,i)=>i);
function Arc({angle,r}:{angle:number;r:number}){
  if(!angle)return null;
  const end=compassPoint(angle,r);
  return <g>
    <path className={s.arc} d={"M0 -"+r+" A"+r+" "+r+" 0 "+(angle>180?1:0)+" 1 "+end.x+" "+end.y}/>
    {angle>32&&<path className={s.head} transform={"rotate("+angle+") translate(0 "+(-r)+")"} d="M0 0L-9 -5V5Z"/>}
  </g>;
}
function North({length=67}:{length?:number}){
  return <>
    <path className={s.north} d={"M0 0V-"+length}/>
    <path fill="currentColor" transform={"translate(0 -"+length+")"} d="M0 -2L-6 11H6Z"/>
  </>;
}
function Pin({name,active}:{name:string;active:boolean}){
  return <g className={active?s.active:s.pin}>
    <circle r="14"/><text y="6">{name}</text>
  </g>;
}
function Turn({values:v,change}:Props){
  const [axis,angle,right,show]=v,a=turn(v);
  return <>
    <p>Face {cardinal[axis]}. Turn {angle}° {right?"clockwise":"anticlockwise"}.</p>
    <svg viewBox="0 0 420 348" role="img" aria-label={"Compass. Dashed line "+cardinal[axis]+", solid ray after turning "+angle+" degrees "+(right?"clockwise":"anticlockwise")}>
      <g transform="translate(210 174)">
        <circle className={s.grid} r="135"/>
        {steps(72).map(i=><path key={i} className={s.tick} transform={"rotate("+5*i+")"} d={i%3?"M0 -129V-135":"M0 -121V-135"}/>)}
        <text y="-145">N</text><text x="155" y="7">E</text><text y="164">S</text><text x="-155" y="7">W</text>
        <path transform={"rotate("+90*axis+")"} className={s.north} d="M0 0V-135"/>
        <path transform={"rotate("+a+")"} className={s.line} d="M0 0V-130"/>
        <circle fill="currentColor" r="5"/>
        {show===1&&<Arc angle={a} r={73}/>}
      </g>
    </svg>
    <button type="button" onClick={()=>change(2,1-right)}>{right?"Turn anticlockwise":"Turn clockwise"}</button>
    <button type="button" aria-pressed={!!show} onClick={()=>change(3,1-show)}>Trace bearing</button>
  </>;
}
function Return({values:[angle,back,both],change}:Props){
  const tip=compassPoint(angle,94);
  const label=back?"B to A":"A to B";
  return <>
    <p>A to B is {bearingText(angle)} · looking from {label}</p>
    <svg viewBox="0 0 420 346" role="img" aria-label={"Outward bearing "+bearingText(angle)+". Read from "+label+". "+(both?"Parallel north lines.":"North at the start.")}>
      <g transform="translate(210 204)">
        <line className={s.line} x1={-tip.x} y1={-tip.y} x2={tip.x} y2={tip.y}/>
        {[0,1].map(i=><g key={i} transform={"translate("+(i?tip.x:-tip.x)+" "+(i?tip.y:-tip.y)+")"}>
          {(!!both||i===back)&&<><North/><text y="-76">N</text></>}
          {i===back&&<Arc angle={(angle+180*i)%360} r={34}/>}
          <Pin name={i?"B":"A"} active={i===back}/>
        </g>)}
      </g>
    </svg>
    <button type="button" onClick={()=>change(1,1-back)}>{back?"Start at A":"Start at B"}</button>
    <button type="button" aria-pressed={!!both} onClick={()=>change(2,1-both)}>Parallel north lines</button>
  </>;
}

function MapLab({values:[i,j,show,trace],change}:Props){
  const a=stations[i-1],b=stations[j-1],route=segment(a,b);
  const label=stationNames[i-1]+" to "+stationNames[j-1];
  return <>
    <p>{label} · 1 cm per square · 0.5 km per side</p>
    <svg viewBox="0 0 420 300" role="img" aria-label={"Trail map, north up. "+label+". A, E and D lie west to east, four squares apart. B is four squares north of E and C four squares north of D."}>
      <g transform="translate(22 46)">
        {steps(11).map(t=><path key={t} className={s.grid} d={"M"+34*t+" 0v204"}/>)}
        {steps(7).map(t=><path key={t} className={s.grid} d={"M0 "+34*t+"h340"}/>)}
        <path className={s.lake} d="M193 87 Q214 70 234 84T269 102Q284 127 242 125T193 87Z"/>
        <g transform="translate(370 54)"><North length={54}/><text y="-66">N</text></g>
        {!!show&&<line className={s.line} x1={a.x*34} y1={a.y*34} x2={b.x*34} y2={b.y*34}/>}
        <g transform={"translate("+a.x*34+" "+a.y*34+")"}>
          <North length={54}/>{!!trace&&route&&<Arc angle={route.angle} r={29}/>}
        </g>
        {stations.map((p,k)=><g key={k} transform={"translate("+p.x*34+" "+p.y*34+")"}>
          <Pin name={stationNames[k]} active={k===i-1}/>
        </g>)}
        <path className={s.tick} d="M0 217v8h68v-8"/>
        <text x="34" y="246">1 km</text>
      </g>
    </svg>
    {[i,j].map((v,index)=><div key={index} role="group" aria-label={index?"Destination":"Origin"}>
      {index?"To ":"From "}{stationNames.map((name,k)=><button key={name} type="button" aria-label={(index?"To ":"From ")+name} aria-pressed={v===k+1} onClick={()=>change(index,k+1)}>{name}</button>)}
    </div>)}
    <button type="button" aria-pressed={!!show} onClick={()=>change(2,1-show)}>Join stations</button>
    <button type="button" aria-pressed={!!trace} onClick={()=>change(3,1-trace)}>Trace bearing</button>
    {!route&&<p role="status">Choose different stations to get a direction.</p>}
  </>;
}

function Join({values:v,change}:Props){
  const [u,r,t,d,show]=v,{a,b,join}=joined(v);
  const k=134/Math.max(r,d);
  const position=({x,y}:Place)=>"translate("+x*k+" "+y*k+")";
  return <>
    <p>Circle A · {bearingText(u)} · {r} km<br/>Square B · {bearingText(t)} · {d} km</p>
    <svg viewBox="0 0 420 362" role="img" aria-label={"From centre O, A at "+bearingText(u)+" for "+r+" km and B at "+bearingText(t)+" for "+d+" km. "+(join?"North is up.":"Same destination.")}>
      <g transform="translate(210 192)">
        <North length={155}/><text y="-166">N</text>
        <line className={s.line} x2={k*a.x} y2={k*a.y}/>
        <line className={s.second} x2={k*b.x} y2={k*b.y}/>
        {!!show&&join&&<>
          <line className={s.join} x1={a.x*k} y1={a.y*k} x2={b.x*k} y2={b.y*k}/>
          <g transform={position(a)}><North length={46}/><Arc angle={join.angle} r={26}/></g>
        </>}
        <circle fill="currentColor" r="4"/>
        <circle className={s.circle} transform={position(a)} r="8"/>
        <rect className={s.square} transform={position(b)} x="-5" y="-5" width="10" height="10"/>
      </g>
    </svg>
    <p>Centre dot O · north is up</p>
    <button type="button" aria-pressed={!!show} onClick={()=>change(4,1-show)}>Join A to B</button>
    {!join&&<p role="status">A and B coincide. There is no direction between them.</p>}
  </>;
}
export default function BearingsLab(props:Props){
  const View={brTurn:Turn,brReturn:Return,brMap:MapLab,brJoin:Join}[props.model];
  return <div className={s.lab}><View {...props}/></div>;
}
