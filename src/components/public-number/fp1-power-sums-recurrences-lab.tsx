import type {ActivityProps} from "@/lib/public-activities";
import {powerTrial,fp1RootsPowerSumsLabs,type FP1RootsPowerSumsModel} from "@/lib/public-fp1-power-sums-recurrences-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RootsPowerSumsLab({model,values,change}:ActivityProps<FP1RootsPowerSumsModel>){
  return <ProofLab trial={powerTrial(model,values)} activity={fp1RootsPowerSumsLabs[model]} values={values} change={change}/>;
}
