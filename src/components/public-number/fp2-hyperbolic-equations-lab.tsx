import type {ActivityProps} from "@/lib/public-activities";
import {equationsTrial,fp2HyperbolicEquationsLabs,type FP2HyperbolicEquationsModel} from "@/lib/public-fp2-hyperbolic-equations-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2HyperbolicEquationsLab({model,values,change}:ActivityProps<FP2HyperbolicEquationsModel>){
  return <ProofLab trial={equationsTrial(model,values)} activity={fp2HyperbolicEquationsLabs[model]} values={values} change={change}/>;
}
