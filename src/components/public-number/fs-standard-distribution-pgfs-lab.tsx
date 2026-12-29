import type {ActivityProps} from "@/lib/public-activities";
import {standardTrial,fsPgfStandardLabs,type FSPgfStandardModel} from "@/lib/public-fs-standard-distribution-pgfs-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSPgfStandardLab({model,values,change}:ActivityProps<FSPgfStandardModel>){
  return <StatisticsLab trial={standardTrial(model,values)} activity={fsPgfStandardLabs[model]} values={values} change={change}/>;
}
