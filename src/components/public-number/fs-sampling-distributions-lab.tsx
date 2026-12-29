import type {ActivityProps} from "@/lib/public-activities";
import {samplingTrial,fsSamplingLabs,type FSSamplingModel} from "@/lib/public-fs-sampling-distributions-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSSamplingLab({model,values,change}:ActivityProps<FSSamplingModel>){
  return <StatisticsLab trial={samplingTrial(model,values)} activity={fsSamplingLabs[model]} values={values} change={change}/>;
}
