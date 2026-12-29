import type {ActivityProps} from "@/lib/public-activities";
import {spaceLineTrial,fp1SpaceLinesLabs,type FP1SpaceLinesModel} from "@/lib/public-fp1-lines-in-space-tools";
import {FurtherSpaceLab} from "./fp1-space-lab";

export default function FP1SpaceLinesLab({model,values,change}:ActivityProps<FP1SpaceLinesModel>){
  return <FurtherSpaceLab trial={spaceLineTrial(model,values)} activity={fp1SpaceLinesLabs[model]} values={values} change={change}/>;
}
