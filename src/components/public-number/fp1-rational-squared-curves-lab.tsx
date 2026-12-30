import type {ActivityProps} from "@/lib/public-activities";
import {squaredTrial,fp1RationalSquaredLabs,type FP1RationalSquaredModel} from "@/lib/public-fp1-rational-squared-curves-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RationalSquaredLab({model,values,change}:ActivityProps<FP1RationalSquaredModel>){
  return <ProofLab trial={squaredTrial(model,values)} activity={fp1RationalSquaredLabs[model]} values={values} change={change}/>;
}
