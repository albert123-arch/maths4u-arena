import type {ActivityProps} from "@/lib/public-activities";
import {derivativeTrial,fp1InductionDerivativesLabs,type FP1InductionDerivativesModel} from "@/lib/public-fp1-induction-derivatives-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1InductionDerivativesLab({model,values,change}:ActivityProps<FP1InductionDerivativesModel>){
  return <ProofLab trial={derivativeTrial(model,values)} activity={fp1InductionDerivativesLabs[model]} values={values} change={change}/>;
}
