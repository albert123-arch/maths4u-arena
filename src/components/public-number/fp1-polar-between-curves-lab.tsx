import type {ActivityProps} from "@/lib/public-activities";
import {polarBetweenTrial,fp1PolarBetweenLabs,type FP1PolarBetweenModel} from "@/lib/public-fp1-polar-between-curves-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1PolarBetweenLab({model,values,change}:ActivityProps<FP1PolarBetweenModel>){
  return <ProofLab trial={polarBetweenTrial(model,values)} activity={fp1PolarBetweenLabs[model]} values={values} change={change}/>;
}
