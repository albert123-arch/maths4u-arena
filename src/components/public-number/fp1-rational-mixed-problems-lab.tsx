import type {ActivityProps} from "@/lib/public-activities";
import {rationalMixedTrial,fp1RationalMixedLabs,type FP1RationalMixedModel} from "@/lib/public-fp1-rational-mixed-problems-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RationalMixedLab({model,values,change}:ActivityProps<FP1RationalMixedModel>){
  return <ProofLab trial={rationalMixedTrial(model,values)} activity={fp1RationalMixedLabs[model]} values={values} change={change}/>;
}
