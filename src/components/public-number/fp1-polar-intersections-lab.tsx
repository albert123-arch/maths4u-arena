import type {ActivityProps} from "@/lib/public-activities";
import {polarMeetTrial,fp1PolarIntersectionsLabs,type FP1PolarIntersectionsModel} from "@/lib/public-fp1-polar-intersections-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1PolarIntersectionsLab({model,values,change}:ActivityProps<FP1PolarIntersectionsModel>){
  return <ProofLab trial={polarMeetTrial(model,values)} activity={fp1PolarIntersectionsLabs[model]} values={values} change={change}/>;
}
