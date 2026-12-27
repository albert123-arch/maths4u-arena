import type {ActivityProps} from "@/lib/public-activities";
import {countTrial,type S1BinomialNormalModel} from "@/lib/public-s1-binomial-normal-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,jade,copper,RailPlot} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function S1BinomialNormalLab({model,values,change}:ActivityProps<S1BinomialNormalModel>){
  const d=countTrial(model,values);
  const {mean,sd,gate,band,mode,step,index,view}=d;
  const radius=Math.max(gate?4:7,Math.ceil(3.5*sd));
  const left=Math.floor(mean)-radius-.5,right=Math.ceil(mean)+radius+.5;
  const width=370/(right-left);
  const X=(x:number)=>35+(x-left)*width;
  const peak=1/(Math.sqrt(2*Math.PI)*sd);
  const Y=(p:number)=>242-167*p/Math.max(...d.bars,peak);
  const density=(x:number)=>peak*Math.exp(-.5*((x-mean)/sd)**2);
  function curve(l:number,r:number){
    const steps=Math.ceil((r-l)*width/3);
    return Array.from({length:steps+1},(_,i)=>{
      const x=l+(r-l)*i/steps;
      return (i?"L":"M")+X(x).toFixed(2)+" "+Y(density(x)).toFixed(2);
    }).join("");
  }
  const a=Math.max(left,d.low),b=Math.min(right,d.high);
  const tick=Math.floor(radius/2);
  const bound=(x:number)=>"\\dfrac{"+x+"-"+mean+"}{\\sqrt{"+d.variance+"}}";
  return <div className={s.lab}>
    <p><LessonFormula tex={"X\\sim B("+d.n+","+d.p+")"}/></p>
    <RailPlot title={d.title} desc={d.event+". Normal comparison: "+d.region} caption={d.caption}
      lo={gate?10:-6} hi={gate?55:6} probe={step} formatTick={v=>gate?v:v+mean} move={v=>change(0,v)}>
      <text x="220" y="51">Counts and normal overlay</text>
      {a<b&&<path data-strip d={curve(a,b)+"V242H"+X(a)+"Z"} fill={jade} opacity=".27"/>}
      {d.bars.map((v,i)=>i<left||i>right?null:
        <rect key={i} data-bar={i} data-included={d.chosen[i]} x={X(i-.5)} width={width} y={Y(v)} height={242-Y(v)}
          stroke={d.chosen[i]?jade:"currentColor"} strokeOpacity=".8" strokeWidth="1"
          fill={d.chosen[i]?jade:"currentColor"} fillOpacity={d.chosen[i] ? .43 : .07}/>)}
      <path d={curve(left,right)} fill="none" stroke={copper} strokeWidth="3"/>
      <path className={s.axis} d="M35 242H405"/>
      {[...new Set([a,b])].map(t=>t===left||t===right?null:<path key={t} data-edge={t} className={s.guide} d={"M"+X(t)+" 68V246"}/>)}
      {[-2,-1,0,1,2].map(i=>{
        const n=Math.round(mean)+i*tick;
        return n<0||n>d.n?null:<g key={n}>
          <path d={"M"+X(n)+" 242v6"} className={s.axis}/>
          <text x={X(n)} y="270">{n}</text>
        </g>;
      })}
      <text x="220" y="308">{gate?d.event:band?"First slider at "+d.k+" · other at "+d.second:"Count k = "+d.k}</text>
    </RailPlot>
    {gate?<div>
      <button type="button" onClick={()=>change(1,index%9+1)}>Next p</button>
      <button type="button" onClick={()=>change(1,10-index)}>Swap p and q</button>
    </div>:<div>
      {band?<><button type="button" disabled={mode===-6} onClick={()=>change(2,mode-1)}>Other − 1</button>
        <button type="button" disabled={mode===6} onClick={()=>change(2,mode+1)}>Other + 1</button>
        <button type="button" onClick={()=>change(2,step)}>Same count</button></>:
        (d.mass?["Full bar","Point only"]:["Include k","Exclude k"]).map((name,i)=>
          <button type="button" key={name} aria-pressed={mode===i} onClick={()=>change(2,i)}>{name}</button>)}
      <button type="button" onClick={()=>change(1,index%d.count+1)}>Next model</button>
    </div>}
    {view>0&&<p>{d.hint}</p>}
    <Modes view={view} choose={v=>change(values.length-1,v)}/>
    {view===2&&<>
      <p data-count-report>{d.report}</p>
      {d.suitable&&<p><LessonFormula tex={"Y\\sim N("+mean+","+d.variance+")"}/></p>}
      {!gate&&!d.point&&[d.low,d.high].filter(Number.isFinite).map(x=>
        <p key={x}><LessonFormula tex={"z="+bound(x)+"\\approx"+((x-mean)/sd).toFixed(3)}/></p>)}
      <table><caption>{d.event} · comparison</caption>
        <thead><tr><th scope="col">Binomial</th><th scope="col">{d.point?"Point":"Normal"}</th></tr></thead>
        <tbody><tr><td>{d.exact.toFixed(5)}</td><td>{d.suitable?d.approx.toFixed(5):"Unsuitable"}</td></tr></tbody>
      </table>
    </>}
  </div>;
}
