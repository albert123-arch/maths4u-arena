import type {ActivityProps} from "@/lib/public-activities";
import {intersectionTrial,fp1IntersectionsLabs,type FP1IntersectionsModel} from "@/lib/public-fp1-line-plane-intersections-tools";
import {FurtherSpaceLab} from "./fp1-space-lab";

export default function FP1IntersectionsLab({model,values,change}:ActivityProps<FP1IntersectionsModel>){
  return <FurtherSpaceLab trial={intersectionTrial(model,values)} activity={fp1IntersectionsLabs[model]} values={values} change={change}/>;
}
