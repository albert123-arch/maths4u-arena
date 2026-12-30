import type {ActivityProps} from "@/lib/public-activities";
import {rationalIntroTrial,fp1RationalIntroductionLabs,type FP1RationalIntroductionModel} from "@/lib/public-fp1-rational-functions-introduction-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RationalIntroductionLab({model,values,change}:ActivityProps<FP1RationalIntroductionModel>){
  return <ProofLab trial={rationalIntroTrial(model,values)} activity={fp1RationalIntroductionLabs[model]} values={values} change={change}/>;
}
