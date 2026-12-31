import type {ActivityProps} from "@/lib/public-activities";
import {mixedEquationTrial,fp2MixedEquationsLabs,type FP2MixedEquationsModel} from "@/lib/public-fp2-mixed-differential-equations-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2MixedEquationsLab({model,values,change}:ActivityProps<FP2MixedEquationsModel>){
  return <ProofLab trial={mixedEquationTrial(model,values)} activity={fp2MixedEquationsLabs[model]} values={values} change={change}/>;
}
