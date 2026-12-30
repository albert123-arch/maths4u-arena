import type {ActivityProps} from "@/lib/public-activities";
import {matrixOperationTrial,fp1MatrixOperationsLabs,type FP1MatrixOperationsModel} from "@/lib/public-fp1-matrix-operations-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1MatrixOperationsLab({model,values,change}:ActivityProps<FP1MatrixOperationsModel>){
  return <ProofLab trial={matrixOperationTrial(model,values)} activity={fp1MatrixOperationsLabs[model]} values={values} change={change}/>;
}
