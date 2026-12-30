import type {ActivityProps} from "@/lib/public-activities";
import {linearCurveTrial,fp1RationalLinearLabs,type FP1RationalLinearModel} from "@/lib/public-fp1-curves-linear-denominators-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RationalLinearLab({model,values,change}:ActivityProps<FP1RationalLinearModel>){
  return <ProofLab trial={linearCurveTrial(model,values)} activity={fp1RationalLinearLabs[model]} values={values} change={change}/>;
}
