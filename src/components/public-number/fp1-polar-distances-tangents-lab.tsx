import type {ActivityProps} from "@/lib/public-activities";
import {polarExtremaTrial,fp1PolarExtremaLabs,type FP1PolarExtremaModel} from "@/lib/public-fp1-polar-distances-tangents-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1PolarExtremaLab({model,values,change}:ActivityProps<FP1PolarExtremaModel>){
  return <ProofLab trial={polarExtremaTrial(model,values)} activity={fp1PolarExtremaLabs[model]} values={values} change={change}/>;
}
