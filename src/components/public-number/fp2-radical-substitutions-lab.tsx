import type {ActivityProps} from "@/lib/public-activities";
import {radicalTrial,fp2RadicalSubstitutionsLabs,type FP2RadicalSubstitutionsModel} from "@/lib/public-fp2-radical-substitutions-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2RadicalSubstitutionsLab({model,values,change}:ActivityProps<FP2RadicalSubstitutionsModel>){
  return <ProofLab trial={radicalTrial(model,values)} activity={fp2RadicalSubstitutionsLabs[model]} values={values} change={change}/>;
}
