import type {ActivityProps} from "@/lib/public-activities";
import {differenceTrial,fp1SeriesDifferencesLabs,type FP1SeriesDifferencesModel} from "@/lib/public-fp1-method-of-differences-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1SeriesDifferencesLab({model,values,change}:ActivityProps<FP1SeriesDifferencesModel>){
  return <ProofLab trial={differenceTrial(model,values)} activity={fp1SeriesDifferencesLabs[model]} values={values} change={change}/>;
}
