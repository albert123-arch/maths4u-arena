import type {ActivityProps} from "@/lib/public-activities";
import {substitutionData,type AmSubstitutionModel} from "@/lib/public-am-substitution-tools";
import {LessonFormula} from "../lesson-formula";
import {CurvePlane,ticks} from "./curve-plane";
import s from "./curve-plane.module.css";

function scale(numbers:number[]){
  const lo=Math.min(0,...numbers),hi=Math.max(0,...numbers),pad=Math.max(1,hi-lo)*0.15;
  return ticks(lo-pad,hi+pad,5);
}
function display(x:number){
  if(x!==0&&(Math.abs(x)<0.0001||Math.abs(x)>=100000)){
    const [number,index]=x.toExponential(4).split("e");
    return <>{Number(number)} × 10<sup>{Number(index)}</sup></>;
  }
  return String(Number(x.toPrecision(5)));
}

export default function AmSubstitutionLab({model,values,change}:ActivityProps<AmSubstitutionModel>){
  const {a,b,c,key,step,options,inner,input,intermediate,equation,positive,nonnegative,range,domain,D,candidates,report}=
    substitutionData(model,values);
  const centre=-b/(2*a),turn=-D/(4*a),radius=Math.max(0.5,Math.sqrt(Math.abs(D))/(2*a));
  const xs=scale([centre-radius,centre+radius]),ys=scale([turn,c,a*radius**2]);
  const f=(u:number)=>(a*u+b)*u+c;
  return <div className={s.lab+" "+s.wideAxis}>
    <p><LessonFormula tex={input}/></p>
    {options.length>0&&<div>{options.map((label,i)=>
      <button type="button" key={label} aria-pressed={key===i} onClick={()=>change(3,i)}>{label}</button>)}</div>}
    <p><LessonFormula tex={"u="+inner+",\\quad "+domain}/></p>
    <CurvePlane horizontal="u" xs={xs} ys={ys} label={"Quadratic in u. "+(step?report:"Compare the intercepts with the possible values of u.")}>
      {({x,y,lo,hi})=>{
        const mid=(lo+hi)/2,control=2*f(mid)-(f(lo)+f(hi))/2;
        return <>
          {step>0&&(positive||nonnegative)&&<rect data-ineligible="negative" x={x(lo)} y="26"
            width={x(0)-x(lo)} height="270" fill="var(--copper)" opacity="0.14"/>}
          <path className={s.line} data-quadratic="true"
            d={"M"+x(lo)+" "+y(f(lo))+"Q"+x(mid)+" "+y(control)+" "+x(hi)+" "+y(f(hi))}/>
          {step>0&&candidates.map(({u,ok})=>ok?
            <circle key={u} className={s.partner} data-kept={u} cx={x(u)} cy={y(0)} r="6"/>:
            <path key={u} data-rejected={u} className={s.span}
              d={"M"+(x(u)-6)+" "+(y(0)-6)+"l12 12m0 -12l-12 12"}/>)}
        </>;
      }}
    </CurvePlane>
    <p>Graph of <LessonFormula tex={"y="+equation.slice(0,-2)}/></p>
    <div>{["Pattern","Find u","Recover x"].map((label,i)=>
      <button type="button" key={label} aria-pressed={step===i} onClick={()=>change(values.length-1,i)}>{label}</button>)}</div>
    {model==="amPowerMap"&&<div>{[-2,0,2].map(p=>
      <button type="button" key={p} aria-pressed={p===key} onClick={()=>change(3,p)}>Centre {p}</button>)}</div>}
    {model==="amReciprocalMap"&&<div>
      <button type="button" onClick={()=>change(2,0)}>Set c to zero</button>
      <button type="button" onClick={()=>change(2,-1)}>Set c to −1</button>
    </div>}
    {step>0&&<>
      {intermediate&&<p><LessonFormula tex={intermediate}/> · multiply by u</p>}
      <p><LessonFormula tex={equation+",\\quad "+range}/></p>
      <p>Discriminant {D}{D===0?" · repeated root":D<0?" · no real roots":""}</p>
      {(positive||nonnegative)&&<p>Shaded side · negative u. {positive?"Zero is also excluded.":"Zero is allowed."}</p>}
      {candidates.map(({u,tex,ok,formula,roots})=><div key={u}>
        <p><LessonFormula tex={"u="+tex}/> · {ok?"Keep":"Reject ×"}</p>
        {step===2&&formula!==null&&<>
          <p><LessonFormula tex={"x="+formula}/></p>
          <p data-inverse={roots.length}>Values {roots.map((v,i)=>
            <span key={i}>{i>0?" and ":""}{display(v)}</span>)}</p>
        </>}
      </div>)}
      {step===2&&<>
        <p><strong>{report}</strong></p>
        <p>Numerical values shown to at most 5 significant figures.</p>
      </>}
    </>}
  </div>;
}
