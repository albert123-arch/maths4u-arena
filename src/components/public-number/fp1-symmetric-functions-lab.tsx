import type {ActivityProps} from "@/lib/public-activities";
import {symmetricTrial,fp1RootsSymmetricLabs,type FP1RootsSymmetricModel} from "@/lib/public-fp1-symmetric-functions-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RootsSymmetricLab({model,values,change}:ActivityProps<FP1RootsSymmetricModel>){
  return <ProofLab trial={symmetricTrial(model,values)} activity={fp1RootsSymmetricLabs[model]} values={values} change={change}/>;
}
