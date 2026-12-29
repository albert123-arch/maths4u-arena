import type {ActivityProps} from "@/lib/public-activities";
import {extractTrial,fsPgfExtractLabs,type FSPgfExtractModel} from "@/lib/public-fs-probabilities-from-pgfs-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSPgfExtractLab({model,values,change}:ActivityProps<FSPgfExtractModel>){
  return <StatisticsLab trial={extractTrial(model,values)} activity={fsPgfExtractLabs[model]} values={values} change={change}/>;
}
