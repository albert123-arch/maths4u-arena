import type {ActivityProps} from "@/lib/public-activities";
import {pgfMomentTrial,fsPgfMomentsLabs,type FSPgfMomentsModel} from "@/lib/public-fs-pgf-mean-and-variance-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSPgfMomentsLab({model,values,change}:ActivityProps<FSPgfMomentsModel>){
  return <StatisticsLab trial={pgfMomentTrial(model,values)} activity={fsPgfMomentsLabs[model]} values={values} change={change}/>;
}
