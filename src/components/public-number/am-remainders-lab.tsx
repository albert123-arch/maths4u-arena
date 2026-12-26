import type {ActivityProps} from "@/lib/public-activities";
import {polyText,polyValue} from "@/lib/public-am-polynomial-roots-tools";
import {remainderAt,remainderIdentity,remainderPair,remainderTarget,type AmRemaindersModel} from "@/lib/public-am-remainders-tools";
import {LessonFormula} from "../lesson-formula";
import {CurvePlane,ticks} from "./curve-plane";
import s from "./curve-plane.module.css";

type Props=ActivityProps<AmRemaindersModel>;
function scale(...values:number[]){
  const lo=Math.min(0,...values),hi=Math.max(0,...values),pad=Math.max(1,(hi-lo)*0.15);
  return ticks(lo-pad,hi+pad,5);
}
function Views({names,values,change}:{names:string[];values:number[];change:Props["change"]}){
  return <div>{names.map((name,i)=>
    <button type="button" key={name} aria-pressed={values.at(-1)===i} onClick={()=>change(values.length-1,i)}>{name}</button>)}</div>;
}

// A cubic and its tangent at each end determine the exact Bézier segment.
function Polynomial({coeff,at,root,compare,mark}:{coeff:number[];at:number;root:number;compare?:number[];mark:boolean}){
  const xs=scale(at,root),f=(t:number)=>polyValue(coeff,t);
  const heights=[f(at),f(root),f(0),f(root-0.5),f(root+0.5)];
  if(compare)heights.push(polyValue(compare,at),polyValue(compare,0));
  return <CurvePlane xs={xs} ys={scale(...heights)} label={compare?"Polynomial and the divisor times the quotient.":"Polynomial with divisor root at x = "+root+"."}>
    {({x,y,lo,hi})=>{
      function path(row:number[]){
        const [a,b,c]=row,slope=(u:number)=>(3*a*u+2*b)*u+c;
        const h=(hi-lo)/3,l=polyValue(row,lo),r=polyValue(row,hi);
        return "M"+x(lo)+" "+y(l)+"C"+x(lo+h)+" "+y(l+h*slope(lo))+" "+x(hi-h)+" "+y(r-h*slope(hi))+" "+x(hi)+" "+y(r);
      }
      return <>
        {compare&&<path className={s.other} data-base="true" d={path(compare)}/>}
        <path className={s.line} data-polynomial="true" d={path(coeff)}/>
        <path className={s.guide} d={"M"+x(at)+" "+y(compare?polyValue(compare,at):0)+"V"+y(f(at))}/>
        {compare&&<circle className={s.point} data-product={polyValue(compare,at)} cx={x(at)} cy={y(polyValue(compare,at))} r="6"/>}
        {mark&&<circle className={s.partner} data-height={f(at)} cx={x(at)} cy={y(f(at))} r="5"/>}
      </>;
    }}
  </CurvePlane>;
}

function Identity({values,change}:Props){
  const {r,R,x,view,product,coeff,input,factor,trialFactor,base,height}=remainderIdentity(values);
  return <>
    <p><LessonFormula tex={"P(x)="+input}/></p>
    <p>Solid P · dashed product before adding R</p>
    <Polynomial coeff={coeff} at={x} root={r} compare={product} mark/>
    <Views names={["Trial input","At divisor root","Expand"]} values={values} change={change}/>
    <p>At x = {x}, the product is {base} and P is {height}. The signed change is {R}.</p>
    {view===0?<p>Trial divisor <LessonFormula tex={trialFactor}/> · remainder {height}</p>:
      <p>Divisor <LessonFormula tex={factor}/> vanishes. Remainder {R}.</p>}
    {view===2&&<p data-expanded={coeff.join(",")}><LessonFormula tex={"P(x)="+polyText(coeff)}/></p>}
    <button type="button" onClick={()=>change(4,0)}>Set R to zero</button>
  </>;
}

function ReadValue({model,values,change}:Props){
  const {factor,coeff,x,root,view,exact,terms,numerator,denominator,fractional}=remainderAt(model,values);
  return <>
    <p><LessonFormula tex={"P(x)="+polyText(coeff)}/></p>
    <p>Divisor <LessonFormula tex={factor}/></p>
    <Polynomial coeff={coeff} at={x} root={x} mark={view>0}/>
    <Views names={["Graph","Mark input","Read remainder"]} values={values} change={change}/>
    <div>
      <button type="button" onClick={()=>change(fractional?5:4,-values[fractional?5:4])}>{fractional?"Reverse offset":"Opposite input"}</button>
      <button type="button" onClick={()=>change(fractional?5:4,0)}>Test zero</button>
    </div>
    {view>0&&<p>Use x = {root}.</p>}
    {view===2&&<>
      <table>
        <caption>{fractional?"Term values multiplied by "+denominator:"Term values"}</caption>
        <thead><tr>{["Cubic","Square","Linear","Constant"].map(t=><th key={t} scope="col">{t}</th>)}</tr></thead>
        <tbody><tr>{terms.map((v,i)=><td key={i}>{v}</td>)}</tr></tbody>
      </table>
      {fractional&&<p>Sum {numerator} · divide by {denominator} to undo the scaling.</p>}
      <p data-remainder={exact}><LessonFormula tex={"P("+root+")="+exact}/>{numerator===0?" · exact division":" · signed remainder"}</p>
    </>}
  </>;
}

function Target({values,change}:Props){
  const {input,root,factor,k,R,at,trialHeight,view,equation,answer,solution,denominator}=remainderTarget(values);
  return <>
    <p><LessonFormula tex={"P(x)="+input}/></p>
    <p>Divisor <LessonFormula tex={factor}/> · target R = {R}</p>
    <p>Vary k · <LessonFormula tex={"H=P("+root+")"}/></p>
    <CurvePlane horizontal="k" vertical="H" xs={scale(k,solution??0)} ys={scale(at(k),at(0),at(1),R)}
      label={"Height at the divisor root against k. Match the dashed line H = "+R+"."}>
      {({x,y,lo,hi})=><>
        <line className={s.line} x1={x(lo)} x2={x(hi)} y1={y(at(lo))} y2={y(at(hi))}/>
        <line className={s.other} data-target={R} x1={x(lo)} x2={x(hi)} y1={y(R)} y2={y(R)}/>
        <circle className={s.point} data-trial={trialHeight} cx={x(k)} cy={y(at(k))} r="5"/>
        {view===2&&solution!==null&&<circle className={s.dot} data-match={answer} cx={x(solution)} cy={y(R)} r="6"/>}
      </>}
    </CurvePlane>
    <Views names={["Graph","Equation","Solve for k"]} values={values} change={change}/>
    <p>At k = {k}, H = {trialHeight}.</p>
    <button type="button" onClick={()=>change(6,0)}>Set R to zero</button>
    {view>0&&<>
      <p><LessonFormula tex={"P("+root+")="+R}/>{denominator>1&&" · multiply both sides by "+denominator}</p>
      <p data-equation={equation}><LessonFormula tex={equation}/></p>
    </>}
    {view===2&&<p data-result={answer}>{solution===null?answer:<LessonFormula tex={"k="+answer}/>}</p>}
  </>;
}

function Pair({values,change}:Props){
  const {r,u,s:second,v,t,view,known,left,right,line,p,q,input,report,prediction}=remainderPair(values);
  const h=line(t),fit=view>0&&p!==null;
  const xs=scale(r,second,view===2?t:0),ys=scale(left,right,view===2?h??0:0);
  return <>
    <p><LessonFormula tex={"P(x)="+input}/></p>
    <p>P({r}) = {u} · P({second}) = {v}</p>
    <p>Subtract the known terms. Plot <LessonFormula tex="y=px+q"/>.</p>
    <CurvePlane xs={xs} ys={ys} label={"Adjusted readings ("+r+", "+left+") and ("+second+", "+right+")."}>
      {({x,y,lo,hi})=><>
        {fit&&<line className={s.line} data-fit="true" x1={x(lo)} x2={x(hi)} y1={y(line(lo)!)} y2={y(line(hi)!)}/>}
        <circle className={s.partner} data-adjusted={left} cx={x(r)} cy={y(left)} r="6"/>
        <circle className={s.point} data-adjusted={right} cx={x(second)} cy={y(right)} r="5"/>
        {view===2&&h!==null&&<circle className={s.dot} data-forecast={prediction} cx={x(t)} cy={y(h)} r="5"/>}
      </>}
    </CurvePlane>
    <Views names={["Subtract","Fit line","Predict"]} values={values} change={change}/>
    <p>Adjusted points ({r}, {left}) and ({second}, {right})</p>
    <button type="button" onClick={()=>change(4,r)}>Repeat first input</button>
    <button type="button" onClick={()=>change(5,u)}>Match remainders</button>
    {view>0&&<p data-fit-result="true">{fit?"p = "+p+", q = "+q:report}</p>}
    {view===2&&fit&&<p>At x = {t}, restore the known terms worth {known(t)}. <strong>P({t}) = {prediction}</strong></p>}
  </>;
}

export default function AmRemaindersLab(props:Props){
  const {model}=props;
  return <div className={s.lab+" "+s.wideAxis}>
    {model==="amRemainderIdentity"?<Identity {...props}/>:model==="amRemainderTarget"?<Target {...props}/>:
      model==="amRemainderPair"?<Pair {...props}/>:<ReadValue {...props}/>}
  </div>;
}
