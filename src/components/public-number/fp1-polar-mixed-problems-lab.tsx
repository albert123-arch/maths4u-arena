import type {ActivityProps} from "@/lib/public-activities";
import {polarMixedTrial,fp1PolarMixedLabs,type FP1PolarMixedModel} from "@/lib/public-fp1-polar-mixed-problems-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1PolarMixedLab({model,values,change}:ActivityProps<FP1PolarMixedModel>){
  return <ProofLab trial={polarMixedTrial(model,values)} activity={fp1PolarMixedLabs[model]} values={values} change={change}/>;
}
