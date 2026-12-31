import type {ActivityProps} from "@/lib/public-activities";
import {independentTrial,fp2IndependentChangeLabs,type FP2IndependentChangeModel} from "@/lib/public-fp2-change-independent-variable-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2IndependentChangeLab({model,values,change}:ActivityProps<FP2IndependentChangeModel>){
  return <ProofLab trial={independentTrial(model,values)} activity={fp2IndependentChangeLabs[model]} values={values} change={change}/>;
}
