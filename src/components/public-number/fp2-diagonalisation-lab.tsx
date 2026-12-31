import type {ActivityProps} from "@/lib/public-activities";
import {diagonalTrial,fp2DiagonalisationLabs,type FP2DiagonalisationModel} from "@/lib/public-fp2-diagonalisation-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2DiagonalisationLab({model,values,change}:ActivityProps<FP2DiagonalisationModel>){
  return <ProofLab trial={diagonalTrial(model,values)} activity={fp2DiagonalisationLabs[model]} values={values} change={change}/>;
}
