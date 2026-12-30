import type {ActivityProps} from "@/lib/public-activities";
import {cartesianArcTrial,fp2CartesianArcLengthLabs,type FP2CartesianArcLengthModel} from "@/lib/public-fp2-cartesian-arc-length-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2CartesianArcLengthLab({model,values,change}:ActivityProps<FP2CartesianArcLengthModel>){
  return <ProofLab trial={cartesianArcTrial(model,values)} activity={fp2CartesianArcLengthLabs[model]} values={values} change={change}/>;
}
