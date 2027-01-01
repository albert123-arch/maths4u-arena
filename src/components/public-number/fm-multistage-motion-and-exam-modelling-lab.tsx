import type {ActivityProps} from "@/lib/public-activities";
import {switchTrial,fmMotionStagesLabs,type FMMotionStagesModel} from "@/lib/public-fm-multistage-motion-and-exam-modelling-tools";
import {MotionPlot} from "./fm-motion-plot";

export default function FMMotionStagesLab({model,values,change}:ActivityProps<FMMotionStagesModel>){
  return <MotionPlot key={model} d={switchTrial(model,values)} activity={fmMotionStagesLabs[model]} values={values} change={change}/>;
}
