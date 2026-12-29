import type {ActivityProps} from "@/lib/public-activities";
import {advancedTrial,fp1SeriesAdvancedDifferencesLabs,type FP1SeriesAdvancedDifferencesModel} from "@/lib/public-fp1-advanced-method-of-differences-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1SeriesAdvancedDifferencesLab({model,values,change}:ActivityProps<FP1SeriesAdvancedDifferencesModel>){
  return <ProofLab trial={advancedTrial(model,values)} activity={fp1SeriesAdvancedDifferencesLabs[model]} values={values} change={change}/>;
}
