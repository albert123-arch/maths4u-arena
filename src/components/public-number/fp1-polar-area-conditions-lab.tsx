import type {ActivityProps} from "@/lib/public-activities";
import {polarConditionTrial,fp1PolarConditionsLabs,type FP1PolarConditionsModel} from "@/lib/public-fp1-polar-area-conditions-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1PolarConditionsLab({model,values,change}:ActivityProps<FP1PolarConditionsModel>){
  return <ProofLab trial={polarConditionTrial(model,values)} activity={fp1PolarConditionsLabs[model]} values={values} change={change}/>;
}
