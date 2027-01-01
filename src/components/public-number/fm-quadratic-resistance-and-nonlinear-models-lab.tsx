import type {ActivityProps} from "@/lib/public-activities";
import {nonlinearTrial,fmNonlinearDragLabs,type FMNonlinearDragModel} from "@/lib/public-fm-quadratic-resistance-and-nonlinear-models-tools";
import {MotionPlot} from "./fm-motion-plot";

export default function FMNonlinearDragLab({model,values,change}:ActivityProps<FMNonlinearDragModel>){
  return <MotionPlot key={model} d={nonlinearTrial(model,values)} activity={fmNonlinearDragLabs[model]} values={values} change={change}/>;
}
