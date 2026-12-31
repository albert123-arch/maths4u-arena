import type {ActivityProps} from "@/lib/public-activities";
import {factorTrial,fp2IntegratingFactorsLabs,type FP2IntegratingFactorsModel} from "@/lib/public-fp2-integrating-factors-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2IntegratingFactorsLab({model,values,change}:ActivityProps<FP2IntegratingFactorsModel>){
  return <ProofLab trial={factorTrial(model,values)} activity={fp2IntegratingFactorsLabs[model]} values={values} change={change}/>;
}
