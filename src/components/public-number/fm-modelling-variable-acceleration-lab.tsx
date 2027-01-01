import type {ActivityProps} from "@/lib/public-activities";
import {motionTrial,fmMotionModelLabs,type FMMotionModelModel} from "@/lib/public-fm-modelling-variable-acceleration-tools";
import {MotionPlot} from "./fm-motion-plot";

export default function FMMotionModelLab({model,values,change}:ActivityProps<FMMotionModelModel>){
  return <MotionPlot key={model} d={motionTrial(model,values)} activity={fmMotionModelLabs[model]} values={values} change={change}/>;
}
