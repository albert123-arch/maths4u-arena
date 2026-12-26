import type {ActivityProps} from "@/lib/public-activities";
import {dataFit,reading,type AmDataModelsModel} from "@/lib/public-am-data-models-tools";
import {LessonFormula} from "../lesson-formula";
import {CurvePlane,ticks} from "./curve-plane";
import s from "./curve-plane.module.css";

function scale(values:number[]){
  const lo=Math.min(0,...values),hi=Math.max(0,...values),gap=Math.max(2,hi-lo)*0.09;
  return ticks(lo-gap,hi+gap,5);
}
export default function AmDataModelsLab({model,values,change}:ActivityProps<AmDataModelsModel>){
  const {set,a,b,view,offset,tx,ty,reverse,base,logs,variables,domain,rows,m,c,differences,trial,location,message,report}=dataFit(model,values);
  const raw=view===0,fit=view===2&&m!==null;
  const xs=rows.map(p=>raw?p.x:p.X),ys=rows.map(p=>raw?p.y:p.Y);
  const predicted=fit?rows.map(p=>m*p.X+c!):[];
  const near=(v:number,range:number[])=>Math.abs(v)<=3*Math.max(1,...range.map(Math.abs));
  const target=fit&&trial&&near(trial.X,xs)&&near(trial.Y,ys)?trial:null;
  const xt=scale(target?[...xs,target.X]:xs);
  const vertical=[...ys,...predicted,...(target?[target.Y]:[])];
  const unit=vertical.some(v=>Math.abs(v)>500)?1000:1;
  const yt=scale(vertical.map(v=>v/unit));
  const gap=differences[2];
  return <div className={s.lab}>
    <p>Data set {set} · {domain}</p>
    <div>{["Readings","Transform","Fit line"].map((label,i)=>
      <button type="button" key={label} aria-pressed={view===i} onClick={()=>change(3,i)}>{label}</button>)}</div>
    {logs&&!raw&&<div>{["Base 2","Base 10","Base e"].map((label,i)=>
      <button type="button" key={label} aria-pressed={base===i} onClick={()=>change(8,i)}>{label}</button>)}</div>}
    {!raw&&<p><LessonFormula tex={variables}/></p>}
    {unit!==1&&<p>Vertical scale in thousands · <LessonFormula tex={raw?"V=y/1000":"V=Y/1000"}/></p>}
    <CurvePlane xs={xt} ys={yt} horizontal={raw?"x":"X"} vertical={unit!==1?"V":raw?"y":"Y"}
      label={fit?report:"Four readings on "+(raw?"original":"transformed")+" axes. Selected rows "+a+" and "+b+"."}>{({x,y:pixel,lo,hi})=>{
      const y=(v:number)=>pixel(v/unit);
      return <>
        {fit&&<line className={s.line} data-fit={set} x1={x(lo)} y1={y(m*lo+c!)} x2={x(hi)} y2={y(m*hi+c!)}/>}
        {xs.map((v,i)=>{
          const selected=i+1===a||i+1===b;
          return <g key={i}>
            {fit&&differences[i]!==0&&<line className={s.other} data-gap={i+1} x1={x(v)} y1={y(ys[i])} x2={x(v)} y2={y(predicted[i])}/>}
            <circle className={selected?s.point:s.dot} cx={x(v)} cy={y(ys[i])} r={selected?7:5}/>
          </g>;
        })}
        {target&&<>
          <path className={s.guide} d={"M"+x(0)+" "+y(target.Y)+"H"+x(target.X)+"V"+y(0)}/>
          <circle className={s.span} cx={x(target.X)} cy={y(target.Y)} r="10" data-trial={location}/>
        </>}
      </>;
    }}</CurvePlane>
    {view===2&&<>
      {fit&&<p>Gradient {reading(m)} · intercept {reading(c!)}</p>}
      <div>
        <button type="button" aria-pressed={!reverse} onClick={()=>change(7,0)}>Estimate y</button>
        <button type="button" aria-pressed={!!reverse} onClick={()=>change(7,1)}>Estimate x</button>
      </div>
      <p>{reverse?"Target y = "+ty:"Test x = "+tx} · {message}</p>
      {trial&&!target&&<p>The forecast lies outside the plotted window.</p>}
      {fit&&<p>Row 3 · observed Y minus fitted Y = {reading(gap!)}</p>}
    </>}
    <table>
      <caption>Fit rows {a} and {b} · tap a row number to change the second row</caption>
      <thead><tr><th scope="col">Row</th><th scope="col">x</th><th scope="col">y</th>
        {!raw&&<><th scope="col">X</th><th scope="col">Y</th></>}</tr></thead>
      <tbody>{rows.map(({x,y,X,Y},i)=><tr key={i}>
        <th scope="row"><button type="button" aria-pressed={i+1===b} onClick={()=>change(2,i+1)}>{i+1}</button></th>
        <td>{reading(x)}</td><td>{reading(y)}</td>
        {!raw&&<><td>{reading(X)}</td><td>{reading(Y)}</td></>}
      </tr>)}</tbody>
    </table>
    <p>Up to 6 significant figures · row 3 change {offset}%</p>
    <div>
      <button type="button" onClick={()=>change(4,25)}>Raise row 3 by 25%</button>
      <button type="button" onClick={()=>change(4,0)}>Restore row 3</button>
    </div>
  </div>;
}
