import type {ActivityProps} from "@/lib/public-activities";
import {planeMapTrial,fp1PlaneMapsLabs,type FP1PlaneMapsModel} from "@/lib/public-fp1-rotations-reflections-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1PlaneMapsLab({model,values,change}:ActivityProps<FP1PlaneMapsModel>){
  return <ProofLab trial={planeMapTrial(model,values)} activity={fp1PlaneMapsLabs[model]} values={values} change={change}/>;
}
