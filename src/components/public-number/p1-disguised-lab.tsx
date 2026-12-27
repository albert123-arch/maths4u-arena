import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {inputTrial,type P1DisguisedModel} from "@/lib/public-p1-disguised-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,paper,jade,RailPlot} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P1DisguisedLab({model,values,change}:ActivityProps<P1DisguisedModel>){
  const id=useId(),d=inputTrial(model,values);
  const {u,form,angle,map,inputs}=d;
  const root=form==="root",inner=form==="inner",reciprocal=form==="reciprocal";
  const [l,r,low,high]=angle?[0,360,-2,2]:root?[-4,20,-3,5]:inner?[-6,6,-6,8]:reciprocal?[-4,4,-5,5]:[-4,4,-2,10];
  const X=(x:number)=>58+338*(x-l)/(r-l),Y=(v:number)=>277-219*(v-low)/(high-low);
  const split=form==="tan"?[90,270]:reciprocal?[0]:[];
  const cuts=[root?d.p:l,...split,r];
  function arc(left:number,right:number){
    return Array.from({length:129},(_,i)=>{
      const t=i/128,x=left+(right-left)*(root?t*t:t),y=map(x);
      return y===null?"":(i===0?"M":"L")+X(x)+" "+Y(y);
    }).join("");
  }
  return <div className={s.lab}>
    <p><LessonFormula tex={"u="+d.substitution}/></p>
    <p><LessonFormula tex={d.reduced}/></p>
    <RailPlot title={angle?"One turn in degrees":"Which x gives this level?"} desc={d.report}
      caption={"Level u = "+u+" · "+inputs.length+" "+(angle?(inputs.length===1?"angle":"angles"):inputs.length===1?"input":"inputs")}
      lo={d.limits[0]} hi={d.limits[1]} formatTick={step=>step/2} probe={d.step} move={v=>change(0,v)}>
      <defs><clipPath id={id}><rect x="57" y="49" width="340" height="240"/></clipPath></defs>
      {[0,.25,.5,.75,1].map(t=>{
        const x=l+(r-l)*t,y=low+(high-low)*t;
        return <g key={t}>
          <path className={s.grid} d={"M"+X(x)+" 58V277 M58 "+Y(y)+"H396"}/>
          <text x={X(x)} y="313">{x}{angle?"°":""}</text>
          <text x="48" y={Y(y)+5} textAnchor="end">{y}</text>
        </g>;
      })}
      <path className={s.axis} d={"M58 "+Y(0)+"H403l-7 -5m7 5l-7 5 M"+X(0)+" 277V46l-4 7m4 -7l4 7"}/>
      <text x="419" y={Y(0)+6}>x</text><text x={X(0)+21} y="46">u</text>
      <g clipPath={"url(#"+id+")"}>
        {split.map(t=><path key={t} className={s.guide} d={"M"+X(t)+" 49V289"}/>)}
        {cuts.slice(1).map((right,i)=><path key={i} className={s.line}
          d={arc(cuts[i]+(i?0.002:0),right-(i<split.length?0.002:0))}/>)}
        <path className={s.other} d={"M58 "+Y(u)+"H396"}/>
      </g>
      {angle&&<circle cx={X(360)} cy={Y(map(360)!)} r="5" stroke={jade} strokeWidth="2.5" fill={paper}/>}
      {inputs.map(x=><circle key={x} data-input cx={X(x)} cy={Y(u)} r="6" className={s.point}/>)}
    </RailPlot>
    <p>{angle?"Leave out 360°. ":""}Each slider step changes u by 0.5.</p>
    <div>
      {d.levels.map((v,i)=><button type="button" key={v} aria-pressed={v===u}
        onClick={()=>change(0,v*2)}>Root {i+1}</button>)}
      <button type="button" onClick={()=>change(1,d.card%d.count+1)}>Next equation</button>
    </div>
    <Modes view={d.view} choose={v=>change(2,v)}/>
    {d.view>0&&<p>{d.hint}</p>}
    {d.view===2&&<>
      <p data-input-report>{d.report}</p>
      <table><caption>Return from u to x</caption>
        <thead><tr><th scope="col">Root u</th><th scope="col">{angle?"Angles":"Inputs x"}</th></tr></thead>
        <tbody>{d.branches.map(row=><tr key={row.t}>
          <th scope="row">{row.t}</th><td>{row.values.length?d.show(row.values):"No match"}</td>
        </tr>)}</tbody>
      </table>
    </>}
  </div>;
}
