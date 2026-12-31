import type {ActivityProps} from "@/lib/public-activities";
import {dependentTrial,fp2DependentChangeLabs,type FP2DependentChangeModel} from "@/lib/public-fp2-change-dependent-variable-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2DependentChangeLab({model,values,change}:ActivityProps<FP2DependentChangeModel>){
  return <ProofLab trial={dependentTrial(model,values)} activity={fp2DependentChangeLabs[model]} values={values} change={change}/>;
}
