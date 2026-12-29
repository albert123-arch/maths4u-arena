import type {ActivityProps} from "@/lib/public-activities";
import {cdfTrial,fsCumulativeLabs,type FSCumulativeModel} from "@/lib/public-fs-cumulative-distribution-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSCumulativeLab({model,values,change}:ActivityProps<FSCumulativeModel>){
  return <StatisticsLab trial={cdfTrial(model,values)} activity={fsCumulativeLabs[model]} values={values} change={change}/>;
}
