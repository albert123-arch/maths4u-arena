import type {ActivityProps} from "@/lib/public-activities";
import {consistencyTrial,fp2SystemGeometryLabs,type FP2SystemGeometryModel} from "@/lib/public-fp2-consistency-and-geometry-tools";
import {FurtherSpaceLab} from "./fp1-space-lab";

export default function FP2SystemGeometryLab({model,values,change}:ActivityProps<FP2SystemGeometryModel>){
  return <FurtherSpaceLab trial={consistencyTrial(model,values)} activity={fp2SystemGeometryLabs[model]} values={values} change={change}/>;
}
