import type {ActivityProps} from "@/lib/public-activities";
import {infiniteTrial,fp2InfiniteComplexSumsLabs,type FP2InfiniteComplexSumsModel} from "@/lib/public-fp2-infinite-complex-summations-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2InfiniteComplexSumsLab({model,values,change}:ActivityProps<FP2InfiniteComplexSumsModel>){
  return <ProofLab trial={infiniteTrial(model,values)} activity={fp2InfiniteComplexSumsLabs[model]} values={values} change={change}/>;
}
