import type {ActivityProps} from "@/lib/public-activities";
import {inverseTrial,fmInverseMotionLabs,type FMInverseMotionModel} from "@/lib/public-fm-inverse-problems-and-motion-analysis-tools";
import {MotionPlot} from "./fm-motion-plot";

export default function FMInverseMotionLab({model,values,change}:ActivityProps<FMInverseMotionModel>){
  return <MotionPlot key={model} d={inverseTrial(model,values)} activity={fmInverseMotionLabs[model]} values={values} change={change}/>;
}
