import type {ActivityProps} from "@/lib/public-activities";
import {systemTrial,fp2MatrixSystemsLabs,type FP2MatrixSystemsModel} from "@/lib/public-fp2-matrix-equations-and-systems-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2MatrixSystemsLab({model,values,change}:ActivityProps<FP2MatrixSystemsModel>){
  return <ProofLab trial={systemTrial(model,values)} activity={fp2MatrixSystemsLabs[model]} values={values} change={change}/>;
}
