import type {Activity,ActivityProps} from "@/lib/public-activities";
import type {DirectImpact} from "@/lib/public-fm-impact";
import {motionValue as f} from "@/lib/public-m1-motion";
import {ImpactTrack} from "./m1-impact-track";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

export function FMImpactTrack({trial:d,activity,values,change}:{
  trial:DirectImpact;activity:Activity;values:number[];change:ActivityProps["change"];
}){
  return <>
    <ImpactTrack activity={activity} trial={d} values={values} change={change}/>
    {d.view>0&&<div className={s.lab}>
      <p><LessonFormula tex="v_B-v_A=e(u_A-u_B)"/></p>
      {d.view===2&&<>
        <table>
          <caption>Signed velocities and system totals</caption>
          <thead><tr><th scope="col">Quantity</th><th scope="col">Before</th><th scope="col">After</th></tr></thead>
          <tbody>
            <tr><th scope="row">A (m/s)</th><td>{f(d.u)}</td><td>{f(d.v)}</td></tr>
            <tr><th scope="row">B (m/s)</th><td>{f(d.U)}</td><td>{f(d.V)}</td></tr>
            <tr><th scope="row">Relative speed (m/s)</th><td>{f(d.approach)}</td><td>{f(d.separation)}</td></tr>
            <tr><th scope="row">Momentum (kg m/s)</th><td>{f(d.before)}</td><td>{f(d.after)}</td></tr>
            <tr><th scope="row">Kinetic energy (J)</th><td>{f(d.initial)}</td><td>{f(d.remaining)}</td></tr>
          </tbody>
        </table>
        <p>Impulse on A = {f(d.impulse)} N s. Impulse on B = {f(-d.impulse)} N s.</p>
      </>}
    </div>}
  </>;
}
