import type {ActivityProps} from "@/lib/public-activities";
import {furtherReductionTrial,fp2FurtherReductionsLabs,type FP2FurtherReductionsModel} from "@/lib/public-fp2-further-reductions-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2FurtherReductionsLab({model,values,change}:ActivityProps<FP2FurtherReductionsModel>){
  return <ProofLab trial={furtherReductionTrial(model,values)} activity={fp2FurtherReductionsLabs[model]} values={values} change={change}/>;
}
