import type {ActivityProps} from "@/lib/public-activities";
import {amVectorOperationsLabs,vectorWork,type AmVectorOperationsModel} from "@/lib/public-am-vector-operations-tools";
import {signed,type XY} from "@/lib/public-am-vector-notation-tools";
import {Arrow,copper,Grid,Modes,RailPlot} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function AmVectorOperationsLab({model,values,change}:ActivityProps<AmVectorOperationsModel>){
  const d=vectorWork(model,values),last=values.length-1;
  const [label,lo,hi]=amVectorOperationsLabs[model].fields[d.control];
  const plot=([x,y]:XY):XY=>[x/d.stride,y/d.stride];
  const join=d.diff&&!!values[4],target=model==="amResultantTarget";
  const start=plot(d.start),mid=plot(d.mid),tip=plot(d.tip);
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.view===2?d.report:d.title+" · one grid step represents "+d.stride}
      lo={lo} hi={hi} probe={values[d.control]} move={v=>change(d.control,v)} caption={label+" = "+signed(values[d.control])}>
      <Grid/>
      <Arrow end={mid} bold={d.scale} colour={d.swapped?copper:undefined}/>
      {!d.scale&&<Arrow start={join?[0,0]:mid} end={join?start:tip} colour={d.swapped?undefined:copper}/>}
      <g strokeDasharray={d.scale?undefined:"6 4"} data-combined={d.total.join(",")}>
        <Arrow start={start} end={tip} colour={d.scale?copper:"currentColor"}/>
      </g>
    </RailPlot>
    <p>One grid step = {d.stride}{d.scale?" · thin arrow shows ka":" · dashed arrow shows the result"}</p>
    <div>
      {(d.diff||model==="amHeadToTail")&&<>
        <button type="button" onClick={()=>change(4,1-values[4])}>{d.diff?join?"Add the reverse":"Join heads":"Swap order"}</button>
        <button type="button" onClick={()=>change(5,1-values[5])}>{values[5]?"Drag x":"Drag y"}</button>
      </>}
      {target&&<button type="button" onClick={()=>change(6,1-values[6])}>{values[6]?"Drag a multiplier":"Drag b multiplier"}</button>}
      {model==="amMeasureTrip"&&<button type="button" onClick={()=>change(2,1-values[2])}>{values[2]?"Use one line":"Turn a corner"}</button>}
      {d.scale&&<button type="button" onClick={()=>change(2,-values[2])}>Negate multiplier</button>}
    </div>
    <Modes view={d.view} choose={n=>change(last,n)}/>
    {d.view>0&&<p>{d.explain}</p>}
    {d.view===2&&<p data-resultant>{d.report}</p>}
  </div>;
}
