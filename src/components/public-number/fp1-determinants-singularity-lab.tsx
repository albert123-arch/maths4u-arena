import type {ActivityProps} from "@/lib/public-activities";
import {determinantTrial,fp1DeterminantsLabs,type FP1DeterminantsModel} from "@/lib/public-fp1-determinants-singularity-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1DeterminantsLab({model,values,change}:ActivityProps<FP1DeterminantsModel>){
  return <ProofLab trial={determinantTrial(model,values)} activity={fp1DeterminantsLabs[model]} values={values} change={change}/>;
}
