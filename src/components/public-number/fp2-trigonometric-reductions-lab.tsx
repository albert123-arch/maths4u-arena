import type {ActivityProps} from "@/lib/public-activities";
import {trigReductionTrial,fp2TrigReductionsLabs,type FP2TrigReductionsModel} from "@/lib/public-fp2-trigonometric-reductions-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2TrigReductionsLab({model,values,change}:ActivityProps<FP2TrigReductionsModel>){
  return <ProofLab trial={trigReductionTrial(model,values)} activity={fp2TrigReductionsLabs[model]} values={values} change={change}/>;
}
