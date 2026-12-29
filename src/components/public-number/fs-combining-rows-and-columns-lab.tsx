import type {ActivityProps} from "@/lib/public-activities";
import {mergingTrial,fsChiMergingLabs,type FSChiMergingModel} from "@/lib/public-fs-combining-rows-and-columns-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSChiMergingLab({model,values,change}:ActivityProps<FSChiMergingModel>){
  return <StatisticsLab trial={mergingTrial(model,values)} activity={fsChiMergingLabs[model]} values={values} change={change}/>;
}
