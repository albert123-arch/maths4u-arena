import type {ActivityProps} from "@/lib/public-activities";
import {diagonalPowerTrial,fp2DiagonalPowersLabs,type FP2DiagonalPowersModel} from "@/lib/public-fp2-powers-by-diagonalisation-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2DiagonalPowersLab({model,values,change}:ActivityProps<FP2DiagonalPowersModel>){
  return <ProofLab trial={diagonalPowerTrial(model,values)} activity={fp2DiagonalPowersLabs[model]} values={values} change={change}/>;
}
