import type {ActivityProps} from "@/lib/public-activities";
import {compositionTrial,fp1CompositionsLabs,type FP1CompositionsModel} from "@/lib/public-fp1-combined-inverse-transformations-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1CompositionsLab({model,values,change}:ActivityProps<FP1CompositionsModel>){
  return <ProofLab trial={compositionTrial(model,values)} activity={fp1CompositionsLabs[model]} values={values} change={change}/>;
}
