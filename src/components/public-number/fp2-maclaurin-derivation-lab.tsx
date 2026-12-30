import type {ActivityProps} from "@/lib/public-activities";
import {maclaurinTrial,fp2MaclaurinDerivationLabs,type FP2MaclaurinDerivationModel} from "@/lib/public-fp2-maclaurin-derivation-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2MaclaurinDerivationLab({model,values,change}:ActivityProps<FP2MaclaurinDerivationModel>){
  return <ProofLab trial={maclaurinTrial(model,values)} activity={fp2MaclaurinDerivationLabs[model]} values={values} change={change}/>;
}
