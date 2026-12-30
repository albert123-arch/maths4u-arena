import type {ActivityProps} from "@/lib/public-activities";
import {expansionTrial,fp2StandardExpansionsLabs,type FP2StandardExpansionsModel} from "@/lib/public-fp2-standard-expansions-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2StandardExpansionsLab({model,values,change}:ActivityProps<FP2StandardExpansionsModel>){
  return <ProofLab trial={expansionTrial(model,values)} activity={fp2StandardExpansionsLabs[model]} values={values} change={change}/>;
}
