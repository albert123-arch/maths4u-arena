import type {ActivityProps} from "@/lib/public-activities";
import {finiteTrial,fp2FiniteComplexSumsLabs,type FP2FiniteComplexSumsModel} from "@/lib/public-fp2-finite-complex-summations-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2FiniteComplexSumsLab({model,values,change}:ActivityProps<FP2FiniteComplexSumsModel>){
  return <ProofLab trial={finiteTrial(model,values)} activity={fp2FiniteComplexSumsLabs[model]} values={values} change={change}/>;
}
