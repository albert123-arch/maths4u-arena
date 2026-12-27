import type {ActivityProps} from "@/lib/public-activities";
import {betweenTrial,gapText,type AmBetweenCurvesModel} from "@/lib/public-am-between-curves-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function AmBetweenCurvesLab({model,values,change}:ActivityProps<AmBetweenCurvesModel>){
  const d=betweenTrial(model,values);
  const X=(t:number)=>50+340*(t-d.a)/(d.b-d.a),Y=(v:number)=>256-180*(v-d.min)/(d.max-d.min);
  const trace=(rule:(t:number)=>number,l=d.a,r=d.b,move="M")=>Array.from({length:145},(_,j)=>{
    const t=l+(r-l)*j/144;
    return (j?"L":move)+X(t).toFixed(2)+" "+Y(rule(t)).toFixed(2);
  }).join("");
  const title=d.flat?"Graph of "+d.order:d.contact?"Height of one strip":model==="amJoinedRegions"?"Two neighbouring regions":"From a strip to an area";
  const solid=d.flat?d.order:d.swap?"g":"f",dashed=d.flat?"0":d.swap?"f":"g";
  const marks=d.zeros.filter(t=>t>d.a&&t<d.b);
  return <div className={s.lab}>
    <p><LessonFormula tex={"f(x)="+d.first}/></p>
    <p><LessonFormula tex={"g(x)="+d.second}/></p>
    <RailPlot title={title} desc={d.report} lo={0} hi={12} probe={d.k} move={k=>change(0,k)}
      caption={(d.contact?"Probe x = ":"Boundary x = ")+gapText(d.x)}>
      <text x="50" y="53">{gapText(d.a)}</text>
      <text x="220" y="53">Solid {solid} · dashed {dashed}</text>
      <text x="390" y="53">{gapText(d.b)}</text>
      <path d="M50 66V266M390 66V266" className={s.grid}/>
      {d.a<0&&d.b>0&&<path d={"M"+X(0)+" 66V266"} className={s.grid}/>}
      <path d={"M39 "+Y(0)+"H400"} className={s.axis}/>
      <text x="415" y={Y(0)+6}>x</text>
      {d.pieces.map(({left,right,change},j)=><path key={j} data-gap-band={Math.sign(change)}
        d={trace(d.leftCurve,left,right)+trace(d.rightCurve,right,left,"L")+"Z"}
        fill={change<0?copper:jade} fillOpacity=".26"/>)}
      <path d={trace(d.leftCurve)} className={s.line}/>
      <path d={trace(d.rightCurve)} className={s.other}/>
      <path d={"M"+X(d.x)+" 66V266"} className={s.guide}/>
      <path data-gap-strip d={"M"+X(d.x)+" "+Y(d.leftCurve(d.x))+"V"+Y(d.rightCurve(d.x))}
        stroke="currentColor" strokeWidth="5"/>
      {d.contacts.map(t=><circle key={t} data-gap-meeting cx={X(t)} cy={Y(d.leftCurve(t))} r="5.5" fill={paper} stroke="currentColor" strokeWidth="2"/>)}
      <circle cx={X(d.x)} cy={Y(d.leftCurve(d.x))} r="6" className={s.partner}/>
      <circle cx={X(d.x)} cy={Y(d.rightCurve(d.x))} r="5" className={s.point}/>
      <text x="220" y="297">{d.view?"Height = "+gapText(Math.abs(d.difference(d.x))):"Follow the vertical strip"}</text>
    </RailPlot>
    <p>{d.contact?"Move the strip to compare the two graphs.":"Drag the right edge of the shaded region."} Circles mark where the graphs meet.</p>
    <p>{d.flat?"Subtracting the original dashed rule from both graphs preserves each strip height. The vertical scale adjusts.":
      "The signed integral uses the solid rule minus the dashed rule. The shading changes colour when their order changes."}</p>
    <div>
      <button type="button" onClick={()=>change(2,1-d.flat)}>{d.flat?"Restore curves":"Show gap"}</button>
      <button type="button" onClick={()=>change(3,1-d.swap)}>Swap rules</button>
      {d.view>0&&marks.map(t=><button key={t} type="button" onClick={()=>change(0,Math.round(12*(t-d.a)/(d.b-d.a)))}>Crossing at {gapText(t)}</button>)}
      <button type="button" onClick={()=>change(0,d.contact?6:12)}>{d.contact?"Midpoint":"Full interval"}</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next pair</button>
    </div>
    <Modes view={d.view} choose={n=>change(4,n)}/>
    {d.view>0&&<p>At this x, f gives {gapText(d.f(d.x))} and g gives {gapText(d.g(d.x))}. The original graphs {d.contacts.length?
      "meet at x = "+d.contacts.map(gapText).join(", "):"do not meet in this window"}.</p>}
    {d.view===2&&<>
      <p data-gap-report>{d.report}</p>
      {!d.contact&&<p data-gap-parts>Signed pieces from left to right · {d.pieces.map(p=>gapText(p.change)).join(", ")}</p>}
    </>}
  </div>;
}
