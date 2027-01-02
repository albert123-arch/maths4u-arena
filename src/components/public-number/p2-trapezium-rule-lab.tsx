import type {ActivityProps} from "@/lib/public-activities";
import {trapeziumTrial,type P2TrapeziumRuleModel} from "@/lib/public-p2-trapezium-rule-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

const read=(x:number)=>Number(x.toFixed(6));
export default function P2TrapeziumRuleLab({model,values,change}:ActivityProps<P2TrapeziumRuleModel>){
  const t=trapeziumTrial(model,values),{points,weights,table,error,refine,i,j,n}=t;
  const X=(x:number)=>50+340*(x-t.a)/(t.b-t.a),Y=(y:number)=>274-(table?144:43)*y;
  const axis=t.a>0?50:X(0);
  const xy=(x:number,y:number)=>X(x)+","+Y(y);
  const curve=(x:number,width:number)=>Array.from({length:25},(_,k)=>{
    const z=x+width*k/24;
    return xy(z,t.f(z));
  }).join(" ");
  const options=weights?["Use half steps","Use unit steps"]:table?
    t.functions.map((_,k)=>"Try "+t.functions[(k+1)%t.functions.length]):
    error||refine?["Try arch",error?"Try line":"Try cubic","Try bowl"]:["Try line","Try bowl"];
  const toggle=weights||table?"heights":error?"reflection":refine?"finer chords":"shading";
  const alt=weights?"Heights "+points.map(p=>p.y).join(", ")+".":(error||refine?"Shaded gaps separate chords and curve. ":"")+
    "End heights "+read(points[0].y)+" and "+read(points[n].y)+".";
  return <div className={s.lab}>
    <p><LessonFormula tex={(weights?"":"f(x)=")+t.expression}/></p>
    <RailPlot title={t.title} desc={alt+" "+t.report} caption={t.caption}
      lo={weights?0:1} hi={weights||refine?4:8} probe={t.probe} move={v=>change(0,v)}>
      <path className={s.axis} d={"M36 274H405M"+axis+" 280V41"}/>
      <text x={t.a>0?25:axis-20} y="54">{t.a>0?"f(x)":"y"}</text><text x="420" y="279">x</text>
      {points.slice(0,n).map((p,k)=>{
        const q=points[k+1],mid=t.mid[k],edge=xy(p.x,p.y)+" "+xy(q.x,q.y);
        const active=weights&&(k===t.probe||k+1===t.probe);
        return <g key={k}>
          {(error||refine)?<polygon fill={copper} opacity=".32" points={curve(p.x,t.h)}/>:
            (weights?active:table||j===1)&&<polygon fill={jade} opacity={active ? .27 : k%2 ? .16 : .09}
              points={xy(p.x,0)+" "+edge+" "+xy(q.x,0)}/>}
          {!weights&&<polyline className={s.line} points={curve(p.x,t.h)}/>}
          <polyline className={weights?s.span:s.other} points={edge}/>
          {refine&&j===1&&<>
            <path className={s.guide} d={"M"+xy(mid.x,0)+"V"+Y(mid.y)}/>
            <polyline className={s.axis} points={xy(p.x,p.y)+" "+xy(mid.x,mid.y)+" "+xy(q.x,q.y)}/>
            <circle className={s.dot} r="4" cx={X(mid.x)} cy={Y(mid.y)}/>
          </>}
        </g>;
      })}
      {points.map((p,k)=><g key={k}>
        <path className={s.axis} d={"M"+xy(p.x,p.y)+"V279"} strokeOpacity={t.node===p?1:.56}/>
        <circle className={t.node===p?s.partner:s.point} r={t.node===p?8:4} cx={X(p.x)} cy={Y(p.y)}/>
        {weights&&<text x={X(p.x)} y={Y(p.y)-14}>{p.y}</text>}
        {(weights||k===0||k===n)&&<text x={X(p.x)} y="299">{table&&i===2&&k===n?"π/2":p.x}</text>}
      </g>)}
      <text x="220" y="326">{t.focus}</text>
    </RailPlot>
    <p>{weights?"Each shaded strip uses the selected height.": "The curve is solid. Dashed chords join the sample points."}
      {refine&&j===1?" Thin lines use the midpoints too.":""}</p>
    <div>
      <button type="button" onClick={()=>change(1,(i+1)%options.length)}>{options[i]}</button>
      <button type="button" onClick={()=>change(2,1-j)}>{j?"Hide ":"Show "}{toggle}</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {(weights||table)&&j===1&&<table>
      <caption>Sample values to 6 d.p. where needed</caption>
      <thead><tr><th scope="col">x</th><th scope="col">Height</th><th scope="col">Weight</th></tr></thead>
      <tbody>{points.map(p=><tr key={p.x}><th scope="row">{read(p.x)}</th><td>{read(p.y)}</td><td>{p.weight}</td></tr>)}</tbody>
    </table>}
    {t.view>0&&<>
      <p>{t.note}</p>
      <p><LessonFormula tex="T_n=\tfrac{h}{2}(y_0+2\sum_{k=1}^{n-1}y_k+y_n)"/></p>
      {refine&&<p>Halve the old estimate and add half the old width times the sum of the new heights.</p>}
    </>}
    {t.view===2&&<p data-strip-report>{t.report} Values use up to six decimal places.</p>}
  </div>;
}
