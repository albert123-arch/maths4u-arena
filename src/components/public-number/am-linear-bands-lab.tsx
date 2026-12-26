import type {ActivityProps} from "@/lib/public-activities";
import {linearBand,type AmLinearBandsModel} from "@/lib/public-am-linear-bands-tools";
import {LessonFormula} from "../lesson-formula";
import {CurvePlane,ticks} from "./curve-plane";
import s from "./curve-plane.module.css";

const corner=(a:number,b:number)=>a?[-b/a]:[];
function scale(values:number[]){
  const lo=Math.min(-2,...values),hi=Math.max(2,...values),gap=(hi-lo)*0.1;
  return ticks(lo-gap,hi+gap,5);
}

function SolutionLine({data}: {data:ReturnType<typeof linearBand>}){
  const {discrete,integers,test,strict,boundaries,gaps,solution,selection}=data;
  const mark=(x:number,solid:boolean)=><circle cx={x} cy="19" r="5.5" stroke="var(--copper)"
    strokeWidth="2.5" fill={solid?"var(--copper)":"var(--page)"}/>;
  const X=(i:number)=>24+390*i/(gaps.length);
  return <svg viewBox="0 0 438 54" role="img" aria-label={discrete?"Integer solutions · "+selection:"Solution intervals · "+solution}>
    <path d="M20 19H418" className={s.axis}/>
    {discrete?integers.map((n,i)=>{
      const x=24+390*i/(integers.length-1);
      return <g key={n} data-integer={n} data-kept={test(n)}>
        {test(n)?mark(x,true):<path className={s.axis} d={"M"+x+" 14v10"}/>}
        <text x={x} y="48" textAnchor="middle">{n}</text>
      </g>;
    }):<>
      {gaps.map(({allowed,lo,hi},i)=>allowed&&<g key={i} stroke="var(--copper)" strokeWidth="4" fill="none">
        <path d={"M"+X(i)+" 19H"+X(i+1)}/>
        {!lo&&<path d="M31 12L22 19L31 26"/>}
        {!hi&&<path d="M407 12L416 19L407 26"/>}
      </g>)}
      {boundaries.map(({exact},i)=><g key={exact} data-edge={exact} data-closed={!strict}>
        {mark(X(i+1),!strict)}
        <text x={X(i+1)} y="48" textAnchor="middle">{exact}</text>
      </g>)}
    </>}
  </svg>;
}

export default function AmLinearBandsLab({model,values,change}:ActivityProps<AmLinearBandsModel>){
  const data=linearBand(model,values);
  const {a,b,c,d,stage,twin,t,strict,left,right,test,cuts,boundaries,gaps,solution,discrete,selection,kept,lhs,rhs}=data;
  const xs=scale([...corner(a,b),...corner(c,d),...boundaries.map(pt=>pt.x),t,...(discrete?[-t]:[])]);
  const ys=scale([left(0),right(0),...boundaries.map(pt=>pt.y),...(discrete?[]:[left(t),right(t)])]);
  const comparison=strict?">":"≤";
  return <div className={s.lab+" "+s.wideAxis}>
    <p><LessonFormula tex={lhs+(strict?">":"\\le ")+rhs}/></p>
    <div>{["At most","Greater than"].map((name,i)=>
      <button type="button" key={name} aria-pressed={Number(strict)===i} onClick={()=>change(values.length-3,i)}>{name}</button>)}</div>
    <p>Solid · left side / dashed · right side</p>
    <CurvePlane xs={xs} ys={ys} label={lhs+" "+comparison+" "+rhs+". "+(stage===2?solution:"Compare the two heights.")}>
      {({x,y,lo,hi})=>{
        const trace=(turns:number[],value:(h:number)=>number)=>[lo,...turns,hi].map(h=>x(h)+","+y(value(h))).join(" ");
        return <>
          {stage===2&&gaps.map((part,i)=>part.allowed&&<rect key={i} data-band="true" x={x(part.lo?.x??lo)}
            y="26" width={x(part.hi?.x??hi)-x(part.lo?.x??lo)} height="270" fill="var(--jade)" opacity="0.16"/>)}
          <polyline className={s.line} points={trace(corner(a,b),left)}/>
          <polyline className={s.other} points={trace(twin?corner(c,d):[],right)}/>
          {stage>0&&boundaries.map(pt=><g key={pt.exact}>
            <path className={s.guide} d={"M"+x(pt.x)+" "+y(pt.y)+"V296"}/>
            <circle cx={x(pt.x)} cy={y(pt.y)} r="5.5" fill={strict?"var(--page)":"currentColor"} stroke="currentColor" strokeWidth="2"/>
          </g>)}
          {!discrete&&<g>
            <line x1={x(t)} x2={x(t)} y1={y(left(t))} y2={y(right(t))} className={s.guide}/>
            <circle className={s.partner} cx={x(t)} cy={y(left(t))} r="5"/>
            <circle className={s.span} cx={x(t)} cy={y(right(t))} r="8"/>
          </g>}
        </>;
      }}
    </CurvePlane>
    <div>{["Compare","Meetings","Shade x"].map((name,i)=>
      <button type="button" key={name} aria-pressed={stage===i} onClick={()=>change(values.length-1,i)}>{name}</button>)}</div>
    {discrete?<p>Integer inputs from {-t} to {t}</p>:<>
      <p>At x = {t} · left {left(t)} · right {right(t)}</p>
      <p>{test(t)?"Included":"Excluded"} at this input</p>
    </>}
    {stage>0&&<p>Equal heights · {cuts.solution}</p>}
    {stage===2&&<>
      <p><strong>{solution}</strong></p>
      <SolutionLine data={data}/>
      {discrete?<p>{kept.length} accepted · {selection}</p>:boundaries.length>0&&<p>{strict?"Open circles exclude equality.":"Filled circles include equality."}</p>}
    </>}
  </div>;
}
