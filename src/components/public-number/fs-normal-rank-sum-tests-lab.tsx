import type {ActivityProps} from "@/lib/public-activities";
import {rankNormalTrial,fsNonparamRankNormalLabs,type FSNonparamRankNormalModel} from "@/lib/public-fs-normal-rank-sum-tests-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSNonparamRankNormalLab({model,values,change}:ActivityProps<FSNonparamRankNormalModel>){
  return <StatisticsLab trial={rankNormalTrial(model,values)} activity={fsNonparamRankNormalLabs[model]} values={values} change={change}/>;
}
