import type {ActivityProps} from "@/lib/public-activities";
import {pgfIntroTrial,fsPgfIntroLabs,type FSPgfIntroModel} from "@/lib/public-fs-probability-generating-functions-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSPgfIntroLab({model,values,change}:ActivityProps<FSPgfIntroModel>){
  return <StatisticsLab trial={pgfIntroTrial(model,values)} activity={fsPgfIntroLabs[model]} values={values} change={change}/>;
}
