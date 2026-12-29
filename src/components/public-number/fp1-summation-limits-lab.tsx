import type {ActivityProps} from "@/lib/public-activities";
import {limitTrial,fp1SeriesLimitsLabs,type FP1SeriesLimitsModel} from "@/lib/public-fp1-summation-limits-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1SeriesLimitsLab({model,values,change}:ActivityProps<FP1SeriesLimitsModel>){
  return <ProofLab trial={limitTrial(model,values)} activity={fp1SeriesLimitsLabs[model]} values={values} change={change}/>;
}
