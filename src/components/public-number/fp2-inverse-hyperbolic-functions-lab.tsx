import type {ActivityProps} from "@/lib/public-activities";
import {inverseTrial,fp2HyperbolicInverseLabs,type FP2HyperbolicInverseModel} from "@/lib/public-fp2-inverse-hyperbolic-functions-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2HyperbolicInverseLab({model,values,change}:ActivityProps<FP2HyperbolicInverseModel>){
  return <ProofLab trial={inverseTrial(model,values)} activity={fp2HyperbolicInverseLabs[model]} values={values} change={change}/>;
}
