import type {ActivityProps} from "@/lib/public-activities";
import {limitTrial,fp2LimitsOfSumsLabs,type FP2LimitsOfSumsModel} from "@/lib/public-fp2-limits-of-sums-and-convergence-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2LimitsOfSumsLab({model,values,change}:ActivityProps<FP2LimitsOfSumsModel>){
  return <ProofLab trial={limitTrial(model,values)} activity={fp2LimitsOfSumsLabs[model]} values={values} change={change}/>;
}
