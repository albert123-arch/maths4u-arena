import type {ActivityProps} from "@/lib/public-activities";
import {angleTrial,fp1SpaceAnglesLabs,type FP1SpaceAnglesModel} from "@/lib/public-fp1-angles-in-space-tools";
import {FurtherSpaceLab} from "./fp1-space-lab";

export default function FP1SpaceAnglesLab({model,values,change}:ActivityProps<FP1SpaceAnglesModel>){
  return <FurtherSpaceLab trial={angleTrial(model,values)} activity={fp1SpaceAnglesLabs[model]} values={values} change={change}/>;
}
