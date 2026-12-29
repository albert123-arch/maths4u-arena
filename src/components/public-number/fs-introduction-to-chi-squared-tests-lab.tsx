import type {ActivityProps} from "@/lib/public-activities";
import {chiIntroductionTrial,fsChiIntroductionLabs,type FSChiIntroductionModel} from "@/lib/public-fs-introduction-to-chi-squared-tests-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSChiIntroductionLab({model,values,change}:ActivityProps<FSChiIntroductionModel>){
  return <StatisticsLab trial={chiIntroductionTrial(model,values)} activity={fsChiIntroductionLabs[model]} values={values} change={change}/>;
}
