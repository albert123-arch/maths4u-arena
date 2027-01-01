import type {ActivityProps} from "@/lib/public-activities";
import {clockTrial,fmTimeForcesLabs,type FMTimeForcesModel} from "@/lib/public-fm-time-dependent-forces-tools";
import {MotionPlot} from "./fm-motion-plot";

export default function FMTimeForcesLab({model,values,change}:ActivityProps<FMTimeForcesModel>){
  return <MotionPlot key={model} d={clockTrial(model,values)} activity={fmTimeForcesLabs[model]} values={values} change={change}/>;
}
