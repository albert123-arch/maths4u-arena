import type {ActivityProps} from "@/lib/public-activities";
import {amVectorNotationLabs,pointText,signed,traceTrip,unitText,type AmVectorNotationModel} from "@/lib/public-am-vector-notation-tools";
import {Arrow,copper,Grid,Modes,RailPlot,X,Y} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function AmVectorNotationLab({model,values,change}:ActivityProps<AmVectorNotationModel>){
  const d=traceTrip(model,values),last=values.length-1,check=d.view===2;
  const {A,B,control,other,delta}=d;
  const [label,lo,hi]=amVectorNotationLabs[model].fields[control];
  const title=pointText(A)+" → "+pointText(B)+(check?"   ·   "+unitText(delta):"");
  return <div className={s.lab}>
    <RailPlot title={title} desc={check?d.report:title+(other?" and comparison from the origin to "+pointText(other):"")}
      lo={lo} hi={hi} probe={values[control]} move={v=>change(control,v)} caption={label+" = "+signed(values[control])}>
      <Grid/>
      {d.view>0&&<path className={s.guide} d={"M"+X(A[0])+" "+Y(A[1])+"H"+X(B[0])+"V"+Y(B[1])}/>}
      <Arrow start={A} end={B} bold/>
      {other&&<g strokeDasharray="7 5"><Arrow end={other} colour={copper}/></g>}
      {check&&<g data-column>
        <path className={s.axis} d="M383 62Q369 88 383 114M414 62Q428 88 414 114"/>
        <text x="399" y="83">{signed(delta[0])}</text>
        <text x="399" y="106">{signed(delta[1])}</text>
      </g>}
    </RailPlot>
    <div>
      {model==="amRouteParameter"?<button type="button" onClick={()=>change(0,values[0]===5?-3:values[0]+1)}>Next t</button>:
        <button type="button" onClick={()=>change(last-1,1-values[last-1])}>{values[last-1]?"Drag x":"Drag y"}</button>}
      {model==="amReverseTrip"&&<button type="button" onClick={()=>change(4,1-values[4])}>Reverse arrow</button>}
    </div>
    <Modes view={d.view} choose={n=>change(last,n)}/>
    {d.view>0&&<p>{d.explain}</p>}
    {check&&<p data-trip>{d.report}</p>}
  </div>;
}
