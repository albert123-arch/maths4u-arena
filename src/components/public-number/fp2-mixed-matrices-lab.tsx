import type {ActivityProps} from "@/lib/public-activities";
import {matrixProblem,fp2MatrixProblemsLabs,type FP2MatrixProblemsModel} from "@/lib/public-fp2-mixed-matrices-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2MatrixProblemsLab({model,values,change}:ActivityProps<FP2MatrixProblemsModel>){
  return <ProofLab trial={matrixProblem(model,values)} activity={fp2MatrixProblemsLabs[model]} values={values} change={change}/>;
}
