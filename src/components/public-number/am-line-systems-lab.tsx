import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {lineSystem,type AmLineSystemsModel} from "@/lib/public-am-line-systems-tools";
import {LessonFormula} from "../lesson-formula";
import {CurvePlane,ticks} from "./curve-plane";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof lineSystem>;
type MapValue=(v:number)=>number;

function Markers({d,x,y}:{d:Data;x:MapValue;y:MapValue}){
  if(d.view!==2)return null;
  const [p,q]=d.points;
  return <>
    {d.chord&&q&&<line className={s.span} data-chord={d.length} x1={x(p.x)} x2={x(q.x)} y1={y(p.y)} y2={y(q.y)}/>}
    {d.trial.map((v,i)=><g key={i}>
      <path className={s.guide} d={"M"+x(0)+" "+y(v.y)+"H"+x(v.x)+"V"+y(0)}/>
      <circle className={v.valid?s.partner:s.point} data-pair={v.valid?"valid":"swapped"} cx={x(v.x)} cy={y(v.y)} r="6"/>
    </g>)}
  </>;
}

function Conic({d}:{d:Data}){
  const id="system"+useId().replace(/[^a-z0-9]/gi,"");
  const rx=Math.sqrt(d.N/(1+d.t/2)),ry=Math.sqrt(d.N/(1-d.t/2));
  const reach=Math.max(Math.abs(d.h),Math.abs(d.j))+Math.max(rx,ry);
  const needed=Math.max(reach,Math.abs(d.k)/Math.sqrt(1+d.m*d.m));
  const step=Math.max(1,Math.ceil((needed+0.4)/4)),edge=4*step;
  const unit=158/edge,x=(n:number)=>209+unit*n,y=(n:number)=>181-unit*n;
  const axis=Array.from({length:9},(_,i)=>(i-4)*step);
  const X=(z:number)=>x(d.side?d.line(z):z),Y=(z:number)=>y(d.side?z:d.line(z));
  return <svg viewBox="0 0 410 386" role="img" aria-label={(d.t?"Ellipse":"Circle")+" and line on equal scales. "+(d.view?d.report:"Predict where they meet.")}>
    <defs><clipPath id={id}><rect x="50" y="22" width="318" height="318"/></clipPath></defs>
    {axis.map(t=><g key={t}>
      <path d={"M"+x(t)+" 23V339M51 "+y(t)+"H367"} className={t?s.grid:s.axis}/>
      <text x={x(t)} y="367" textAnchor="middle">{t}</text>
      <text x="40" y={y(t)+6} textAnchor="end">{t}</text>
    </g>)}
    <text x="386" y="187">x</text><text x="221" y="17">y</text>
    <g clipPath={"url(#"+id+")"}>
      <ellipse className={s.line} data-conic={d.t} cx={x(d.h)} cy={y(d.j)} rx={rx*unit} ry={ry*unit}
        transform={"rotate(-45 "+x(d.h)+" "+y(d.j)+")"}/>
      <line className={s.other} data-line="true" x1={X(-edge)} x2={X(edge)} y1={Y(-edge)} y2={Y(edge)}/>
      {d.chord&&<circle className={s.dot} cx={x(d.h)} cy={y(d.j)} r="4"/>}
      <Markers d={d} x={x} y={y}/>
    </g>
  </svg>;
}

function range(vals:number[]){
  const min=Math.min(0,...vals),max=Math.max(0,...vals),pad=Math.max(1,(max-min)*0.15);
  return ticks(min-pad,max+pad,5);
}

function Parabola({d}:{d:Data}){
  const centre=-d.b/(2*d.a),closest=-d.B/(2*d.A);
  const independent=range([centre,closest,...d.points.map(p=>p.z)]);
  const dependent=range([d.c,d.k,d.curve(centre),d.curve(closest),d.line(closest),...d.points.map(p=>p.w)]);
  const first=independent[0],last=independent.at(-1)!;
  return <CurvePlane xs={d.side?dependent:independent} ys={d.side?independent:dependent}
    label={(d.side?"Sideways parabola":"Parabola")+" and line. "+(d.view?d.report:"Estimate both coordinates.")}>
    {({x,y})=>{
      const xy=(z:number,w:number)=>x(d.side?w:z)+" "+y(d.side?z:w);
      const mid=(first+last)/2,control=d.curve(first)+(mid-first)*(2*d.a*first+d.b);
      return <>
        <path className={s.line} data-parabola={d.independent}
          d={"M"+xy(first,d.curve(first))+"Q"+xy(mid,control)+" "+xy(last,d.curve(last))}/>
        <path className={s.other} data-line="true" d={"M"+xy(first,d.line(first))+"L"+xy(last,d.line(last))}/>
        <Markers d={d} x={x} y={y}/>
      </>;
    }}
  </CurvePlane>;
}

export default function AmLineSystemsLab({model,values,change}:ActivityProps<AmLineSystemsModel>){
  const d=lineSystem(model,values),kIndex=d.par||d.chord?4:d.mixed?3:2;
  const buttons=["Graphs","Substitute","Check pairs"];
  return <div className={s.lab}>
    <p><LessonFormula tex={d.curveText}/></p>
    <p>Dashed line · <LessonFormula tex={d.lineText}/></p>
    {d.par?<Parabola d={d}/>:<Conic d={d}/>}
    <div>{buttons.map((label,i)=><button key={label} type="button" aria-pressed={d.view===i}
      onClick={()=>change(values.length-1,i)}>{label}</button>)}</div>
    {d.view>0&&<>
      <p>Replace {d.dependent} · <LessonFormula tex={d.equation}/></p>
      <p data-discriminant={d.D}>{d.report}</p>
    </>}
    {d.view===2&&<>
      {d.points.map((p,i)=>{
        const partner=d.swapped?d.points[1-i]:p;
        const tex=d.side?"("+partner.X+",\\ "+p.Y+")":"("+p.X+",\\ "+partner.Y+")";
        return <p key={i} data-coordinates={tex}><LessonFormula tex={tex}/> · {d.trial[i].valid?"fits both":"fails the line"}</p>;
      })}
      {d.length&&<p>Chord length <LessonFormula tex={d.length}/></p>}
      {d.par&&d.points.length===2&&<button type="button" onClick={()=>change(5,1-values[5])}>{d.swapped?"Restore pairs":"Swap partners"}</button>}
    </>}
    <div>
      {d.chord&&<button type="button" onClick={()=>change(5,1-values[5])}>Switch variables</button>}
      {d.mixed&&<button type="button" onClick={()=>change(0,d.t===1?-1:d.t+1)}>Change xy term</button>}
      <button type="button" onClick={()=>change(kIndex-1,-d.m)}>Reverse gradient</button>
      <button type="button" disabled={d.k<=-12} onClick={()=>change(kIndex,d.k-1)}>k − 1</button>
      <button type="button" disabled={d.k>=12} onClick={()=>change(kIndex,d.k+1)}>k + 1</button>
    </div>
  </div>;
}
