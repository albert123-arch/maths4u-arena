import type {ActivityProps} from "@/lib/public-activities";
import {mixedMatrixTrial,fp1MixedMatricesLabs,type FP1MixedMatricesModel} from "@/lib/public-fp1-matrix-mixed-problems-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1MixedMatricesLab({model,values,change}:ActivityProps<FP1MixedMatricesModel>){
  return <ProofLab trial={mixedMatrixTrial(model,values)} activity={fp1MixedMatricesLabs[model]} values={values} change={change}/>;
}
