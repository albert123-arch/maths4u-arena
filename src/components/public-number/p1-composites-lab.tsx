import type {ActivityProps} from "@/lib/public-activities";
import {compositeTrial,p1CompositesLabs,type P1CompositesModel} from "@/lib/public-p1-composites-tools";
import {circularArc,circularPoint} from "@/lib/public-p1-sector-area-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof compositeTrial>;
const pi=Math.PI;
function Track({d}:{d:Trial}){
  const unit=Math.min(105/d.r,162/(d.r+d.step/2)),r=unit*d.r,x=unit*d.step/2;
  return <>
    <rect x={-x} y={-r} width={2*x} height={2*r} fill={jade} fillOpacity=".14"/>
    <path d={"M"+(-x)+" "+(-r)+"H"+x+"M"+(-x)+" "+r+"H"+x} className={s.line}/>
    {[-1,1].map(k=><g key={k}>
      <path d={"M"+(k*x)+" "+(-r)+"V"+r} className={s.guide}/>
      <g transform={"translate("+k*(x+d.j*26)+" 0) scale("+k+" 1)"}>
        <path fill={copper} fillOpacity=".2" d={circularArc(r,-pi/2,pi/2)+"Z"}/>
        <path d={circularArc(r,-pi/2,pi/2)} className={s.span}/>
        {d.j===1&&<path data-seam d={"M0 "+(-r)+"V"+r} className={s.guide}/>}
        <circle r="3.5" fill="currentColor"/>
      </g>
    </g>)}
    <text y={-r-15}>{d.step} m</text>
    <text y="134">{d.j?"Dashed edges will join":"Two diameters are hidden"}</text>
  </>;
}
function Strip({d}:{d:Trial}){
  const R=119,r=R*d.r/d.R,a=d.angle;
  const outside=circularArc(R,0,a),inside=circularArc(r,a,0);
  return <>
    <circle r={R} className={s.grid}/><circle r={r} className={s.grid}/>
    <path d={outside+"L"+inside.slice(1)+"Z"} fill={jade} fillOpacity=".22"/>
    <path d={outside+" "+inside} className={s.line}/>
    {d.step<24&&[0,a].map(t=><path data-end key={t}
      d={"M"+circularPoint(r,t).join(" ")+"L"+circularPoint(R,t).join(" ")} className={s.span}/>)}
    <circle className={s.dot} r="4"/>
  </>;
}
function Discs({d}:{d:Trial}){
  const {left,right,height,r,R,angle,other,lens,step,j}=d;
  const union=lens&&j===1,combined=left+r+right+R;
  const u=Math.min(395/combined,118/Math.max(r,R));
  if(lens&&!step)return <circle data-coincident r={u*r} stroke={jade} fill={jade} fillOpacity=".19" strokeWidth="3"/>;
  return <g transform={"translate("+u*(left+r-right-R)/2+" 0)"}>
    {[left,right].map((offset,k)=>{
      const radius=(k?R:r)*u,half=(k?other:angle)/2;
      const path=circularArc(radius,-half,half);
      const x=offset*u;
      return <g key={k} transform={"scale("+(k?-1:1)+" 1) translate("+(-x)+" 0)"}>
        <circle r={radius} className={s.grid}/>
        {union&&<circle r={radius} fill={jade} fillOpacity=".15"/>}
        {!union&&height>0&&<path data-piece d={path+"Z"} fill={k?copper:jade} fillOpacity=".26"/>}
        {(height>0||union)&&<path d={union?circularArc(radius,half,2*pi-half):path}
          stroke={k?copper:jade} strokeWidth="3.5" fill="none"/>}
        {height>0&&<path className={s.guide} d={"M"+x+" "+(-u*height)+"L0 0L"+x+" "+u*height+"M0 0H"+x}/>}
        <circle className={s.dot} r="4"/>
      </g>;
    })}
    {height>0&&<>
      <path className={s.axis} d={"M0 "+(-u*height)+"V"+u*height}/>
      {[-1,1].map(k=><circle key={k} cy={k*u*height} className={s.dot} r="4.3"/>)}
    </>}
  </g>;
}
function Loop({d}:{d:Trial}){
  const u=122/(d.core+d.r),x=d.core*u,r=d.r*u,n=d.j,half=pi/n;
  const tangent=circularPoint(r,half),next=circularPoint(x,2*half);
  const end=[next[0]+tangent[0],next[1]+tangent[1]];
  return <g transform="rotate(-90)">
    {Array.from({length:n},(_,k)=><g key={k} transform={"rotate("+360*k/n+")"}>
      <path className={s.guide} d={"M"+x+" 0L"+next.join(" ")}/>
      <circle cx={x} r={r} fill={jade} fillOpacity=".1" stroke="currentColor" strokeWidth="1.4"/>
      <circle cx={x} r="3.5" fill="currentColor"/>
      <path data-contact d={circularArc(r,-half,half)} transform={"translate("+x+" 0)"} className={s.span}/>
      <path data-tangent d={"M"+(x+tangent[0])+" "+tangent[1]+"L"+end.join(" ")} className={s.line}/>
      <path className={s.axis} d={"M"+x+" 0l"+tangent.join(" ")}/>
    </g>)}
  </g>;
}

export default function P1CompositesLab({model,values,change}:ActivityProps<P1CompositesModel>){
  const d=compositeTrial(model,values),{step,i,j,view}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1CompositesLabs[model].fields;
  const action=d.track?j?"Join pieces":"Split track":d.strip?"Change width":d.lens?j?"Show lens":"Show union":
    d.pair?"Move right centre":j===6?"Three posts":"Add post";
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.title+". "+d.caption+". "+d.report} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      <g transform="translate(220 176)">
        {d.track?<Track d={d}/>:d.strip?<Strip d={d}/>:d.rope?<Loop d={d}/>:<Discs d={d}/>}
      </g>
    </RailPlot>
    <p>{d.track?"Change the length of each straight.":d.strip?"Each step adds 15°.":d.rope?"Dashed lines join the centres.":
      d.pair?"Offsets are distances to the chord.":"One step moves the centres by r/10."}</p>
    <div>
      <button type="button" onClick={()=>change(1,i===b?a:i+1)}>{d.pair?"Move left centre":d.strip?"Change inner radius":"Change radius"}</button>
      <button type="button" onClick={()=>change(2,j===e?c:j+1)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={d.tex}/></p>
      <p data-composites-report>{d.report}</p>
    </>}
  </div>;
}
