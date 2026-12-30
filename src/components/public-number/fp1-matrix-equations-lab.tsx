import type {ActivityProps} from "@/lib/public-activities";
import {matrixEquationTrial,fp1MatrixEquationsLabs,type FP1MatrixEquationsModel} from "@/lib/public-fp1-matrix-equations-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1MatrixEquationsLab({model,values,change}:ActivityProps<FP1MatrixEquationsModel>){
  return <ProofLab trial={matrixEquationTrial(model,values)} activity={fp1MatrixEquationsLabs[model]} values={values} change={change}/>;
}
