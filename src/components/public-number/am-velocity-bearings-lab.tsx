import type {ActivityProps} from "@/lib/public-activities";
import {amVelocityBearingsLabs,courseTrial,type AmVelocityBearingsModel} from "@/lib/public-am-velocity-bearings-tools";
import {signed,type XY} from "@/lib/public-am-vector-notation-tools";
import {Arrow,copper,Grid,Modes,RailPlot,X,Y} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function AmVelocityBearingsLab({model,values,change}:ActivityProps<AmVelocityBearingsModel>){
  const d=courseTrial(model,values),last=values.length-1,check=d.view===2;
  const [label,lo,hi]=amVelocityBearingsLabs[model].fields[d.control];
  const stride=Math.max(1,Math.ceil(Math.max(...d.u.map(Math.abs))*2/5));
  const scale=d.clock?1/stride:d.axes?4.4:d.read?4.4/17:4.4/20;
  const head:XY=[d.delta[0]*scale,d.delta[1]*scale];
  const turn=d.turn?d.angle:d.bearing;
  const pt=(t:number,r:number)=>[220+r*Math.sin(t*Math.PI/180),178-r*Math.cos(t*Math.PI/180)];
  const tip=pt(d.bearing??0,46);
  const value=values[d.control];
  const caption=d.clock?"Minutes = "+value*15:d.read?label+" = "+signed(value):"Angle = "+d.angle+"°";
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={check?d.report:d.title+" · "+caption} lo={lo} hi={hi} probe={value}
      move={v=>change(d.control,v)} caption={caption}>
      {d.clock?<g>
        <Grid/>
        <path className={s.guide} d={"M220 178L"+X(d.u[0]*2*scale)+" "+Y(d.u[1]*2*scale)}/>
        {Array.from({length:8},(_,i)=><circle data-time key={i} cx={X((i+1)*d.u[0]*scale/4)} cy={Y((i+1)*d.u[1]*scale/4)} r="3" fill="currentColor"/>)}
      </g>:<g>
        <circle cx="220" cy="178" r="112" className={s.grid}/>
        {Array.from({length:24},(_,i)=>
          <path key={i} d={"M"+pt(15*i,112).join(" ")+"L"+pt(15*i,i%3?106:102).join(" ")} className={s.axis}/>)}
        <path className={s.grid} d="M99 178H341M220 57V299"/>
        <text x="220" y="48">N</text><text x="220" y="319">S</text>
        <text x="80" y="184">W</text><text x="360" y="184">E</text>
        {turn!==null&&turn>0&&<path data-turn d={(d.turn?"M266 178":"M220 132")+"A46 46 0 "+(turn>180?1:0)+" "+(d.turn?0:1)+" "+tip.join(" ")}
          fill="none" stroke={copper} strokeWidth="3"/>}
      </g>}
      {!d.axes&&<path className={s.guide} d={"M220 178H"+X(head[0])+"V"+Y(head[1])}/>}
      <Arrow end={head} bold/>
    </RailPlot>
    {d.clock&&<p>One grid step = {stride} km. East is right, north is up.</p>}
    <div>
      {d.read?<button type="button" onClick={()=>change(2,1-values[2])}>{values[2]?"Drag east":"Drag north"}</button>:
        d.clock?<button type="button" onClick={()=>change(2,(value+1)%9)}>Advance 15 min</button>:
        <button type="button" onClick={()=>change(d.control,(value+12)%24)}>Reverse journey</button>}
    </div>
    <Modes view={d.view} choose={n=>change(last,n)}/>
    {d.view>0&&<p>{d.explain}</p>}
    {check&&<p data-course>{d.report}</p>}
  </div>;
}
