import type {ActivityProps} from "@/lib/public-activities";
import {quadraticTrial,fp1RootsQuadraticLabs,type FP1RootsQuadraticModel} from "@/lib/public-fp1-quadratic-roots-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RootsQuadraticLab({model,values,change}:ActivityProps<FP1RootsQuadraticModel>){
  return <ProofLab trial={quadraticTrial(model,values)} activity={fp1RootsQuadraticLabs[model]} values={values} change={change}/>;
}
