import type {ActivityProps} from "@/lib/public-activities";
import {definitionTrial,fp2HyperbolicDefinitionsLabs,type FP2HyperbolicDefinitionsModel} from "@/lib/public-fp2-exponential-definitions-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2HyperbolicDefinitionsLab({model,values,change}:ActivityProps<FP2HyperbolicDefinitionsModel>){
  return <ProofLab trial={definitionTrial(model,values)} activity={fp2HyperbolicDefinitionsLabs[model]} values={values} change={change}/>;
}
