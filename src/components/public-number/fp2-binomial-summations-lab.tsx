import type {ActivityProps} from "@/lib/public-activities";
import {binomialTrial,fp2BinomialSumsLabs,type FP2BinomialSumsModel} from "@/lib/public-fp2-binomial-summations-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2BinomialSumsLab({model,values,change}:ActivityProps<FP2BinomialSumsModel>){
  return <ProofLab trial={binomialTrial(model,values)} activity={fp2BinomialSumsLabs[model]} values={values} change={change}/>;
}
