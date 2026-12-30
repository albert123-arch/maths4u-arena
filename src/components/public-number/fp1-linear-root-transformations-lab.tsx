import type {ActivityProps} from "@/lib/public-activities";
import {linearTrial,fp1RootsLinearLabs,type FP1RootsLinearModel} from "@/lib/public-fp1-linear-root-transformations-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RootsLinearLab({model,values,change}:ActivityProps<FP1RootsLinearModel>){
  return <ProofLab trial={linearTrial(model,values)} activity={fp1RootsLinearLabs[model]} values={values} change={change}/>;
}
