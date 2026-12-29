import type {ActivityProps} from "@/lib/public-activities";
import {skewTrial,fp1SkewDistanceLabs,type FP1SkewDistanceModel} from "@/lib/public-fp1-skew-line-distance-tools";
import {FurtherSpaceLab} from "./fp1-space-lab";

export default function FP1SkewDistanceLab({model,values,change}:ActivityProps<FP1SkewDistanceModel>){
  return <FurtherSpaceLab trial={skewTrial(model,values)} activity={fp1SkewDistanceLabs[model]} values={values} change={change}/>;
}
