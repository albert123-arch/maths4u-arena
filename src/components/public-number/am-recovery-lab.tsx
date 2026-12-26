import type {ActivityProps} from "@/lib/public-activities";
import {recoveryData,recoveryWindow,type AmRecoveryModel} from "@/lib/public-am-recovery-tools";
import type {Point} from "@/lib/public-simple-plane-transformations-tools";
import {LessonFormula} from "../lesson-formula";
import {CurvePlane,ticks} from "./curve-plane";
import s from "./curve-plane.module.css";

function scale(values:number[]){
  const lo=Math.min(0,...values),hi=Math.max(0,...values),gap=Math.max(5,hi-lo)*0.1;
  return ticks(lo-gap,hi+gap,5);
}
function show(value:number){
  if(value!==0&&(Math.abs(value)<0.0001||Math.abs(value)>=100000)){
    const [n,k]=value.toExponential(3).split("e");
    return <>{Number(n)} × 10<sup>{Number(k)}</sup></>;
  }
  return String(Number(value.toPrecision(5)));
}
function pairs(points:Point[]){
  if(!points.length)return "None";
  return points.map(([x,y],i)=><div key={i}>({show(x)}, {show(y)})</div>);
}
export default function AmRecoveryLab({model,values,change}:ActivityProps<AmRecoveryModel>){
  const data=recoveryData(model,values);
  const {P,Q,t,k,stage,options,variables,domain,dx,dy,at,testY,testExact,m,c,equation,substitution,
    solution,pOriginal,qOriginal,trial,inputsOK,report,square,exp}=data;
  const xs=scale([P[0],Q[0],t]);
  const ys=scale([P[1],Q[1],testY??0,dx?at(0):0]);
  const segment=recoveryWindow(data,xs[0],xs.at(-1)!);
  const restricted=square||exp;
  return <div className={s.lab}>
    <p><LessonFormula tex={variables}/></p>
    <p>{domain}</p>
    {options.length>0&&<div>{options.map((name,i)=>
      <button key={name} type="button" aria-pressed={i===k} onClick={()=>change(5,i)}>{name}</button>)}</div>}
    <p>P ({P[0]}, {P[1]}) · Q ({Q[0]}, {Q[1]})</p>
    <CurvePlane xs={xs} ys={ys} label={report} horizontal="X" vertical="Y">{({x,y,lo,hi})=>{
      const [a,b]=[x(P[0]),y(P[1])],[u,v]=[x(Q[0]),y(Q[1])];
      const cross=(h:number,j:number)=><path className={s.span} d={"M"+(h-6)+" "+(j-6)+"l12 12m0 -12l-12 12"}/>;
      return <>
        {dx!==0&&restricted&&<line className={s.guide} x1={x(lo)} y1={y(at(lo))} x2={x(hi)} y2={y(at(hi))}/>}
        {segment&&<line className={s.line} data-valid-line="true" x1={x(segment[0].x)} y1={y(segment[0].y)}
          x2={x(segment[1].x)} y2={y(segment[1].y)}/>}
        {!dx&&!!dy&&<path className={s.other} d={"M"+a+" 26V296"}/>}
        {dx!==0&&stage===0&&<path className={s.other} d={"M"+a+" "+b+"H"+u+"V"+v}/>}
        {stage>0&&testY!==null&&<path className={s.other} d={"M"+x(0)+" "+y(testY)+"H"+x(t)+"V"+y(0)}/>}
        {segment?.map((end,i)=>end.open?<circle key={i} data-excluded="true" cx={x(end.x)} cy={y(end.y)} r="6"
          fill="var(--page)" stroke="currentColor" strokeWidth="2"/>:
          (exp&&end.x===0||square&&end.y===0&&dy!==0)&&<circle key={i} cx={x(end.x)} cy={y(end.y)} r="5" className={s.partner}/>)}
        {pOriginal.length?<circle className={s.partner} cx={a} cy={b} r="6"/>:cross(a,b)}
        {qOriginal.length?<rect className={s.partner} x={u-6} y={v-6} width="12" height="12"/>:cross(u,v)}
        {testY!==null&&<circle className={s.span} cx={x(t)} cy={y(testY)} r="10" data-pairs={trial.length}/>}
      </>;
    }}</CurvePlane>
    <p>Circle P · square Q{dx!==0&&" · ring at test X"}</p>
    {restricted&&dx!==0&&<p>Only the solid part can give original pairs.{!inputsOK&&" A cross marks an impossible reading."}</p>}
    <div>{["Slope triangle","Substitute axes","Recover y"].map((label,i)=>
      <button type="button" key={label} aria-pressed={i===stage} onClick={()=>change(values.length-1,i)}>{label}</button>)}</div>
    {!dx?<p>{report}</p>:<>
      {stage===0?<p>Run {dx} · rise {dy}</p>:<>
        <p>Gradient {m} · intercept {c}</p>
        <p><LessonFormula tex={equation!}/></p>
        <p><LessonFormula tex={substitution!}/></p>
        {stage===2&&<p><LessonFormula tex={solution!}/></p>}
      </>}
      <div>
        <button type="button" onClick={()=>change(4,P[0])}>Test P</button>
        <button type="button" onClick={()=>change(4,0)}>Test intercept</button>
        <button type="button" onClick={()=>change(4,Q[0])}>Test Q</button>
      </div>
      <p>Test X = {t} · Y = {testExact}</p>
      {stage===2&&<table>
        <caption>Original pairs · up to 5 significant figures</caption>
        <thead><tr><th scope="col">On line</th><th scope="col">Original (x, y)</th></tr></thead>
        <tbody>
          <tr><th scope="row">P</th><td>{pairs(pOriginal)}</td></tr>
          <tr><th scope="row">Q</th><td>{pairs(qOriginal)}</td></tr>
          <tr><th scope="row">Test</th><td>{pairs(trial)}</td></tr>
        </tbody>
      </table>}
    </>}
  </div>;
}
