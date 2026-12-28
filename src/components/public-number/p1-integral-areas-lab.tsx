import type {ActivityProps} from "@/lib/public-activities";
import {areaLabel as f,areaTrial,p1IntegralAreasLabs,type P1IntegralAreasModel} from "@/lib/public-p1-integral-areas-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof areaTrial>;
const series=(a:number,b:number,n=96)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
function Slices({t}:{t:Trial}){
  const {low,high,side,point,a,b,c}=t;
  const inputs=series(low,high),values=[0,...inputs.map(a),...inputs.map(b)];
  const min=Math.min(...values),max=Math.max(...values);
  const X=(v:number)=>50+340*(v-(side?min:low))/(side?max-min:high-low);
  const Y=(v:number)=>232-158*(v-(side?low:min))/(side?high-low:max-min);
  const pair=(z:number,w:number)=>side?X(w)+","+Y(z):X(z)+","+Y(w);
  const path=(zs:number[],fn:(z:number)=>number)=>zs.map(z=>pair(z,fn(z))).join(" ");
  const stripe=(z:number)=>"M"+pair(z,a(z))+"L"+pair(z,b(z));
  return <>
    <text x="220" y="51">{t.strips?t.mode+" sum · ":""}{low} ≤ {t.sym} ≤ {high}</text>
    {(!side||low<=0)&&<path className={s.grid} d={"M40 "+Y(0)+"H400"}/>}
    <path className={s.grid} d={"M"+X(0)+" 65V242"}/>
    {t.strips?t.boxes.map(({l,r,small,large,middle},i)=>{
      const v=[small,large,middle][c];
      return <g key={i} data-strip>
        <rect x={X(l)} y={Y(v)} width={X(r)-X(l)} height={Y(0)-Y(v)} stroke={copper} fill={copper} fillOpacity=".15" strokeWidth="1.6"/>
        <path d={"M"+X(l)+" "+Y(v)+"H"+X(r)} stroke={copper} strokeWidth="3"/>
      </g>;
    }):t.pieces.map(({l,r,signed},i)=>{
      const part=series(l,r,48);
      return <polygon key={i} data-piece={Math.sign(signed)} points={path(part,a)+" "+path(part.reverse(),b)}
        fill={signed<0?copper:jade} opacity=".23"/>;
    })}
    <polyline className={s.line} points={path(inputs,a)}/>
    {!t.strips&&!t.axis&&<polyline className={s.other} points={path(inputs,b)}/>}
    {t.cuts.map(z=><circle key={z} cx={X(side?a(z):z)} cy={Y(side?z:a(z))} className={s.dot} r="5"/>)}
    {side&&c===1&&series(low,t.end,12).map((z,i)=><path key={i} d={stripe(z)} className={s.grid}/>)}
    {!t.strips&&<>
      <path d={stripe(point)} className={s.axis} data-gap/>
      {[a,b].map((fn,i)=><circle key={i} cx={X(side?fn(point):point)} cy={Y(side?point:fn(point))} className={s.dot} r="4"/>)}
    </>}
    {t.strips?<text x="220" y="272">Sum {f([t.lower,t.upper,t.mid][c])} · integral {f(t.area)}</text>:
      <text x="220" y="272">Signed {f(t.signed)} · area {f(t.area)}</text>}
    <text x="220" y="307">{t.strips?"Upper − lower = "+f(t.upper-t.lower):t.side?"Width "+f(t.gap):
      t.axis?"Height "+f(t.gap):"First − second = "+f(t.gap)}</text>
  </>;
}
export default function P1IntegralAreasLab({model,values,change}:ActivityProps<P1IntegralAreasModel>){
  const t=areaTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,,last],[,min,max]]=p1IntegralAreasLabs[model].fields;
  const action=t.strips?"Change sum":t.between?"Shift both":t.side?c?"Hide widths":"Show widths":c?"Hide pieces":"Show pieces";
  const tick=(v:number)=>t.strips?v:v===lo?t.low:t.high;
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)} formatTick={tick}>
      <Slices t={t}/>
    </RailPlot>
    <p>{t.strips?"Change the number of equal strips and choose how to measure their heights.":
      t.side?"The highlighted width ends at the two boundaries. The probe sets the upper y limit.":
      t.axis?"Shading stops at the probe. A crossing can reverse the sign.":
      "The signed result uses the first graph minus the second. The vertical segment shows their separation."} Values are rounded where needed.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>Next case</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{action}</button>
    </div>
    {(t.axis||t.swap)&&c===1&&<p data-split>Signed contributions in order · {t.pieces.map(p=>f(p.signed)).join(", ")}</p>}
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-area-report>{t.report}</p>
    </>}
  </div>;
}
