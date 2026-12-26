import type {ActivityProps} from "@/lib/public-activities";
import {quotientText} from "@/lib/public-am-long-division-tools";
import {coefficientSystem,factorOrder,matchProduct,syntheticRow,type AmSyntheticModel} from "@/lib/public-am-synthetic-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Props=ActivityProps<AmSyntheticModel>;
function Views({values,change,names}:{values:number[];change:Props["change"];names:string[]}){
  return <div>{names.map((name,i)=><button key={name} type="button" aria-pressed={values.at(-1)===i}
    onClick={()=>change(values.length-1,i)}>{name}</button>)}</div>;
}
function Cell({x,y,text,lit=false}:{x:number;y:number;text:string;lit?:boolean}){
  return <g transform={"translate("+x+" "+y+")"}>
    {lit&&<rect x="-40" y="-17" width="80" height="34" rx="6" fill="var(--jade)" opacity=".18"/>}
    <text y="6" textAnchor="middle" textLength={text.length>7?75:undefined} lengthAdjust="spacingAndGlyphs">{text.replace("-","−")}</text>
  </g>;
}
function Given({input,divisor}:{input:string;divisor:string}){
  return <><p><LessonFormula tex={"P(x)="+input}/></p><p>Divisor <LessonFormula tex={divisor}/></p></>;
}

function Product({values,change}:Props){
  const d=matchProduct(values);
  const headers=[d.a,d.k,d.c].map((v,i)=>v+["x²","x",""][i]);
  const products=[d.top,d.bottom].map((row,i)=>row.map((v,j)=>v+["x³","x²","x",""][i+j]));
  return <>
    <p>Target coefficient of <LessonFormula tex="x^2"/> · {d.B}</p>
    <p><LessonFormula tex={"("+d.divisor+")("+d.trial+")"}/></p>
    <svg viewBox="0 0 440 168" role="img" aria-label={"Trial products by rows. "+products.map(row=>row.join(", ")).join(". ")}>
      <path d="M8 54H431M8 108H431M78 6V162M196 6V162M314 6V162" className={s.grid}/>
      {headers.map((t,i)=><Cell x={137+i*118} y={27} key={i} text={t}/>)}
      {products.map((row,i)=><g key={i}>
        <Cell x={40} y={81+54*i} text={i?String(d.n):d.m+"x"}/>
        {row.map((v,j)=><Cell key={j} x={137+j*118} y={81+i*54} lit={i+j===1} text={v}/>)}
      </g>)}
    </svg>
    <Views names={["Trial","Compare","Solve for b"]} values={values} change={change}/>
    <p data-actual={d.actual}>Trial b = {d.k} · highlighted sum {d.actual}</p>
    {d.view>0&&<p data-gap={d.gap}>{d.gap===0?"Square coefficient matched":"Target minus trial = "+d.gap}</p>}
    {d.view===2&&<p data-match={d.b}><LessonFormula tex={"("+d.m+")b+("+d.n+")("+d.a+")="+d.B}/> · <LessonFormula tex={"b="+d.b}/></p>}
  </>;
}

function System({values,change}:Props){
  const d=coefficientSystem(values),letters=["a","b","c","R"];
  const i=Math.min(d.step,3);
  return <>
    <Given {...d}/>
    <p><LessonFormula tex={"P(x)=("+d.divisor+")(ax^2+bx+c)+R"}/></p>
    <svg viewBox="0 0 440 224" role="img" aria-label={"Descending powers. Dividend coefficients "+d.coeff.join(", ")+". Results "+d.answers.slice(0,d.step).join(", ")}>
      {["Power","In P","From n","Needed","Result"].map((t,i)=><Cell key={t} x={44+i*88} y={21} text={t}/>)}
      <path d="M5 41H435" className={s.axis}/>
      {["x³","x²","x","1"].map((label,j)=>{
        const y=64+44*j;
        return <g key={label} data-system={j<d.step?d.answers[j]:"pending"}>
          <Cell x={44} y={y} text={label} lit={j===i}/>
          <Cell x={132} y={y} text={String(d.coeff[j])}/>
          <Cell x={220} y={y} text={j<=i?d.show(d.known[j]):"?"}/>
          <Cell x={308} y={y} text={j<d.step?d.show(d.needed[j]):"?"}/>
          <Cell x={396} y={y} text={j<d.step?d.answers[j]:letters[j]} lit={j<d.step}/>
        </g>;
      })}
    </svg>
    <Views names={["Set up","Find a","Find b","Find c","Check R"]} values={values} change={change}/>
    <p>The third column uses n = {d.n} times the previous result. Subtract it from the coefficient in P.</p>
    {d.step<3?<p>Divide the difference by {d.m} to find {letters[i]}.</p>:
      <p data-quotient={d.answers.slice(0,3).join(",")}><LessonFormula tex={"Q(x)="+quotientText(d.terms,d.scale)}/></p>}
    {d.step===3&&<p>The final difference is R. Keep it as it is.</p>}
    {d.step===4&&<p data-remainder={d.answers[3]}>Remainder {d.answers[3]} · {d.remainder===0?"exact division":"the constant needs a correction"}</p>}
  </>;
}

function Synthetic({model,values,change}:Props){
  const d=syntheticRow(model,values);
  const last=d.step-1;
  return <>
    <Given {...d}/>
    <p>Multiply by the root <LessonFormula tex={"r="+d.root}/>, then add.</p>
    <svg viewBox="0 0 440 221" role="img" aria-label={"Synthetic division at "+d.root+". Input "+d.coeff.join(", ")+". Bottom row "+d.row.slice(0,d.step).map(d.show).join(", ")}>
      <path d="M70 4V185M4 127H435" className={s.axis}/>
      <Cell x={34} y={42} text={d.root}/>
      <Cell x={34} y={99} text="+"/>
      {d.coeff.map((v,i)=>{
        const x=116+92*i;
        return <g key={i} data-output={i<d.step?d.show(d.row[i]):"pending"}>
          <Cell x={x} y={38} text={String(v)}/>
          {i>0&&i<d.step&&<>
            <path d={"M"+(x-67)+" 141l40 -27m-12 0h12v10"} className={s.line}/>
            <Cell x={x} y={93} text={d.show(d.products[i])}/>
          </>}
          <Cell x={x} y={162} text={i<d.step?d.show(d.row[i]):"?"} lit={i===last}/>
          <Cell x={x} y={202} text={["x²","x","1","R"][i]}/>
        </g>;
      })}
    </svg>
    <Views names={["Start","Bring down","Second","Third","Remainder"]} values={values} change={change}/>
    {last<0?<p>Keep every zero. Copy the leading coefficient into the bottom row.</p>:last===0?
      <p>First entry {d.coeff[0]}. Multiply by {d.root} for the next column.</p>:
      <p><LessonFormula tex={d.coeff[last]+"+("+d.root+")("+d.show(d.row[last-1])+")="+d.show(d.row[last])}/></p>}
    {d.step<4?<button type="button" onClick={()=>change(values.length-1,d.step+1)}>Next column →</button>:<>
      {d.scaled&&<p>Divide the first three entries by {d.m} for the original divisor. Keep R unchanged.</p>}
      <p data-quotient={d.output.join(",")}><LessonFormula tex={"Q(x)="+quotientText(d.terms,d.scale)}/></p>
      <p data-remainder={d.R}>Remainder {d.R} · {d.R==="0"?"factor confirmed":"non-zero remainder"}</p>
    </>}
    <button type="button" onClick={()=>change(d.scaled?5:4,-values[d.scaled?5:4])}>Opposite root</button>
  </>;
}

function Order({values,change}:Props){
  const d=factorOrder(values);
  return <>
    <p><LessonFormula tex={"P(x)="+d.input}/></p>
    <p>Remove <LessonFormula tex={d.one}/> first and <LessonFormula tex={d.two}/> second.</p>
    <svg viewBox="0 0 440 224" role="img" aria-label={"Coefficient rows. First root "+d.first+", second root "+d.second+". "+(d.step?d.quad.join(", "):"")+(d.step===2?". Final factor "+d.linear:"")}>
      {d.coeff.map((v,i)=><Cell key={i} x={88+i*88} y={24} text={String(v)}/>)}
      <Cell x={42} y={70} text={(d.swap?"s=":"r=")+d.first}/>
      <Cell x={42} y={154} text={(d.swap?"r=":"s=")+d.second}/>
      {[d.quad,[d.m,d.n]].map((row,i)=><g key={i}>
        <path d={"M220 "+(49+i*84)+"v31m-8 -9l8 9l8 -9"} className={s.line}/>
        {row.map((v,j)=><Cell key={j} x={132+i*44+j*88} y={109+i*84} text={d.step>i?String(v):"?"} lit={d.step===i+1}/>)}
      </g>)}
    </svg>
    <Views names={["Start","First quotient","Last factor"]} values={values} change={change}/>
    <button type="button" onClick={()=>change(4,1-d.swap)}>Swap order</button>
    <p>Each row lists coefficients in descending powers.</p>
    {d.step>0&&<p data-quadratic={d.quad.join(",")}><LessonFormula tex={"Q(x)="+d.quotient}/></p>}
    {d.step===2&&<p data-last={d.linear}><LessonFormula tex={"P(x)=("+d.one+")("+d.two+")("+d.linear+")"}/></p>}
  </>;
}

export default function AmSyntheticLab(props:Props){
  return <div className={s.lab}>
    {props.model==="amMatchProduct"?<Product {...props}/>:props.model==="amMatchSystem"?<System {...props}/>:
      props.model==="amFactorOrder"?<Order {...props}/>:<Synthetic {...props}/>}
  </div>;
}
