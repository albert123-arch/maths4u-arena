import type {ActivityProps} from "@/lib/public-activities";
import {amUnitVectorsLabs,unitTrial,type AmUnitVectorsModel} from "@/lib/public-am-unit-vectors-tools";
import {signed} from "@/lib/public-am-vector-notation-tools";
import {Arrow,copper,Grid,Modes,RailPlot,X,Y} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function AmUnitVectorsLab({model,values,change}:ActivityProps<AmUnitVectorsModel>){
  const d=unitTrial(model,values),last=values.length-1,check=d.view===2;
  const [label,lo,hi]=amUnitVectorsLabs[model].fields[d.control];
  const candidate=model==="amUnitCandidate",radius=candidate?values[2]/d.stride:d.zoom?4:1;
  const tip=d.scaled,head:[number,number]=[d.head[0]/d.stride,d.head[1]/d.stride];
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={check?d.report:d.title} lo={lo} hi={hi} probe={values[d.control]}
      move={v=>change(d.control,v)} caption={label+" = "+signed(values[d.control])}>
      {d.zoom?<g>
        <path className={s.axis} d="M96 178H344M220 54V302"/>
        <text x="220" y="47">1</text><text x="220" y="322">−1</text>
        <text x="76" y="184">−1</text><text x="363" y="184">1</text>
      </g>:<Grid/>}
      {(candidate||model==="amShrinkToOne")&&<circle data-unit-circle cx="220" cy="178" r={24*radius} className={s.guide}/>}
      {!d.zoom&&<>
        {d.view>0&&<path className={s.guide} d={"M"+X(d.tail[0])+" "+Y(d.tail[1])+"H"+X(head[0])+"V"+Y(head[1])}/>}
        <Arrow start={d.tail} end={head} bold={d.normalise}/>
      </>}
      {tip&&d.normalise&&<g data-normal>
        {(d.zoom||d.view>0)&&<path className={s.other} d={"M220 178H"+X(radius*tip[0])+"V"+Y(radius*tip[1])}/>}
        <Arrow end={[radius*tip[0],radius*tip[1]]} colour={copper}/>
      </g>}
      {d.zoom&&!tip&&<circle cx="220" cy="178" r="5" className={s.dot}/>}
    </RailPlot>
    <div>
      {model!=="amScaleDirection"?<button type="button" onClick={()=>change(last-1,1-values[last-1])}>{values[last-1]?"Drag x":"Drag y"}</button>:
        <button type="button" onClick={()=>change(3,1-values[3])}>Reverse target</button>}
      {model==="amShrinkToOne"&&<button type="button" onClick={()=>change(2,1-values[2])}>{d.zoom?"Show both":"Magnify circle"}</button>}
      {candidate&&<button type="button" onClick={()=>change(2,values[2]%13+1)}>Next denominator</button>}
    </div>
    <Modes view={d.view} choose={n=>change(last,n)}/>
    {(d.view>0||candidate)&&<p>{d.explain}</p>}
    {check&&<p data-unit>{d.report}</p>}
  </div>;
}
