import type {ActivityProps} from "@/lib/public-activities";
import {bearingText,compassPoint,field,type ScaleDrawingsModel} from "@/lib/public-scale-drawings-tools";
import s from "./scale-drawings-lab.module.css";

type Props=ActivityProps<ScaleDrawingsModel>;
const steps=(max:number)=>Array.from({length:max+1},(_,i)=>i);
function Compass({values:[a,d,,reverse]}:Props){
  const tip=compassPoint(a,1.32*d),end=compassPoint(a,48);
  return <>
    <svg viewBox="0 0 420 340" role="img" aria-label={"North up. A "+d+" mm ray at "+bearingText(a)+(reverse?" and its opposite direction":"")}>
      <g transform="translate(210 170)">
        <circle className={s.soft} r="135"/>
        {steps(35).map(i=><path key={i} transform={"rotate("+i*10+")"} className={s.ink} d={i%9?"M0 -128V-135":"M0 -116V-135"}/>)}
        <text y="-145">N</text><text y="163">S</text><text x="158" y="7">E</text><text x="-158" y="7">W</text>
        <path className={s.guide} d="M0 0V-135"/>
        {a>0&&<path className={s.arc} d={"M0 -48A48 48 0 "+(a>180?1:0)+" 1 "+end.x+" "+end.y}/>}
        {reverse===1&&<line className={s.guide} x2={-tip.x} y2={-tip.y}/>}
        <line className={s.edge} x2={tip.x} y2={tip.y}/>
        <circle className={s.dot} cx={tip.x} cy={tip.y} r="6"/>
        <circle fill="currentColor" r="4"/>
      </g>
    </svg>
    <p>Clockwise {bearingText(a)} · plan length {d} mm</p>
  </>;
}

function Ruler({values:[a,len,,show]}:Props){
  const x=(i:number)=>30+3*i,b=a+len;
  return <>
    <svg viewBox="0 0 420 196" role="img" aria-label={"Plan segment from "+a+" mm to "+b+" mm on a ruler. Read the marks in millimetres."}>
      <rect className={s.fill} x="19" y="94" width="382" height="78" rx="6"/>
      {steps(120).map(i=><g key={i}>
        <path className={s.ink} d={"M"+x(i)+" 94v"+(i%5?9:i%10?16:27)}/>
        {i%20===0&&<text x={x(i)} y="153">{i}</text>}
      </g>)}
      <path className={s.edge} d={"M"+x(a)+" 41H"+x(b)}/>
      {[a,b].map((v,i)=><g key={v}>
        <path className={s.guide} d={"M"+x(v)+" 41V98"}/>
        <circle className={s.dot} cx={x(v)} cy="41" r="5"/>
        <text x={x(v)+(i?7:-7)} y="24">{v}</text>
      </g>)}
      {show===1&&<path className={s.arc} d={"M"+x(a)+" 75v-9h"+3*len+"v9"}/>}
    </svg>
    <p>{show?b+" − "+a+" = "+len+" mm":"Read the ruler in mm. Subtract the start mark."}</p>
  </>;
}

function Room({values:[w,h,,grid]}:Props){
  const k=Math.min(302/w,212/h),width=w*k,height=h*k;
  return <svg viewBox="0 0 420 286" role="img" aria-label={"Room plan "+w+" by "+h+" mm"+(grid?" with a 10 mm grid":"")}>
    <g transform={"translate("+(177-width/2)+" "+(150-height/2)+")"}>
      <rect className={s.fill} width={width} height={height}/>
      {grid===1&&<>
        {steps(Math.floor((w-1)/10)).slice(1).map(i=><path key={i} className={s.soft} d={"M"+10*i*k+" 0V"+height}/>)}
        {steps(Math.floor((h-1)/10)).slice(1).map(i=><path key={i} className={s.soft} d={"M0 "+10*i*k+"H"+width}/>)}
      </>}
      <text x={width/2} y="-13">{w} mm</text>
      <text x={width+46} y={height/2+7}>{h} mm</text>
    </g>
  </svg>;
}

function Sight({values:[run,rise,,upper]}:Props){
  const k=Math.min(272/run,194/rise),w=k*run,h=k*rise,r=Math.min(42,w*.5);
  const angle=Math.atan2(h,w),dx=r*Math.cos(angle),dy=r*Math.sin(angle),corner=Math.min(14,w/3,h/3);
  return <svg viewBox="0 0 420 286" role="img" aria-label={"Side view. Run "+run+" mm, rise "+rise+" mm. "+(upper?"Equal angles with the two horizontals.":"Angle above the lower horizontal.")}>
    <g transform={"translate("+(179-w/2)+" "+(142+h/2)+")"}>
      <path className={s.guide} d={"M-26 0H"+(w+24)}/>
      <path className={s.ink} d={"M"+w+" 0V"+(-h)+"M"+(w-corner)+" 0v-"+corner+"h"+corner}/>
      <path className={s.edge} d={"M0 0L"+w+" "+(-h)}/>
      <path className={s.arc} d={"M"+r+" 0A"+r+" "+r+" 0 0 0 "+dx+" "+(-dy)}/>
      {upper===1&&<g transform={"translate("+w+" "+(-h)+") rotate(180)"}>
        <path className={s.guide} d={"M-26 0H"+(w+24)}/>
        <path className={s.arc} d={"M"+r+" 0A"+r+" "+r+" 0 0 0 "+dx+" "+(-dy)}/>
      </g>}
      <circle className={s.dot} r="5"/><circle className={s.dot} r="5" cx={w} cy={-h}/>
      <text x={w/2} y="32">{run} mm</text><text x={w+51} y={7-h/2}>{rise} mm</text>
    </g>
  </svg>;
}

function Field({values:v,change}:Props){
  const [a,b,c,,stage,flip]=v,triangle=field(v);
  const left=Math.min(-b,a-c),right=Math.max(b,a+c),k=Math.min(368/(right-left),182/Math.max(b,c));
  const x=210-(right+left)*k/2,sign=flip?1:-1;
  const arc=(at:number,r:number)=>"M"+(at-r)*k+" 0a"+r*k+" "+r*k+" 0 0 "+(flip?0:1)+" "+2*r*k+" 0";
  return <>
    <p>AB {a} mm · AC {b} mm · BC {c} mm</p>
    <svg viewBox="0 0 420 278" role="img" aria-label={"Base AB "+a+" mm. "+["Draw AB.","Arc from A, radius "+b+" mm.","Add arc from B, radius "+c+" mm.",triangle?"Join C and drop a perpendicular to line AB.":"No non-degenerate triangle."][stage]}>
      <g transform={"translate("+x+" "+(flip?46:232)+")"}>
        {stage>=1&&<path className={s.arc} d={arc(0,b)}/>}
        {stage>=2&&<path className={s.guide} d={arc(a,c)}/>}
        {stage===3&&triangle&&<>
          <path className={s.fill} d={"M0 0L"+triangle.foot*k+" "+sign*triangle.height*k+"L"+a*k+" 0Z"}/>
          <path className={s.guide} d={"M0 0H"+triangle.foot*k+"V"+sign*triangle.height*k}/>
          <text x={triangle.foot*k} y={sign*(triangle.height*k+21)+6}>C</text>
        </>}
        <path className={s.edge} d={"M0 0H"+a*k}/>
        <circle className={s.dot} r="5"/><circle className={s.dot} r="5" cx={a*k}/>
        <text x="-8" y={6-sign*25}>A</text><text x={a*k+8} y={6-sign*25}>B</text>
      </g>
    </svg>
    <p aria-live="polite">{["Start with the base.","Keep the compass at A.","Look for an intersection.",triangle?"Compare the perpendicular heights.":"The arcs cannot form a triangle."][stage]}</p>
    <button type="button" onClick={()=>change(4,(stage+1)%4)}>{["Draw arc from A","Draw arc from B","Test intersection","Start again"][stage]}</button>
    <button type="button" aria-pressed={!!flip} onClick={()=>change(5,1-flip)}>Reflect in AB</button>
  </>;
}

export default function ScaleDrawingsLab(props:Props){
  const {model,values:v,change}=props;
  const View={sdCompass:Compass,sdRuler:Ruler,sdRoom:Room,sdSight:Sight,sdField:Field}[model];
  const label={sdCompass:"Opposite ray",sdRuler:"Show difference",sdRoom:"Centimetre grid",sdSight:"Upper horizontal",sdField:""}[model];
  return <div className={s.lab}>
    <p>Scale 1 : {v[model==="sdField"?3:2]}</p>
    <View {...props}/>
    {label&&<button type="button" aria-pressed={!!v[3]} onClick={()=>change(3,1-v[3])}>{label}</button>}
  </div>;
}
