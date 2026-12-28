import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {p3TangentsNormalsLabs,tangentsNormalsTrial,type P3TangentsNormalsModel} from "@/lib/public-p3-tangents-normals-tools";
import {LessonFormula} from "../lesson-formula";
import {ContactPlot} from "./p3-implicit-lab";
import {Modes,RailPlot,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3TangentsNormalsLab({model,values,change}:ActivityProps<P3TangentsNormalsModel>){
  const id=useId(),t=tangentsNormalsTrial(model,values),fields=p3TangentsNormalsLabs[model].fields,[[,lo,hi]]=fields;
  const next=(i:number)=>change(i,values[i]===fields[i][2]?fields[i][1]:values[i]+1);
  const left=t.explicit&&t.i?-1.99:t.implicit?0:-3,right=t.implicit?2*Math.PI:3;
  const extent=t.turning&&t.i?9:t.match||t.parameter?5:4;
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={t.probe} move={v=>change(0,v)}>
      <ContactPlot param={t.param} ranges={[[left,right]]} extent={extent}
        point={[t.x,t.y]} tangent={[t.dx,t.dy]} normal={!t.match&&!!t.j} arrow={t.parameter}/>
      {t.match&&<>
        <defs><clipPath id={id}><rect x="105" y="49" width="230" height="230"/></clipPath></defs>
        <path data-trial={t.contact?"contact":"adjust"} d={"M105 "+(164-23*t.line(-5))+"L335 "+(164-23*t.line(5))}
          clipPath={"url(#"+id+")"} stroke="currentColor" strokeWidth="2"/>
        <circle cx={220+t.x*23} cy={164-t.y*23} r="5" fill={jade}/>
      </>}
      <text x="220" y="326">{t.label}</text>
    </RailPlot>
    <p>{t.match?"Compare the solid trial line with the coloured dashed tangent.":
      t.turning?"Just before, the derivative is "+(t.left>0?"positive":"negative")+". Just after, it is "+(t.right>0?"positive.":"negative."):
      "The coloured dashed line is the tangent. Short dashes show the normal when selected."}</p>
    <div>
      <button type="button" onClick={()=>next(1)}>{t.match?"Next slope":t.parameter?"Reverse motion":"Change curve"}</button>
      <button type="button" onClick={()=>next(2)}>{t.match?"Next intercept":"Toggle normal"}</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {t.view===2&&<p data-contact-report>{t.report} Coefficients are shown to at most four decimal places.</p>}
  </div>;
}
