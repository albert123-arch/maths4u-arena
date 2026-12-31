import type {ActivityProps} from "@/lib/public-activities";
import {angleTrial,fp2MultipleAnglesLabs,type FP2MultipleAnglesModel} from "@/lib/public-fp2-multiple-angle-identities-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2MultipleAnglesLab({model,values,change}:ActivityProps<FP2MultipleAnglesModel>){
  return <ProofLab trial={angleTrial(model,values)} activity={fp2MultipleAnglesLabs[model]} values={values} change={change}/>;
}
