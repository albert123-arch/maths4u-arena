import type {ActivityProps} from "@/lib/public-activities";
import {inverseTrial,fp1InverseMatricesLabs,type FP1InverseMatricesModel} from "@/lib/public-fp1-inverse-matrices-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1InverseMatricesLab({model,values,change}:ActivityProps<FP1InverseMatricesModel>){
  return <ProofLab trial={inverseTrial(model,values)} activity={fp1InverseMatricesLabs[model]} values={values} change={change}/>;
}
