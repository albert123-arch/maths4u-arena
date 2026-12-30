import type {ActivityProps} from "@/lib/public-activities";
import {hyperIntegralTrial,fp2HyperbolicIntegrationLabs,type FP2HyperbolicIntegrationModel} from "@/lib/public-fp2-hyperbolic-integration-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2HyperbolicIntegrationLab({model,values,change}:ActivityProps<FP2HyperbolicIntegrationModel>){
  return <ProofLab trial={hyperIntegralTrial(model,values)} activity={fp2HyperbolicIntegrationLabs[model]} values={values} change={change}/>;
}
