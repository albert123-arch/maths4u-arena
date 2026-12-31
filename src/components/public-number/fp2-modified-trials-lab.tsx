import type {ActivityProps} from "@/lib/public-activities";
import {overlapTrial,fp2ModifiedTrialLabs,type FP2ModifiedTrialModel} from "@/lib/public-fp2-modified-trials-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2ModifiedTrialLab({model,values,change}:ActivityProps<FP2ModifiedTrialModel>){
  return <ProofLab trial={overlapTrial(model,values)} activity={fp2ModifiedTrialLabs[model]} values={values} change={change}/>;
}
