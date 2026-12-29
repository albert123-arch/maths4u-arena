import type {ActivityProps} from "@/lib/public-activities";
import {sumTrial,fsPgfSumsLabs,type FSPgfSumsModel} from "@/lib/public-fs-independent-sums-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSPgfSumsLab({model,values,change}:ActivityProps<FSPgfSumsModel>){
  return <StatisticsLab trial={sumTrial(model,values)} activity={fsPgfSumsLabs[model]} values={values} change={change}/>;
}
