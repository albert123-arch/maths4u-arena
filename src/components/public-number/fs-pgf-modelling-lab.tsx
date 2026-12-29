import type {ActivityProps} from "@/lib/public-activities";
import {pgfModelTrial,fsPgfModellingLabs,type FSPgfModellingModel} from "@/lib/public-fs-pgf-modelling-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSPgfModellingLab({model,values,change}:ActivityProps<FSPgfModellingModel>){
  return <StatisticsLab trial={pgfModelTrial(model,values)} activity={fsPgfModellingLabs[model]} values={values} change={change}/>;
}
