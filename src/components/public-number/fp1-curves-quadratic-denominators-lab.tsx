import type {ActivityProps} from "@/lib/public-activities";
import {quadraticCurveTrial,fp1RationalQuadraticLabs,type FP1RationalQuadraticModel} from "@/lib/public-fp1-curves-quadratic-denominators-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RationalQuadraticLab({model,values,change}:ActivityProps<FP1RationalQuadraticModel>){
  return <ProofLab trial={quadraticCurveTrial(model,values)} activity={fp1RationalQuadraticLabs[model]} values={values} change={change}/>;
}
