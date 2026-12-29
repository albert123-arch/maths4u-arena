import type {ActivityProps} from "@/lib/public-activities";
import {independenceTrial,fsChiIndependenceLabs,type FSChiIndependenceModel} from "@/lib/public-fs-contingency-tables-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSChiIndependenceLab({model,values,change}:ActivityProps<FSChiIndependenceModel>){
  return <StatisticsLab trial={independenceTrial(model,values)} activity={fsChiIndependenceLabs[model]} values={values} change={change}/>;
}
