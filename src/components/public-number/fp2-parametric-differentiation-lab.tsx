import type {ActivityProps} from "@/lib/public-activities";
import {parametricTrial,fp2ParametricDerivativesLabs,type FP2ParametricDerivativesModel} from "@/lib/public-fp2-parametric-differentiation-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2ParametricDerivativesLab({model,values,change}:ActivityProps<FP2ParametricDerivativesModel>){
  return <ProofLab trial={parametricTrial(model,values)} activity={fp2ParametricDerivativesLabs[model]} values={values} change={change}/>;
}
