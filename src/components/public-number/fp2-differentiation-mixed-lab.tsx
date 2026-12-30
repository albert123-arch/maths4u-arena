import type {ActivityProps} from "@/lib/public-activities";
import {diffMixedTrial,fp2DifferentiationMixedLabs,type FP2DifferentiationMixedModel} from "@/lib/public-fp2-differentiation-mixed-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2DifferentiationMixedLab({model,values,change}:ActivityProps<FP2DifferentiationMixedModel>){
  return <ProofLab trial={diffMixedTrial(model,values)} activity={fp2DifferentiationMixedLabs[model]} values={values} change={change}/>;
}
