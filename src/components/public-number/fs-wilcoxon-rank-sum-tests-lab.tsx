import type {ActivityProps} from "@/lib/public-activities";
import {rankSumTrial,fsNonparamRankSumLabs,type FSNonparamRankSumModel} from "@/lib/public-fs-wilcoxon-rank-sum-tests-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSNonparamRankSumLab({model,values,change}:ActivityProps<FSNonparamRankSumModel>){
  return <StatisticsLab trial={rankSumTrial(model,values)} activity={fsNonparamRankSumLabs[model]} values={values} change={change}/>;
}
