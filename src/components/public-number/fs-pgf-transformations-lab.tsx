import type {ActivityProps} from "@/lib/public-activities";
import {transformTrial,fsPgfTransformLabs,type FSPgfTransformModel} from "@/lib/public-fs-pgf-transformations-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSPgfTransformLab({model,values,change}:ActivityProps<FSPgfTransformModel>){
  return <StatisticsLab trial={transformTrial(model,values)} activity={fsPgfTransformLabs[model]} values={values} change={change}/>;
}
