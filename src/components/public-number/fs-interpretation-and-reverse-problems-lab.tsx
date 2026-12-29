import type {ActivityProps} from "@/lib/public-activities";
import {reverseTrial,fsChiReverseLabs,type FSChiReverseModel} from "@/lib/public-fs-interpretation-and-reverse-problems-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSChiReverseLab({model,values,change}:ActivityProps<FSChiReverseModel>){
  return <StatisticsLab trial={reverseTrial(model,values)} activity={fsChiReverseLabs[model]} values={values} change={change}/>;
}
