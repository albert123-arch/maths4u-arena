import type {ActivityProps} from "@/lib/public-activities";
import {patternTrial,fp1SeriesPatternsLabs,type FP1SeriesPatternsModel} from "@/lib/public-fp1-summation-patterns-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1SeriesPatternsLab({model,values,change}:ActivityProps<FP1SeriesPatternsModel>){
  return <ProofLab trial={patternTrial(model,values)} activity={fp1SeriesPatternsLabs[model]} values={values} change={change}/>;
}
