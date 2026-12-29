import type {ActivityProps} from "@/lib/public-activities";
import {poolingTrial,fsPooledVarianceLabs,type FSPooledVarianceModel} from "@/lib/public-fs-pooled-variance-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSPooledVarianceLab({model,values,change}:ActivityProps<FSPooledVarianceModel>){
  return <StatisticsLab trial={poolingTrial(model,values)} activity={fsPooledVarianceLabs[model]} values={values} change={change}/>;
}
