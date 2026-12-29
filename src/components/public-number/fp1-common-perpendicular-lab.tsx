import type {ActivityProps} from "@/lib/public-activities";
import {perpendicularTrial,fp1CommonPerpendicularLabs,type FP1CommonPerpendicularModel} from "@/lib/public-fp1-common-perpendicular-tools";
import {FurtherSpaceLab} from "./fp1-space-lab";

export default function FP1CommonPerpendicularLab({model,values,change}:ActivityProps<FP1CommonPerpendicularModel>){
  return <FurtherSpaceLab trial={perpendicularTrial(model,values)} activity={fp1CommonPerpendicularLabs[model]} values={values} change={change}/>;
}
