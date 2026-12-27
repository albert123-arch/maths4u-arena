import type {ActivityProps} from "@/lib/public-activities";
import {p1TimeRatesLabs,shortRate as f,timeTrial,type P1TimeRatesModel} from "@/lib/public-p1-connected-rates-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof timeTrial>;
function Feed({t}:{t:Trial}){
  return <>
    <text x="220" y="53">Area per second in cm²</text>
    <path d="M220 66V98M220 130V162M220 194V226" className={s.axis}/>
    {[t.gain,-t.control,t.net].map((v,i)=><g key={i} transform={"translate(220 "+(82+i*64)+")"}>
      <rect x={Math.min(0,30*v)} y="-12" width={30*Math.abs(v)} height="24" fill={v<0?copper:jade}/>
      <circle cx={30*v} r="5" className={s.dot}/>
      <text y="36">{["Feed","Loss","Net"][i]} · {f(v)}</text>
    </g>)}
    <path data-length-change d={"M220 261h"+85*t.output} stroke={t.output<0?copper:jade} strokeWidth="5"/>
    <circle cx={220+85*t.output} cy="261" r="6" className={s.dot}/>
    <text x="220" y="304">Length rate {f(t.output)} cm/s</text>
  </>;
}
function Outline({t}:{t:Trial}){
  const size=t.k===4?7:20,radialScale=t.radial?10:5;
  const shape=(x:number,future:boolean)=>{
    const props={stroke:future?copper:jade,strokeWidth:3,strokeDasharray:future?"7 4":undefined,fill:"none"};
    const w=size*x*(t.k===4?3:1),h=size*x;
    return t.pi?<circle cx="220" cy="154" r={x*radialScale} {...props}/>:
      <rect x={220-w/2} y={154-h/2} width={w} height={h} {...props}/>;
  };
  const half=t.pi?radialScale*t.x:t.x*size/2;
  return <>
    <text x="220" y="52">Length rate {f(t.input!)} cm/s</text>
    {shape(t.x,false)}
    <g data-future>{shape(t.x+.25*t.input!,true)}</g>
    <path d={"M"+(t.radial?220:220-half)+" 154H"+(220+half)} className={s.axis}/>
    <circle cx={t.radial?220:220-half} cy="154" r="4" className={s.dot}/>
    <text x="220" y="277">{t.perimeter?"Circumference":"Area"} rate</text>
    <text x="220" y="309">{t.label(t.output)}{t.unit}</text>
  </>;
}
function Recovery({t}:{t:Trial}){
  return <>
    {["Given dy/dt = "+t.control,"Slope = "+f(t.factor),
       t.input!==null?"dx/dt ≈ "+f(t.input):t.output===0?"Any finite input rate":"Impossible at this point"].map((line,i)=>
      <g key={i} transform={"translate(220 "+(76+98*i)+")"}>
        <rect x="-165" y="-24" width="330" height="48" rx="12" fill={paper}
          stroke={i===1||t.input===null&&i===2?copper:jade} strokeWidth="2"/>
        <text y="6">{line}</text>
        {i<2&&<path d="M0 24V66l-8 -10M0 66l8 -10" className={s.axis}/>}
      </g>)}
  </>;
}
function Arm({t}:{t:Trial}){
  const scale=157/t.length,x=137+t.x*scale,y=230-t.y*scale;
  const size=50/Math.max(.01,Math.hypot(t.input!,t.output));
  const dx=t.input!*size,dy=-t.output*size;
  return <>
    <path d="M137 53V230H328M137 73A157 157 0 0 1 294 230" className={s.grid}/>
    <path d={"M137 230L"+x+" "+y} className={s.line}/>
    <circle cx="137" cy="230" r="5" className={s.dot}/>
    <g transform={"translate("+x+" "+y+")"}>
      <path d={"M0 0H"+dx+"v"+dy} className={s.guide}/>
      <g data-velocity transform={"rotate("+Math.atan2(dy,dx)*180/Math.PI+")"}>
        {t.input!==0&&<path d="M0 -2H37V-7L50 0L37 7V2H0Z" fill={copper}/>}
      </g>
      <circle r="4" className={s.dot}/>
    </g>
    <text x="220" y="275">Horizontal {f(t.input!)} m/s</text>
    <text x="220" y="303">Vertical {f(t.output)} m/s</text>
  </>;
}
function Change({t}:{t:Trial}){
  const a=t.gap||.01;
  const offsets=Array.from({length:61},(_,n)=>t.value(t.x+a*n/60)-t.y);
  const scale=145/Math.max(.00001,...offsets.map(Math.abs),Math.abs(t.output));
  const sign=Math.sign(a),x=220-sign*142,X=(i:number)=>x+sign*284*i/60;
  const y=t.output<0||t.output===0&&offsets[60]<0?83:221,Y=(z:number)=>y-scale*z;
  return <>
    <text x="220" y="52">Step {f(t.gap)}</text>
    <path d={"M53 "+y+"H387"} className={s.grid}/>
    {t.gap!==0&&<>
      <polyline data-actual points={offsets.map((z,i)=>X(i)+","+Y(z)).join(" ")} fill="none" stroke={jade} strokeWidth="4"/>
      <path d={"M"+x+" "+y+"L"+X(60)+" "+Y(t.output)} fill="none" stroke={copper} strokeDasharray="7 4" strokeWidth="3"/>
      <circle cx={X(60)} cy={Y(t.actual)} r="5" className={s.partner}/>
    </>}
    <circle cx={x} cy={y} r="5" className={s.dot}/>
    <text x="220" y="273">Tangent {f(t.output)} · Curve {f(t.actual)}</text>
    <text x="220" y="304">Difference {f(t.residual)}</text>
  </>;
}
export default function P1TimeRatesLab({model,values,change}:ActivityProps<P1TimeRatesModel>){
  const t=timeTrial(model,values),{step,k,control,view}=t;
  const [[,lo,hi],[,,last],[,min,max]]=p1TimeRatesLabs[model].fields;
  const action=t.feed?"Change loss":t.inverse?"Change output":t.small?"Change step":t.arm?"Change horizontal rate":"Change length rate";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)} formatTick={v=>t.feed?v*30:t.arm?v*t.length/10:v}>
      {t.feed?<Feed t={t}/>:t.plane?<Outline t={t}/>:t.arm?<Arm t={t}/>:t.small?<Change t={t}/>:<Recovery t={t}/>}
    </RailPlot>
    <p>{t.feed?"A positive net rate extends the strip. The bottom line shows its length change in one second at this rate.":
      t.plane?"The solid outline is the current size. The dashed one shows a quarter second later at the same rate.":
      t.arm?"The arrow shows direction only. Dashed lines resolve the velocity into two components.":
      t.small?"The dashed tangent and solid curve start at the same point. Compare their changes over the selected step.":
      "Start with the given rate and divide by the slope when possible."} Values are rounded where needed.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>Next case</button>
      <button type="button" onClick={()=>change(2,control===max?min:control+1)}>{action}</button>
      {!t.feed&&<button type="button" onClick={()=>change(2,t.small?max-control:-control)}>Reverse</button>}
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-time-report>{t.report}</p>
    </>}
  </div>;
}
