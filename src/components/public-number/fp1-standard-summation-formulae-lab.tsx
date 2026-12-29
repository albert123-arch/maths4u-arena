import type {ActivityProps} from "@/lib/public-activities";
import {powerSumTrial,fp1SeriesPowerSumsLabs,type FP1SeriesPowerSumsModel} from "@/lib/public-fp1-standard-summation-formulae-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1SeriesPowerSumsLab({model,values,change}:ActivityProps<FP1SeriesPowerSumsModel>){
  return <ProofLab trial={powerSumTrial(model,values)} activity={fp1SeriesPowerSumsLabs[model]} values={values} change={change}/>;
}
