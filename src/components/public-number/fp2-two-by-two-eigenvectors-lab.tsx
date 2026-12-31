import type {ActivityProps} from "@/lib/public-activities";
import {pairTrial,fp2EigenPairsLabs,type FP2EigenPairsModel} from "@/lib/public-fp2-two-by-two-eigenvectors-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2EigenPairsLab({model,values,change}:ActivityProps<FP2EigenPairsModel>){
  return <ProofLab trial={pairTrial(model,values)} activity={fp2EigenPairsLabs[model]} values={values} change={change}/>;
}
