import type {ActivityProps} from "@/lib/public-activities";
import {seriesMixedTrial,fp1SeriesMixedLabs,type FP1SeriesMixedModel} from "@/lib/public-fp1-summation-mixed-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1SeriesMixedLab({model,values,change}:ActivityProps<FP1SeriesMixedModel>){
  return <ProofLab trial={seriesMixedTrial(model,values)} activity={fp1SeriesMixedLabs[model]} values={values} change={change}/>;
}
