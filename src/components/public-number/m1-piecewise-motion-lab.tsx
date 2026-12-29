import type {ActivityProps} from "@/lib/public-activities";
import {piecewiseTrial,m1PiecewiseMotionLabs,type M1PiecewiseMotionModel} from "@/lib/public-m1-piecewise-motion-tools";
import {MotionPlot} from "./m1-motion-plot";

export default function M1PiecewiseMotionLab({model,values,change}:ActivityProps<M1PiecewiseMotionModel>){
  return <MotionPlot key={model} activity={m1PiecewiseMotionLabs[model]} trial={piecewiseTrial(model,values)}
    values={values} change={change}/>;
}
