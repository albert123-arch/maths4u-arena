import type {ActivityProps} from "@/lib/public-activities";
import {amVectorLinesLabs,clipRoute,lineTrial,type AmVectorLinesModel} from "@/lib/public-am-vector-lines-tools";
import {signed,type XY} from "@/lib/public-am-vector-notation-tools";
import {Arrow,copper,Grid,Modes,RailPlot,X,Y} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function AmVectorLinesLab({model,values,change}:ActivityProps<AmVectorLinesModel>){
  const d=lineTrial(model,values),last=values.length-1,check=d.view===2;
  const [label,lo,hi]=amVectorLinesLabs[model].fields[d.control];
  const stride=d.kind==="pair"?Math.ceil(Math.max(5,...[...d.P,...d.Q].map(Math.abs))/5):
    d.kind==="trace"?Math.ceil(Math.max(5,...d.P.map(Math.abs))/5):1;
  const plot=([x,y]:XY):XY=>[x/stride,y/stride];
  const dot=(a:XY,alt=false)=><circle cx={X(a[0]/stride)} cy={Y(a[1]/stride)} r={alt?5:8} className={alt?s.point:s.partner}/>;
  function path(a:XY,u:XY,mode=0,alt=false){
    const [p,q]=clipRoute(a,u,5*stride,mode).map(plot);
    return <g data-path={mode}>
      <path className={alt?s.other:s.line} d={"M"+X(p[0])+" "+Y(p[1])+"L"+X(q[0])+" "+Y(q[1])}/>
      <Arrow start={plot(a)} end={plot([a[0]+u[0],a[1]+u[1]])} colour={alt?copper:undefined}/>
    </g>;
  }
  const info=d.kind==="pair"?d.formula:d.kind==="collinear"?"A (−2, −1) is fixed.":d.kind==="trace"?"The dot shows the current position.":"Compare the solid and dashed vectors.";
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={check?d.report:d.title+" · "+info} lo={lo} hi={hi}
      probe={values[d.control]} move={v=>change(d.control,v)} caption={label+" = "+signed(values[d.control])}>
      <Grid/>
      {d.kind==="trace"?<>{path(d.A,d.u)}{dot(d.P,true)}</>:d.kind==="pair"?<>
        {path(d.A,d.u,d.mode)}{path(d.B,d.w,d.mode,true)}
        {d.two&&<>{dot(d.P)}{dot(d.Q,true)}</>}
        {check&&d.meet.kind==="One crossing"&&<circle data-cross cx={X(d.meet.point[0]/stride)}
          cy={Y(d.meet.point[1]/stride)} r="11" fill="none" stroke="currentColor" strokeWidth="2"/>}
      </>:<>
        {d.kind==="collinear"?path(d.A,d.u):<Arrow end={d.B} bold/>}
        <g strokeDasharray="5 4"><Arrow start={d.A} end={d.C} colour={copper}/></g>
        {d.kind==="collinear"&&dot(d.C,true)}
      </>}
    </RailPlot>
    <p>{info}{stride>1?" Grid step = "+stride+".":""}</p>
    <div>
      {d.kind==="trace"?<button type="button" onClick={()=>change(4,values[4]===3?-3:values[4]+1)}>Next step</button>:
        d.kind==="pair"?<>
          <button type="button" onClick={()=>change(0,values[0]%8+1)}>Next pair</button>
          {d.two?<button type="button" onClick={()=>change(3,1-values[3])}>{values[3]?"Drag s":"Drag t"}</button>:
            <button type="button" onClick={()=>change(1,(values[1]+1)%3)}>{["Show rays","Show segments","Show lines"][values[1]]}</button>}
        </>:<button type="button" onClick={()=>change(4,1-values[4])}>{values[4]?"Drag x":"Drag y"}</button>}
    </div>
    <Modes view={d.view} choose={n=>change(last,n)}/>
    {d.view>0&&<p>{d.explain}</p>}
    {check&&<p data-lines>{d.report}</p>}
  </div>;
}
