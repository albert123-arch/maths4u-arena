import type {ActivityProps} from "@/lib/public-activities";
import {linearTrial,fmLinearDragLabs,type FMLinearDragModel} from "@/lib/public-fm-linear-resistance-and-stopping-tools";
import {MotionPlot} from "./fm-motion-plot";

export default function FMLinearDragLab({model,values,change}:ActivityProps<FMLinearDragModel>){
  return <MotionPlot key={model} d={linearTrial(model,values)} activity={fmLinearDragLabs[model]} values={values} change={change}/>;
}
