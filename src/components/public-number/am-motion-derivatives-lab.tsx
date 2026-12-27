import type {ActivityProps} from "@/lib/public-activities";
import {motionText,travelTrial,type AmMotionDerivativesModel} from "@/lib/public-am-motion-derivatives-tools";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

const names=["Position","Velocity","Acceleration"],units=["m","m/s","m/s²"];
export default function AmMotionDerivativesLab({model,values,change}:ActivityProps<AmMotionDerivativesModel>){
  const d=travelTrial(model,values);
  const track=(v:number)=>71+298*(v-d.low)/(d.high-d.low);
  const point=track(d.position),dir=Math.sign(d.velocity);
  const X=(t:number)=>65+54*t,Y=(v:number)=>280-114*(v-d.lo)/(d.hi-d.lo);
  const path=d.samples.map((t,i)=>(i?"L":"M")+X(t).toFixed(2)+" "+Y(d.curve(t)).toFixed(2)).join("");
  const y=d.curve(d.t),slope=(t:number)=>y+d.rate*(t-d.t);
  const t1=d.rate?d.t+(d.lo-y)/d.rate:0,t2=d.rate?d.t+(d.hi-y)/d.rate:6;
  const left=Math.max(0,d.t-1.4,Math.min(t1,t2)),right=Math.min(6,d.t+1.4,Math.max(t1,t2));
  const desc=d.report+" · "+d.direction+" · "+names[d.chart]+" against time";
  return <div className={s.lab}>
    <p><LessonFormula tex={d.source+"(t)="+d.label}/></p>
    <RailPlot title="Straight track · metres" desc={desc} lo={0} hi={12} probe={d.k} move={n=>change(0,n)}
      caption={"Time "+motionText(d.t)+" s"}>
      <path d="M71 55H369" className={s.axis}/>
      <path d={"M"+track(0)+" 40v30"} className={s.guide}/>
      <text x="50" y="81">{motionText(d.low)}</text>
      <text x="390" y="81">{motionText(d.high)}</text>
      <circle data-travel-point cx={point} cy="55" r="8" fill={jade} stroke={paper} strokeWidth="2"/>
      {dir!==0&&<path data-travel-arrow={dir} d="M9 0H32M22 -8L32 0L22 8" stroke={copper} strokeWidth="4" fill="none"
        transform={"translate("+point+" 55) scale("+dir+" 1)"}/>}
      <text x="220" y="107">{d.view?"s = "+motionText(d.position)+" m · "+d.direction:"Dashed mark at the origin"}</text>
      <text x="220" y="138">{names[d.chart]} ({units[d.chart]}) against time (s)</text>
      <path d="M65 166H389M65 280H389M389 166V280" className={s.grid}/>
      <path d={"M65 160V286M65 "+Y(0)+"H389"} className={s.axis}/>
      <text x="56" textAnchor="end" y="172">{motionText(d.hi)}</text>
      <text x="56" textAnchor="end" y="286">{motionText(d.lo)}</text>
      {Array.from({length:7},(_,i)=><g key={i}>
        <path d={"M"+X(i)+" 166V280"} className={s.grid}/>
        <text x={X(i)} y="308">{i}</text>
      </g>)}
      <path d={path} className={s.line}/>
      <path d={"M"+X(d.t)+" 158V286"} className={s.guide}/>
      {d.chart<2&&<>
        <path data-travel-tangent d={"M"+X(left)+" "+Y(slope(left))+"L"+X(right)+" "+Y(slope(right))} className={s.other}/>
        {d.view>0&&<g data-travel-chord>
          <path d={"M"+X(d.t)+" "+Y(y)+"L"+X(d.other)+" "+Y(d.curve(d.other))}
            stroke="currentColor" strokeWidth="3.5" strokeDasharray="3 3"/>
          <circle cx={X(d.other)} cy={Y(d.curve(d.other))} r="4.5" className={s.dot}/>
        </g>}
      </>}
      <circle cx={X(d.t)} cy={Y(y)} r="6" className={s.point}/>
    </RailPlot>
    <p>Move in half seconds. Right is positive. The arrow shows direction. {d.source==="v"?"This model starts at the origin.":""}</p>
    <div>{names.map((name,n)=><button key={n} type="button" aria-pressed={d.chart===n} onClick={()=>change(2,n)}>{name}</button>)}</div>
    <div>
      <button type="button" onClick={()=>change(0,Math.max(0,d.k-1))}>Back 0.5 s</button>
      <button type="button" onClick={()=>change(0,Math.min(12,d.k+1))}>Ahead 0.5 s</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next motion</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.chart<2?<p>The dashed tangent gives {d.chart?"acceleration":"velocity"}. {d.view>0&&
      <span data-travel-rates>Its gradient is {motionText(d.rate)} {units[d.chart+1]}. The dotted chord from {motionText(Math.min(d.t,d.other))} to {motionText(Math.max(d.t,d.other))} s gives the average rate {motionText(d.average)} {units[d.chart+1]}.</span>}</p>:
      <p>Read acceleration from the height on this graph. Compare it with the slope on the velocity graph.</p>}
    {d.view===2&&<>
      <p data-travel-report>{d.report}</p>
      <p data-travel-speed>Speed {motionText(d.speed)} m/s · {d.trend}</p>
    </>}
  </div>;
}
