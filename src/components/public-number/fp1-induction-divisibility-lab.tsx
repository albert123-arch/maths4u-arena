import type {ActivityProps} from "@/lib/public-activities";
import {divisibilityTrial,fp1InductionDivisibilityLabs,type FP1InductionDivisibilityModel} from "@/lib/public-fp1-induction-divisibility-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1InductionDivisibilityLab({model,values,change}:ActivityProps<FP1InductionDivisibilityModel>){
  return <ProofLab trial={divisibilityTrial(model,values)} activity={fp1InductionDivisibilityLabs[model]} values={values} change={change}/>;
}
