import type {ActivityProps} from "@/lib/public-activities";
import {parametricArcTrial,fp2ParametricPolarArcLengthLabs,type FP2ParametricPolarArcLengthModel} from "@/lib/public-fp2-parametric-and-polar-arc-length-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2ParametricPolarArcLengthLab({model,values,change}:ActivityProps<FP2ParametricPolarArcLengthModel>){
  return <ProofLab trial={parametricArcTrial(model,values)} activity={fp2ParametricPolarArcLengthLabs[model]} values={values} change={change}/>;
}
