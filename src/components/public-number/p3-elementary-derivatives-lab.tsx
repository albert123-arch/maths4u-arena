import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {elementaryDerivativesTrial,p3ElementaryDerivativesLabs,slopeRead as read,type P3ElementaryDerivativesModel} from "@/lib/public-p3-elementary-derivatives-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Curve=(v:number)=>number|null;
export function SlopeDiagram({x,y,m,value,bounds,other,chord,breaks=[]}:{
  x:number;y:number|null;m:number|null;value:Curve;bounds:[number,number,number,number];
  other?:Curve;chord?:number;breaks?:number[];
}){
  const id=useId(),[l,r,lo,hi]=bounds;
  const X=(v:number)=>64+316*(v-l)/(r-l),Y=(h:number)=>265-209*(h-lo)/(hi-lo);
  const path=(f:Curve)=>{
    let d="",pen=false,prev=0;
    for(let i=0;i<=320;i++){
      const a=l+i*(r-l)/320,b=f(a);
      if(b===null||b<lo-(hi-lo)||b>hi+(hi-lo)){pen=false;continue;}
      if(Math.abs(b-prev)>hi-lo)pen=false;
      d+=(pen?"L":"M")+X(a)+" "+Y(b);pen=true;prev=b;
    }
    return d;
  };
  const ticks=(a:number,b:number)=>Array.from({length:5},(_,i)=>a+i*(b-a)/4);
  const second=chord===undefined?null:value(chord);
  return <g>
    <defs><clipPath id={id}><rect x="63" y="55" width="318" height="211"/></clipPath></defs>
    {ticks(l,r).map(z=><g key={z}>
      <path className={z?s.grid:s.axis} d={"M"+X(z)+" 56V265"}/>
      <text x={X(z)} y="290">{Number(z.toFixed(2))}</text>
    </g>)}
    {ticks(lo,hi).map(v=><g key={v}>
      <path className={v?s.grid:s.axis} d={"M64 "+Y(v)+"H380"}/>
      <text x="53" textAnchor="end" y={Y(v)+6}>{Number(v.toFixed(2))}</text>
    </g>)}
    <g clipPath={"url(#"+id+")"}>
      {breaks.map(v=><path key={v} d={"M"+X(v)+" 56V265"} className={s.guide}/>)}
      {other&&<path data-secondary d={path(other)} className={s.other}/>}
      <path className={s.line} d={path(value)}/>
      {m!==null&&y!==null&&<path data-tangent={read(m)} className={s.guide}
        d={"M64 "+Y(y+m*(l-x))+"L380 "+Y(y+m*(r-x))}/>}
      <path d={"M"+X(x)+" 56V265"} stroke={jade} strokeWidth="2" opacity=".5"/>
      {chord!==undefined&&second!==null&&y!==null&&<>
        <path className={s.span} d={"M"+X(x)+" "+Y(y)+"L"+X(chord)+" "+Y(second)}/>
        <circle cx={X(chord)} cy={Y(second)} r="5" fill={copper}/>
      </>}
    </g>
    {y!==null&&y>=lo&&y<=hi&&<circle cx={X(x)} cy={Y(y)} r="6" className={s.partner}/>}
    <text x="405" y="290">x</text>
    <text x="67" y="44">y</text>
  </g>;
}

export default function P3ElementaryDerivativesLab({model,values,change}:ActivityProps<P3ElementaryDerivativesModel>){
  const t=elementaryDerivativesTrial(model,values),fields=p3ElementaryDerivativesLabs[model].fields,[[,lo,hi]]=fields;
  const next=(i:number)=>change(i,values[i]===fields[i][2]?fields[i][1]:values[i]+1);
  const bounds:[number,number,number,number]=t.exp?[-1.5,1.5,0,Math.max(8,4*Math.ceil(t.value(t.x+t.h)!/4))]:
    t.wave?[-1.6,1.6,-2,2]:t.log?[-2,2,-2,2]:t.tan?[-1.6,1.6,-4,4]:[-2,2,-2,2];
  const pole=Math.PI/(2*Math.abs(t.k));
  const breaks=t.log?[-t.b/t.k]:t.tan&&!t.inverse?[-pole,pole]:[];
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={t.probe} move={v=>change(0,v)}>
      <SlopeDiagram x={t.x} y={t.y} m={t.m} value={t.value} bounds={bounds} breaks={breaks}
        other={t.wave||t.chain&&t.i===1?t.gradient:undefined} chord={t.exp?t.x+t.h:undefined}/>
      <text x="220" y="320">{t.label}</text>
    </RailPlot>
    <p>{t.exp?"Chord step "+t.h+". Compare the short chord with the dashed tangent.":t.log?"The vertical dashed line marks the log boundary.":
      t.tan?"Use radians. Check for breaks in the curve.":t.wave?"The second dashed curve is the derivative, with x in radians.":
      "Inner value "+read(t.u)+", inner rate "+read(t.du)+". "+(t.i?"The coloured dashed curve is the derivative.":"Compare the tangent with the inner rate.")}</p>
    <div>
      <button type="button" onClick={()=>next(1)}>{t.chain?"Toggle derivative":"Next rate"}</button>
      <button type="button" onClick={()=>next(2)}>{t.exp?"Change step":t.log?"Shift input":"Swap function"}</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {t.view===2&&<p data-gradient-report>{t.report} Readings use up to four decimal places.</p>}
  </div>;
}
