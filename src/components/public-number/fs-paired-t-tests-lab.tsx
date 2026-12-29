import type {ActivityProps} from "@/lib/public-activities";
import {pairedTrial,fsPairedTLabs,type FSPairedTModel} from "@/lib/public-fs-paired-t-tests-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSPairedTLab({model,values,change}:ActivityProps<FSPairedTModel>){
  return <StatisticsLab trial={pairedTrial(model,values)} activity={fsPairedTLabs[model]} values={values} change={change}/>;
}
