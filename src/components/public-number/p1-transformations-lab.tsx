import type {ActivityProps} from "@/lib/public-activities";
import {transformTrial,p1TransformationsLabs,type P1TransformationsModel} from "@/lib/public-p1-transformations-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof transformTrial>;
function Grid({d}:{d:Trial}){
  const span=d.wave?Math.max(360,d.period+90):9;
  const X=(x:number)=>180+180*x/span,Y=(y:number)=>130-20*y;
  const tick=d.wave?(span>540?540:180):6;
  const xGrid=d.wave?90:1;
  const count=Math.floor(span/xGrid);
  function trace(image:boolean){
    const fn=image?d.g:d.f;
    if(!d.parabola&&!d.wave){
      return (d.restricted?[-2,-1,1]:[-2,-1,1,2]).map((x,i)=>{
        const t=image?x/d.b+d.h:x;
        return (i?"L":"M")+X(t)+" "+Y(fn(t));
      }).join("");
    }
    return Array.from({length:721},(_,n)=>{
      const x=span*(n/360-1);
      return (n?"L":"M")+X(x)+" "+Y(fn(x));
    }).join("");
  }
  const u=X(d.x),v=Y(d.y),p=X(d.X),q=Y(d.Y);
  return <>
    <svg x="40" y="53" width="360" height="260" viewBox="0 0 360 260" overflow="hidden">
      {Array.from({length:2*count+1},(_,i)=><path key={i} d={"M"+X((i-count)*xGrid)+" 0V260"} className={s.grid}/>)}
      {Array.from({length:13},(_,i)=><path key={i} d={"M0 "+Y(i-6)+"H360"} className={s.grid}/>)}
      <path className={s.axis} d="M0 130H359l-6 -5m6 5l-6 5M180 260V1l-5 6m5 -6l5 6"/>
      {d.wave&&<>
        <path data-period={d.period} stroke={copper} strokeWidth="3" d={"M"+X(d.h)+" 23v14m0 -7H"+X(d.h+d.period)+"m0 -7v14"}/>
        <path className={s.guide} d={"M0 "+Y(d.k)+"H360"} opacity=".6"/>
      </>}
      <path data-original d={trace(false)} fill="none" stroke={jade} strokeWidth="3" strokeDasharray="6 4"/>
      <path data-result d={trace(true)} fill="none" stroke={copper} strokeWidth="3"/>
      <path className={s.guide} d={"M"+u+" "+v+"H"+p+"V"+q}/>
      {d.restricted&&[false,true].map(image=><g key={String(image)}>
        {[-2,1].map(t=>{
          const z=image?t/d.b:t,val=image?d.g(z):d.f(z),ink=image?copper:jade;
          return <circle key={t} data-end={t===-2?"open":"closed"} cx={X(z)} cy={Y(val)} r="5"
            fill={t===-2?paper:ink} stroke={ink} strokeWidth="2.5"/>;
        })}
      </g>)}
      {(!d.restricted||d.x!==-2)&&<>
      <circle className={s.partner} cx={u} cy={v} r="6"/>
      <path data-target={d.X+","+d.Y} d={"M"+p+" "+(q-8)+"l8 8 -8 8 -8 -8Z"} fill={u===p&&v===q?"none":copper} stroke={copper} strokeWidth="2"/>
      </>}
    </svg>
    <text x="220" y="45">y</text><text x="419" y="189">x</text>
    <text x="19" y="89">5</text><text x="19" y="289">−5</text>
    {[-tick,tick].map(t=><text key={t} x={40+X(t)} y="328">{t}{d.wave?"°":""}</text>)}
  </>;
}

const scales=["½","1","2","3"];
export default function P1TransformationsLab({model,values,change}:ActivityProps<P1TransformationsModel>){
  const d=transformTrial(model,values),{step,i,j,view,wave}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1TransformationsLabs[model].fields;
  const reflects=model==="p1GraphFlip"||d.restricted;
  const labels=model==="p1GraphShift"?["Shift right","Shift up"]:reflects?["Reflect in y-axis","Reflect in x-axis"]:
    model==="p1GraphScale"?["Horizontal × "+scales[i-1],"Vertical × "+scales[j-1]]:
    model==="p1GraphOrder"?[["Horizontal","Vertical","Both axes"][i-1],"Swap order"]:
    model==="p1MapMix"?["Next rule",j?"Remove shift":"Add shift"]:["Frequency × "+scales[i-1],"Next wave"];
  return <div className={s.lab}>
    <p>{d.parabola?<LessonFormula tex="f(x)=(x-1)^2-2"/>:wave?<LessonFormula tex={d.cosine?"f(x)=\\cos x":"f(x)=\\sin x"}/>:d.restricted?"Original domain · −2 < x ≤ 1":"Use the dashed graph of f"}</p>
    <p><LessonFormula tex={d.tex}/></p>
    {model==="p1GraphOrder"&&<p>{i===1?"Horizontal factor 2 · shift 2 right":i===2?"Vertical factor 2 · shift 1 down":"Both factors 2 · shift 2 right and 1 down"}</p>}
    <RailPlot title={d.title} desc={d.title+". Original to new point: "+d.caption} caption={d.caption}
      lo={lo} hi={hi} probe={step} formatTick={x=>wave?90*x+"°":x} move={v=>change(0,v)}>
      <Grid d={d}/>
    </RailPlot>
    <p><span style={{color:jade}}>● Original</span><span style={{color:copper}}> · ◆ Image</span>{wave?" · Bar = one period":""}</p>
    <div>
      <button type="button" aria-pressed={reflects?!!i:undefined} onClick={()=>change(1,i===b?a:i+1)}>{labels[0]}</button>
      <button type="button" aria-pressed={reflects?!!j:undefined} onClick={()=>change(2,j===e?c:j+1)}>{labels[1]}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<p data-transformations-report>{d.report}</p>}
  </div>;
}
