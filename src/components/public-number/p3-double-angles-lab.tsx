import type {ActivityProps} from "@/lib/public-activities";
import {doubleAnglesTrial,p3DoubleAnglesLabs,type P3DoubleAnglesModel} from "@/lib/public-p3-double-angles-tools";
import {trigValues,trigRead as read} from "@/lib/public-p3-reciprocal-functions-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof doubleAnglesTrial>;
function Compare({t}:{t:Trial}){
  const X=(n:number)=>220+n*107,Y=(n:number)=>161-n*107;
  if(t.turn)return <g>
    <path className={s.axis} d="M73 161H367M220 39V284"/>
    <circle cx="220" cy="161" r="107" className={s.grid}/>
    {[t.a,t.d].map((p,i)=><g key={i}>
      <path className={i?s.line:s.other} d={"M220 161L"+X(p.cos)+" "+Y(p.sin)}/>
      <path className={s.guide} d={"M"+X(p.cos)+" "+Y(p.sin)+"H220"}/>
      <circle cx={X(p.cos)} cy={Y(p.sin)} r={t.index===i?4:8} fill={i?jade:copper}/>
    </g>)}
    <text x="220" y="300">Dashed at x, solid at 2x</text>
  </g>;
  const a=t.a.cos**2,b=t.a.sin**2;
  return <g>
    {[a,b].map((value,i)=><g key={i}>
      <text x="220" y={83+110*i}>{i?"sin² x":"cos² x"} = {read(value)}</text>
      <rect x="70" y={100+110*i} width="300" height="36" className={s.grid}/>
      <rect x="70" y={100+110*i} width={300*value} height="36" fill={i?copper:jade}/>
    </g>)}
    <path className={s.guide} d={"M"+(70+a*300)+" 136V155H"+(70+b*300)+"V210"}/>
    <text x="70" y="274">0</text><text x="370" y="274">1</text>
  </g>;
}
function Plot({t}:{t:Trial}){
  const {quadratic:q,slope,polynomial}=t;
  const X=(v:number)=>q?220+90*v:58+.9*v,Y=(y:number)=>163-(q?14:slope?26:55)*y;
  const limit=q?8:slope?4.4:2;
  function curve(alt=false){
    let path="",pen=false;
    for(let i=0;i<=720;i++){
      const x=q?i/200-1.8:i/2;
      const y=q?polynomial(x):slope?trigValues(alt?x:2*x).tan:alt?t.k*trigValues(x)[t.ratio]:trigValues(2*x).sin;
      if(y===null||Math.abs(y)>limit){pen=false;continue;}
      path+=(pen?"L":"M")+X(x)+" "+Y(y);pen=true;
    }
    return path;
  }
  const dots=q?t.roots.map(n=>[n,0]):[];
  const px=X(q?t.u:t.x),val=q?t.residual:slope?t.d.tan:t.d.sin;
  return <g>
    {q&&<rect x={X(-1)} y="51" width="180" height="224" fill={jade} opacity=".12"/>}
    {(q?[-1.5,-1,0,1,1.5]:[0,90,180,270,360]).map(x=><g key={x}>
      <path className={x?s.grid:s.axis} d={"M"+X(x)+" 49V277"}/>
      <text x={X(x)} y="299">{x}{q?"":"°"}</text>
    </g>)}
    {(q?[-8,-4,0,4,8]:slope?[-4,-2,0,2,4]:[-2,-1,0,1,2]).map(y=><g key={y}>
      <path className={y?s.grid:s.axis} d={"M58 "+Y(y)+"H382"}/>
      <text x="34" y={Y(y)+6}>{y}</text>
    </g>)}
    {slope&&[45,135,225,315].map(x=><path key={x} d={"M"+X(x)+" 49V277"} className={s.guide}/>)}
    {!q&&(!slope||!!t.index)&&<path className={s.other} d={curve(true)}/>}
    <path className={s.line} d={curve()}/>
    {dots.map(([x,y])=><circle key={x} cx={X(x)} cy={Y(y)} r="7" fill={Math.abs(x)<=1?copper:paper} stroke={copper} strokeWidth="3"/>)}
    <path d={"M"+px+" 49V277"} stroke={jade} strokeWidth="2" opacity=".55"/>
    {val!==null&&<circle cx={px} cy={Y(val)} r="5" data-double-point className={s.partner}/>}
  </g>;
}
export default function P3DoubleAnglesLab({model,values,change}:ActivityProps<P3DoubleAnglesModel>){
  const t=doubleAnglesTrial(model,values),fields=p3DoubleAnglesLabs[model].fields,[[,lo,hi]]=fields;
  const next=(i:number)=>change(i,values[i]===fields[i][2]?fields[i][1]:values[i]+1);
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={t.probe} move={v=>change(0,v)}>
      {t.square||t.turn?<Compare t={t}/>:<Plot t={t}/>}
      <text x="220" y="324">{t.label}</text>
    </RailPlot>
    <p>{t.turn?"Compare the radius at x with the one that turns twice as fast.":t.square?"Read the upper length minus the lower length.":
      t.slope?"Solid curve for tan 2x. The comparison adds tan x as a dashed curve.":
      t.quadratic?"Use u = "+t.ratio+" x. Filled roots are possible. A hollow root lies outside the range.":
      "The solid curve shows sin 2x. The dashed curve shows the right side."}</p>
    <div>
      <button type="button" onClick={()=>next(1)}>{t.turn?"Swap focus":t.square?"Next form":t.slope?"Toggle comparison":"Swap ratio"}</button>
      {fields.length===4&&<button type="button" onClick={()=>next(2)}>Next multiplier</button>}
    </div>
    <Modes view={t.view} choose={v=>change(fields.length-1,v)}/>
    {t.view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {t.view===2&&<p data-double-report>{t.report} Readings use up to four decimal places.</p>}
  </div>;
}
