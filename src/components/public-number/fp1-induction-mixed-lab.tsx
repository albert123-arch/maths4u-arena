import type {ActivityProps} from "@/lib/public-activities";
import {mixedTrial,fp1InductionMixedLabs,type FP1InductionMixedModel} from "@/lib/public-fp1-induction-mixed-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1InductionMixedLab({model,values,change}:ActivityProps<FP1InductionMixedModel>){
  return <ProofLab trial={mixedTrial(model,values)} activity={fp1InductionMixedLabs[model]} values={values} change={change}/>;
}
