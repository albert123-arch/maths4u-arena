import type {ActivityProps} from "@/lib/public-activities";
import {cayleyTrial,fp2CayleyHamiltonLabs,type FP2CayleyHamiltonModel} from "@/lib/public-fp2-cayley-hamilton-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2CayleyHamiltonLab({model,values,change}:ActivityProps<FP2CayleyHamiltonModel>){
  return <ProofLab trial={cayleyTrial(model,values)} activity={fp2CayleyHamiltonLabs[model]} values={values} change={change}/>;
}
