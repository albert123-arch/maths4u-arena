import type {ActivityProps} from "@/lib/public-activities";
import {afterTime,amVelocityCompositionLabs,driftTrial,type AmVelocityCompositionModel} from "@/lib/public-am-velocity-composition-tools";
import {signed,type XY} from "@/lib/public-am-vector-notation-tools";
import {Arrow,copper,Grid,Modes,RailPlot,X,Y} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function AmVelocityCompositionLab({model,values,change}:ActivityProps<AmVelocityCompositionModel>){
  const d=driftTrial(model,values),last=values.length-1,check=d.view===2;
  const [label,lo,hi]=amVelocityCompositionLabs[model].fields[d.control];
  const limits=d.kind==="tracks"?[...d.A,...d.B,...afterTime(d.A,d.u,4),...afterTime(d.B,d.w,4)]:
    d.kind==="bank"?[...d.landing,...d.tip]:[...d.current,...(d.boat??[]),...(d.ground??[])];
  const stride=Math.max(1,Math.ceil(Math.max(...limits.map(Math.abs))/5));
  const plot=([x,y]:XY):XY=>[x/stride,y/stride];
  function trail(p:XY,v:XY,mark:XY,alt:boolean){
    const q=afterTime(p,v,4);
    return <g>
      <path d={"M"+X(p[0]/stride)+" "+Y(p[1]/stride)+"L"+X(q[0]/stride)+" "+Y(q[1]/stride)} className={alt?s.other:s.line}/>
      <circle data-traveller={alt?"B":"A"} cx={X(mark[0]/stride)} cy={Y(mark[1]/stride)} r={alt?5:9} className={alt?s.point:s.partner}/>
    </g>;
  }
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={check?d.report:d.title+" · "+d.info} lo={lo} hi={hi} probe={values[d.control]}
      move={v=>change(d.control,v)} caption={label+" = "+signed(values[d.control])}>
      <Grid/>
      {d.kind==="tracks"?<>
        {trail(d.A,d.u,d.P,false)}{trail(d.B,d.w,d.Q,true)}
      </>:d.kind==="bank"?<>
        <path d={"M100 "+Y(d.width/stride)+"H340"} className={s.other}/>
        <Arrow end={plot(d.tip)}/>
        {check&&<circle data-landing cx={X(d.landing[0]/stride)} cy={Y(d.landing[1]/stride)} r="6" className={s.point}/>}
      </>:d.boat&&d.ground?<>
        <Arrow end={plot(d.boat)} bold/>
        <Arrow start={plot(d.boat)} end={plot(d.ground)} colour={copper}/>
        <g data-ground strokeDasharray="6 4"><Arrow end={plot(d.ground)} colour="currentColor"/></g>
      </>:<Arrow end={plot(d.current)} colour={copper}/>}
    </RailPlot>
    <p>{d.info} Grid step = {stride} {d.kind==="tracks"||d.kind==="bank"?"km":"km/h"}.</p>
    <div>
      {d.kind==="add"?<button type="button" onClick={()=>change(4,1-values[4])}>{values[4]?"Drag east":"Drag north"}</button>:
        d.kind==="aim"?<button type="button" onClick={()=>change(2,1-values[2])}>{values[2]?"Point north":"Cancel drift"}</button>:
          d.kind==="bank"?<button type="button" onClick={()=>change(3,(values[3]+1)%13)}>Advance 15 min</button>:
            <button type="button" onClick={()=>change(0,values[0]%7+1)}>Next pair</button>}
    </div>
    <Modes view={d.view} choose={n=>change(last,n)}/>
    {d.view>0&&<p>{d.explain}</p>}
    {check&&<p data-drift>{d.report}</p>}
  </div>;
}
