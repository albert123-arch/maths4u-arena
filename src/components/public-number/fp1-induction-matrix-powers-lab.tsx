import type {ActivityProps} from "@/lib/public-activities";
import {matrixTrial,fp1InductionMatricesLabs,type FP1InductionMatricesModel} from "@/lib/public-fp1-induction-matrix-powers-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1InductionMatricesLab({model,values,change}:ActivityProps<FP1InductionMatricesModel>){
  return <ProofLab trial={matrixTrial(model,values)} activity={fp1InductionMatricesLabs[model]} values={values} change={change}/>;
}
