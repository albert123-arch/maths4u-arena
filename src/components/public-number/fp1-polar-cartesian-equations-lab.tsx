import type {ActivityProps} from "@/lib/public-activities";
import {polarEquationTrial,fp1PolarEquationsLabs,type FP1PolarEquationsModel} from "@/lib/public-fp1-polar-cartesian-equations-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1PolarEquationsLab({model,values,change}:ActivityProps<FP1PolarEquationsModel>){
  return <ProofLab trial={polarEquationTrial(model,values)} activity={fp1PolarEquationsLabs[model]} values={values} change={change}/>;
}
