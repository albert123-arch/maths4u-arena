import type {ActivityProps} from "@/lib/public-activities";
import {ratioTrial,fp2FirstSubstitutionLabs,type FP2FirstSubstitutionModel} from "@/lib/public-fp2-first-order-substitutions-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2FirstSubstitutionLab({model,values,change}:ActivityProps<FP2FirstSubstitutionModel>){
  return <ProofLab trial={ratioTrial(model,values)} activity={fp2FirstSubstitutionLabs[model]} values={values} change={change}/>;
}
