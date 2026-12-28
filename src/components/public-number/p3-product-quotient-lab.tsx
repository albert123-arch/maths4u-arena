import type {ActivityProps} from "@/lib/public-activities";
import {productQuotientTrial,p3ProductQuotientLabs,type P3ProductQuotientModel} from "@/lib/public-p3-product-quotient-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade,copper,paper} from "./am-vector-plane";
import {SlopeDiagram} from "./p3-elementary-derivatives-lab";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof productQuotientTrial>;
function Changes({t}:{t:Trial}){
  if(t.area){
    const w=32*t.width,h=32*t.height,x=220-w/2,y=278-h,dx=t.dw*32,dy=t.dh*32;
    return <g>
      <rect x={x} y={y} width={w} height={h} className={s.grid} style={{fill:jade,opacity:.14}}/>
      <rect x={x} y={y-dy} width={w} height={dy} fill={jade}/>
      <rect x={x+w} y={y} width={dx} height={h} fill={copper}/>
      <rect x={x+w} y={y-dy} width={dx} height={dy} fill="currentColor" data-corner/>
      <text x={x-32} y={y+h/2}>v = {t.height}</text>
      <text x="220" y="302">u = {t.width}</text>
    </g>;
  }
  return <g>
    {[t.first,t.second].map((v,i)=><g key={i}>
      <text x="220" y={87+i*113}>{i?"uv′":"u′v"} = {v}</text>
      <path className={s.grid} d={"M54 "+(122+113*i)+"H386"}/>
      <rect x={220+13*Math.min(0,v)} y={107+113*i} width={13*Math.abs(v)} height="30" fill={i?copper:jade}/>
      <path className={s.axis} d={"M220 "+(98+i*113)+"v48"}/>
    </g>)}
    <text x="220" y="288">{t.divide?"Subtract, then divide by v²":"Add the two terms"}</text>
  </g>;
}
export default function P3ProductQuotientLab({model,values,change}:ActivityProps<P3ProductQuotientModel>){
  const t=productQuotientTrial(model,values),fields=p3ProductQuotientLabs[model].fields,[[,lo,hi]]=fields;
  const next=(i:number)=>change(i,values[i]===fields[i][2]?fields[i][1]:values[i]+1);
  const bounds:[number,number,number,number]=t.product&&t.i===0?[-1.5,1.5,-4,12]:t.hole?[-1.5,1.5,-3,3]:[-1.5,1.5,-2,2];
  const X=(x:number)=>64+316*(x+1.5)/3,Y=(v:number)=>265-209*(v+3)/6;
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={t.probe} move={v=>change(0,v)}>
      {t.area||t.quotient?<Changes t={t}/>:<>
        <SlopeDiagram x={t.x} y={t.y} m={t.m} value={t.value} bounds={bounds} other={t.j?t.grad:undefined}/>
        {t.hole&&<circle data-gap cx={X(t.edge)} cy={Y(2*t.edge)} r="6" stroke={jade} strokeWidth="3" fill={paper}/>}
        {t.hole&&t.j===1&&<circle cx={X(t.edge)} cy={Y(1)} r="6" stroke={copper} strokeWidth="3" fill={paper}/>}
      </>}
      <text x="220" y="326">{t.label}</text>
    </RailPlot>
    <p>{t.area?"Width grows by h and height by 2h. Inspect the small corner at top right.":
      t.quotient?"Right is positive and left is negative. Check the sign before combining the bars.":
      t.hole?"An open point marks the excluded input.":t.j?"Compare the coloured dashed derivative with the slope of the solid curve.":"Compare the dashed tangent at different inputs."}</p>
    <div>
      <button type="button" onClick={()=>next(1)}>{t.area?"Next width":t.quotient?"Swap order":"Next function"}</button>
      <button type="button" onClick={()=>next(2)}>{t.area?"Next height":t.quotient?"Swap rule":"Toggle derivative"}</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {t.view===2&&<p data-rule-report>{t.report} Readings use up to four decimal places.</p>}
  </div>;
}
