import type {ActivityProps} from "@/lib/public-activities";
import {factorPair,missingCoefficient,testKnownInput,type AmKnownFactorsModel} from "@/lib/public-am-known-factors-tools";
import {polyText} from "@/lib/public-am-polynomial-roots-tools";
import {LessonFormula} from "../lesson-formula";
import {CurvePlane,ticks} from "./curve-plane";
import s from "./curve-plane.module.css";

type Props=ActivityProps<AmKnownFactorsModel>;
function scale(...values:number[]){
  const lo=Math.min(0,...values),hi=Math.max(0,...values),pad=Math.max(1,(hi-lo)*0.16);
  return ticks(lo-pad,hi+pad,5);
}
function Views({names,values,change}:{names:string[];values:number[];change:Props["change"]}){
  return <div>{names.map((name,i)=>
    <button type="button" key={name} aria-pressed={values.at(-1)===i} onClick={()=>change(values.length-1,i)}>{name}</button>)}</div>;
}
function Bracket({values,change}:Props){
  const {factor,root,coeff,m,n,numerator,denominator,terms,exact}=testKnownInput(values);
  const view=values.at(-1)!,r=-n/m;
  return <>
    <p><LessonFormula tex={"P(x)="+polyText(coeff)}/></p>
    <p>Find the zero of <LessonFormula tex={"y="+factor}/></p>
    <CurvePlane xs={scale(r)} ys={scale(n,m,-m)} label={"Linear bracket "+factor+". Its intercept supplies the test input."}>
      {({x,y,lo,hi})=><>
        <line className={s.line} data-bracket="true" x1={x(lo)} x2={x(hi)} y1={y(m*lo+n)} y2={y(m*hi+n)}/>
        {view>0&&<circle className={s.point} data-bracket-root={root} cx={x(r)} cy={y(0)} r="6"/>}
      </>}
    </CurvePlane>
    <Views names={["Graph","Mark root","Test factor"]} values={values} change={change}/>
    <button type="button" onClick={()=>change(5,-n)}>Reverse offset</button>
    {view>0&&<p>Test <LessonFormula tex={"r="+root}/> in P.</p>}
    {view===2&&<>
      <table>
        <caption>Term values multiplied by {denominator}</caption>
        <thead><tr>{["Cubic","Square","Linear","Constant"].map(name=><th scope="col" key={name}>{name}</th>)}</tr></thead>
        <tbody><tr>{terms.map((v,i)=><td key={i}>{v}</td>)}</tr></tbody>
      </table>
      <p data-probe={exact}><LessonFormula tex={"P("+root+")="+exact}/>{numerator===0?" · factor confirmed":" · factor rejected"}</p>
    </>}
  </>;
}

function Conditions({values,change}:Props){
  const {input,r,s:second,qFor,p,q,factors,equations,trial,same,report}=factorPair(values);
  const view=values.at(-1)!,xs=scale(trial,p??0),h1=qFor(r,trial),h2=qFor(second,trial);
  const ys=scale(h1,h2,qFor(r,0),qFor(second,0),q??0);
  return <>
    <p><LessonFormula tex={"P(x)="+input}/></p>
    <p>Test <LessonFormula tex={factors[0]}/> and <LessonFormula tex={factors[1]}/></p>
    <p>Solid line for <LessonFormula tex={"P("+r+")=0"}/> · dashed for <LessonFormula tex={"P("+second+")=0"}/></p>
    <CurvePlane horizontal="p" vertical="q" xs={xs} ys={ys} label={same?"Two identical conditions on p and q.":"Two lines of possible coefficient pairs."}>
      {({x,y,lo,hi})=><>
        {[r,second].map((t,i)=><line key={i} className={i?s.other:s.line} data-condition={t}
          x1={x(lo)} x2={x(hi)} y1={y(qFor(t,lo))} y2={y(qFor(t,hi))}/>)}
        <line className={s.guide} x1={x(trial)} x2={x(trial)} y1={y(h1)} y2={y(h2)}/>
        {[h1,h2].map((v,i)=><circle key={i} data-trial-q={v} className={i?s.point:s.partner} cx={x(trial)} cy={y(v)} r="5"/>)}
        {view===2&&p!==null&&q!==null&&<circle className={s.dot} data-pair={p+","+q} cx={x(p)} cy={y(q)} r="7"/>}
      </>}
    </CurvePlane>
    <Views names={["Graph","Equations","Solve pair"]} values={values} change={change}/>
    <button type="button" onClick={()=>change(3,r)}>Repeat first test</button>
    <p>At p = {trial}, the two conditions give q = {h1} and q = {h2}.</p>
    {view>0&&equations.map((eq,i)=><p key={i}><LessonFormula tex={eq}/></p>)}
    {view===2&&<p data-pair-result="true">{report}{same&&" Testing the same input twice does not prove a repeated root."}</p>}
  </>;
}

function Missing({model,values,change}:Props){
  const d=missingCoefficient(model,values);
  const {root,input,factor,m,power,k,at,denominator,weight,equation,solution,answer,trialHeight}=d;
  const view=values.at(-1)!,xs=scale(k,solution??0),ys=scale(at(0),at(k),at(1));
  const fraction=model==="amFactorFraction",shift=model==="amFactorShift";
  return <>
    <p><LessonFormula tex={"P(x)="+input}/></p>
    <p>Required factor <LessonFormula tex={factor}/> · <LessonFormula tex={"r="+root}/></p>
    <p>Vary k. The vertical axis shows <LessonFormula tex={"H=P("+root+")"}/>.</p>
    <CurvePlane horizontal="k" vertical="H" xs={xs} ys={ys} label={"Test height P("+root+") against k. The factor requires height zero."}>
      {({x,y,lo,hi})=><>
        <line className={s.line} data-weight={weight} x1={x(lo)} x2={x(hi)} y1={y(at(lo))} y2={y(at(hi))}/>
        <line className={s.guide} x1={x(k)} x2={x(k)} y1={y(0)} y2={y(at(k))}/>
        <circle className={s.point} data-height={trialHeight} cx={x(k)} cy={y(at(k))} r="6"/>
        {view===2&&solution!==null&&<circle className={s.dot} data-answer={answer} cx={x(solution)} cy={y(0)} r="6"/>}
      </>}
    </CurvePlane>
    <Views names={["Graph","Equation","Find k"]} values={values} change={change}/>
    <p>At k = {k}, H = {trialHeight}.</p>
    {view===2&&solution!==null&&Math.abs(solution)<=16&&Number.isInteger(4*solution)&&
      <button type="button" onClick={()=>change(values.length-2,solution)}>Try the solution</button>}
    {!shift&&<div>{["k","kx","kx²","kx³"].map((name,i)=>
      <button type="button" key={name} aria-pressed={power===i} onClick={()=>change(3,i)}>{name}</button>)}</div>}
    {fraction?<button type="button" onClick={()=>change(5,-values[5])}>Reverse offset</button>:<div>
      <button type="button" onClick={()=>change(shift?3:4,0)}>Use root zero</button>
      <button type="button" onClick={()=>change(shift?3:4,-values[shift?3:4])}>Opposite root</button>
    </div>}
    {view>0&&<>
      {fraction&&<p>Multiply the zero condition by <LessonFormula tex={m+"^3="+denominator}/>.</p>}
      <p data-equation={equation}><LessonFormula tex={equation}/></p>
    </>}
    {view===2&&<p data-result={answer}>{solution===null?answer:<LessonFormula tex={"k="+answer}/>}
      {solution===null&&" · the height is independent of k."}</p>}
  </>;
}

export default function AmKnownFactorsLab(props:Props){
  return <div className={s.lab+" "+s.wideAxis}>
    {props.model==="amFactorInput"?<Bracket {...props}/>:props.model==="amPairKnown"?<Conditions {...props}/>:<Missing {...props}/>}
  </div>;
}
