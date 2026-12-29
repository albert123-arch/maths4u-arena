import type {ActivityProps} from "@/lib/public-activities";
import {sumProofTrial,fp1InductionSumsLabs,type FP1InductionSumsModel} from "@/lib/public-fp1-induction-sums-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1InductionSumsLab({model,values,change}:ActivityProps<FP1InductionSumsModel>){
  return <ProofLab trial={sumProofTrial(model,values)} activity={fp1InductionSumsLabs[model]} values={values} change={change}/>;
}
