import type {ActivityProps} from "@/lib/public-activities";
import {fractionTrial,fp1RootsFractionalLabs,type FP1RootsFractionalModel} from "@/lib/public-fp1-reciprocal-fractional-roots-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RootsFractionalLab({model,values,change}:ActivityProps<FP1RootsFractionalModel>){
  return <ProofLab trial={fractionTrial(model,values)} activity={fp1RootsFractionalLabs[model]} values={values} change={change}/>;
}
