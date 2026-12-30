import type {ActivityProps} from "@/lib/public-activities";
import {identityTrial,fp2HyperbolicIdentitiesLabs,type FP2HyperbolicIdentitiesModel} from "@/lib/public-fp2-hyperbolic-identities-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2HyperbolicIdentitiesLab({model,values,change}:ActivityProps<FP2HyperbolicIdentitiesModel>){
  return <ProofLab trial={identityTrial(model,values)} activity={fp2HyperbolicIdentitiesLabs[model]} values={values} change={change}/>;
}
