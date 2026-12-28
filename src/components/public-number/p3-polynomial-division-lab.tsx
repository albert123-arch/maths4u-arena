import type {ActivityProps} from "@/lib/public-activities";
import {polyTerms,polynomialDivisionTrial,p3PolynomialDivisionLabs,type P3PolynomialDivisionModel} from "@/lib/public-p3-polynomial-division-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3PolynomialDivisionLab({model,values,change}:ActivityProps<P3PolynomialDivisionModel>){
  const v=polynomialDivisionTrial(model,values),{probe,k,t,view,identity,repair,valid}=v;
  const [[,lo,hi],[,first,last],[,min,max]]=p3PolynomialDivisionLabs[model].fields;
  const X=(i:number)=>128+i*65;
  const y=(i:number)=>130+i*54;
  const labels=identity?["P","DQ","DQ + R"]:repair?["Old R","cD","New R"]:["Start","Product","Left"];
  const bar=valid?jade:copper;
  const heading=identity?"Compare the first and last rows":repair?"Subtract cD from the old remainder":"Step "+t+" of 3 · subtract the product";
  return <div className={s.lab}>
    <p><LessonFormula tex={"P="+polyTerms(v.p)}/></p>
    <p><LessonFormula tex={"D="+polyTerms(v.d)}/></p>
    <p><LessonFormula tex={(identity?"Q=":"Q_{\\rm old}=")+polyTerms(v.previous)}/></p>
    {identity?<p><LessonFormula tex={"R="+polyTerms(v.rest)}/></p>:
      repair?<p><LessonFormula tex={"R_{\\rm old}="+polyTerms(v.residual)}/></p>:
      <p><LessonFormula tex={"\\text{Trial term }"+polyTerms([probe,...Array<number>(v.power).fill(0)])}/></p>}
    <RailPlot title={v.title} desc={[v.title,heading,v.caption,v.status].join(". ")}
      caption={v.caption} lo={lo} hi={hi} probe={probe} move={n=>change(0,n)}>
      <text x="220" y="53">{heading}</text>
      <rect x={X(4-v.leading)-27} y="65" width="54" height="193" fill={bar} opacity=".14" rx="7"/>
      {["x⁴","x³","x²","x","1"].map((term,i)=><g key={term}>
        <text x={X(i)} y="90">{term}</text>
        <path className={s.grid} d={"M"+(X(i)-32)+" 65V258"}/>
      </g>)}
      <path className={s.axis} d="M15 101H427M15 204H427"/>
      {v.rows.map((row,i)=><g key={i}>
        <text x="50" y={y(i)}>{labels[i]}</text>
        {row.map((n,j)=><text x={X(j)} y={y(i)} key={j} opacity={n||j===4-v.leading?1:.55}>{n}</text>)}
      </g>)}
      <rect x={X(4-v.leading)-27} y="211" width="54" height="44" rx="6" stroke={bar} strokeWidth="3" fill="none"/>
      <text x="220" y="286" data-valid={valid}>{v.status}</text>
      <text x="220" y="315">{identity||repair?"At x = "+v.x+" · P = "+v.check[0]+" · DQ + R = "+(v.check[1]*v.check[2]+v.check[3]):
        "Highlighted coefficient = "+v.delta}</text>
    </RailPlot>
    <p>{identity?"The highlighted column tests the constant term. Change the remainder error to see a mismatch.":
      repair?"Add c to the old quotient and subtract cD from the old remainder. The total stays fixed.":
      "Choose a trial coefficient that gives zero in the highlighted box. Each step starts with the correct earlier terms."}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>Next example</button>
      <button type="button" onClick={()=>change(2,t===max?min:t+1)}>{identity?"Change error":repair?"Next input":"Next step"}</button>
    </div>
    <Modes view={view} choose={n=>change(3,n)}/>
    {view>0&&<><p>{v.hint}</p><p><LessonFormula tex={v.formula}/></p></>}
    {view===2&&<>
      <p><LessonFormula tex={"Q="+polyTerms(v.current)}/></p>
      <p><LessonFormula tex={(valid&&v.complete?"R=":"P-DQ=")+polyTerms(identity?v.residual:v.rest)}/></p>
      {!identity&&<p>{repair?"Transfer needed":"Coefficient needed"} · {v.want}</p>}
      <p data-division-report>{v.report}</p>
    </>}
  </div>;
}
