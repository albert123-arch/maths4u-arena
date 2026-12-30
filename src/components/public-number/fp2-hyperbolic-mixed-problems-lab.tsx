import type {ActivityProps} from "@/lib/public-activities";
import {mixedHyperbolicTrial,fp2HyperbolicMixedLabs,type FP2HyperbolicMixedModel} from "@/lib/public-fp2-hyperbolic-mixed-problems-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2HyperbolicMixedLab({model,values,change}:ActivityProps<FP2HyperbolicMixedModel>){
  return <ProofLab trial={mixedHyperbolicTrial(model,values)} activity={fp2HyperbolicMixedLabs[model]} values={values} change={change}/>;
}
