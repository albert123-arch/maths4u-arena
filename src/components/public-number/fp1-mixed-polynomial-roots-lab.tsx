import type {ActivityProps} from "@/lib/public-activities";
import {mixedTrial,fp1RootsMixedLabs,type FP1RootsMixedModel} from "@/lib/public-fp1-mixed-polynomial-roots-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RootsMixedLab({model,values,change}:ActivityProps<FP1RootsMixedModel>){
  return <ProofLab trial={mixedTrial(model,values)} activity={fp1RootsMixedLabs[model]} values={values} change={change}/>;
}
