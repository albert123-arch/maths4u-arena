import type {ActivityProps} from "@/lib/public-activities";
import {chooseTestTrial,fsChooseTestLabs,type FSChooseTestModel} from "@/lib/public-fs-choosing-statistical-tests-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSChooseTestLab({model,values,change}:ActivityProps<FSChooseTestModel>){
  return <StatisticsLab trial={chooseTestTrial(model,values)} activity={fsChooseTestLabs[model]} values={values} change={change}/>;
}
