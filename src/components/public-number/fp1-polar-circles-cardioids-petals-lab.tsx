import type {ActivityProps} from "@/lib/public-activities";
import {polarFamilyTrial,fp1PolarFamiliesLabs,type FP1PolarFamiliesModel} from "@/lib/public-fp1-polar-circles-cardioids-petals-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1PolarFamiliesLab({model,values,change}:ActivityProps<FP1PolarFamiliesModel>){
  return <ProofLab trial={polarFamilyTrial(model,values)} activity={fp1PolarFamiliesLabs[model]} values={values} change={change}/>;
}
