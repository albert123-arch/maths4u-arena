import type {ActivityProps} from "@/lib/public-activities";
import {logarithmTrial,fp2HyperbolicLogarithmsLabs,type FP2HyperbolicLogarithmsModel} from "@/lib/public-fp2-inverse-hyperbolic-logarithms-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2HyperbolicLogarithmsLab({model,values,change}:ActivityProps<FP2HyperbolicLogarithmsModel>){
  return <ProofLab trial={logarithmTrial(model,values)} activity={fp2HyperbolicLogarithmsLabs[model]} values={values} change={change}/>;
}
