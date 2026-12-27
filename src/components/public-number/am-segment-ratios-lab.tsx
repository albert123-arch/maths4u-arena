import type {ActivityProps} from "@/lib/public-activities";
import {amSegmentRatiosLabs,segmentTrial,type AmSegmentRatiosModel} from "@/lib/public-am-segment-ratios-tools";
import {pointText,signed,type XY} from "@/lib/public-am-vector-notation-tools";
import {Arrow,copper,Grid,Modes,paper,RailPlot,X,Y} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function AmSegmentRatiosLab({model,values,change}:ActivityProps<AmSegmentRatiosModel>){
  const d=segmentTrial(model,values),last=values.length-1;
  const [label,lo,hi]=amSegmentRatiosLabs[model].fields[d.control];
  const plot=([x,y]:XY):XY=>[x/d.stride,y/d.stride];
  const [A,B,P]=[d.A,d.B,d.P].map(plot);
  const ax=X(A[0]),ay=Y(A[1]),bx=X(B[0]),by=Y(B[1]);
  const turn=Math.atan2(by-ay,bx-ax)*180/Math.PI;
  const info=d.triangle?"A "+pointText(A)+", B "+pointText(B):d.extend?"AP multiplier = "+values[4]/4:
    d.mid?"P marks the midpoint":"AP : PB = "+values[4]+" : "+values[5];
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.view===2?d.report:d.title+" · "+info}
      lo={lo} hi={hi} probe={values[d.control]} move={v=>change(d.control,v)} caption={label+" = "+signed(values[d.control])}>
      <Grid/>
      {d.S&&d.T?<g>
        <Arrow end={A}/><Arrow end={B}/>
        <g strokeDasharray="6 4"><Arrow start={A} end={B} colour="currentColor"/></g>
        <g data-join><Arrow start={d.S} end={d.T} colour={copper} bold/></g>
      </g>:<g>
        {d.extend&&<path d={"M"+ax+" "+ay+"L"+X(P[0])+" "+Y(P[1])} className={s.guide}/>}
        <Arrow start={A} end={B}/>
        {d.reverse&&<circle cx={bx} cy={by} r="6" fill={paper} stroke="currentColor" strokeWidth="2"/>}
        {!d.extend&&Array.from({length:d.n-1},(_,i)=>
          <path key={i} data-division className={s.axis} d="M0 -6V6"
            transform={"translate("+(ax+(bx-ax)*(i+1)/d.n)+" "+(ay+(by-ay)*(i+1)/d.n)+") rotate("+turn+")"}/>)}
        <circle data-split cx={X(P[0])} cy={Y(P[1])} r="6" className={s.point}/>
      </g>}
    </RailPlot>
    <p>{info}{d.stride>1?" · grid step = "+d.stride:""}</p>
    <div>
      {d.extend?<button type="button" onClick={()=>change(4,values[4]===8?-4:values[4]+1)}>Next quarter</button>:
        <button type="button" onClick={()=>change(last-1,1-values[last-1])}>
          {d.mid?values[last-1]?"Drag x":"Drag y":d.triangle?values[last-1]?"Drag OS":"Drag OT":values[last-1]?"Drag AP":"Drag PB"}
        </button>}
    </div>
    <Modes view={d.view} choose={n=>change(last,n)}/>
    {d.view>0&&<p>{d.explain}</p>}
    {d.view===2&&<p data-division-result>{d.report}</p>}
  </div>;
}
