import type {ActivityProps} from "@/lib/public-activities";
import {densityTrial,fsDensityLabs,type FSDensityModel} from "@/lib/public-fs-probability-density-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSDensityLab({model,values,change}:ActivityProps<FSDensityModel>){
  return <StatisticsLab trial={densityTrial(model,values)} activity={fsDensityLabs[model]} values={values} change={change}/>;
}
