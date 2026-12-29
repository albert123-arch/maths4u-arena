import type {ActivityProps} from "@/lib/public-activities";
import {copiesTrial,fsPgfCopiesLabs,type FSPgfCopiesModel} from "@/lib/public-fs-repeated-observations-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSPgfCopiesLab({model,values,change}:ActivityProps<FSPgfCopiesModel>){
  return <StatisticsLab trial={copiesTrial(model,values)} activity={fsPgfCopiesLabs[model]} values={values} change={change}/>;
}
