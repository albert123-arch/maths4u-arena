import type {ActivityProps} from "@/lib/public-activities";
import {polarCoordinatesTrial,fp1PolarCoordinatesLabs,type FP1PolarCoordinatesModel} from "@/lib/public-fp1-polar-coordinate-system-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1PolarCoordinatesLab({model,values,change}:ActivityProps<FP1PolarCoordinatesModel>){
  return <ProofLab trial={polarCoordinatesTrial(model,values)} activity={fp1PolarCoordinatesLabs[model]} values={values} change={change}/>;
}
