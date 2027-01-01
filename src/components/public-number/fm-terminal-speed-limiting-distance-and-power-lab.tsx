import type {ActivityProps} from "@/lib/public-activities";
import {powerTrial,fmPowerLimitsLabs,type FMPowerLimitsModel} from "@/lib/public-fm-terminal-speed-limiting-distance-and-power-tools";
import {MotionPlot} from "./fm-motion-plot";

export default function FMPowerLimitsLab({model,values,change}:ActivityProps<FMPowerLimitsModel>){
  return <MotionPlot key={model} d={powerTrial(model,values)} activity={fmPowerLimitsLabs[model]} values={values} change={change}/>;
}
