import type {ActivityProps} from "@/lib/public-activities";
import {planeTrial,fp1PlaneEquationsLabs,type FP1PlaneEquationsModel} from "@/lib/public-fp1-equations-of-planes-tools";
import {FurtherSpaceLab} from "./fp1-space-lab";

export default function FP1PlaneEquationsLab({model,values,change}:ActivityProps<FP1PlaneEquationsModel>){
  return <FurtherSpaceLab trial={planeTrial(model,values)} activity={fp1PlaneEquationsLabs[model]} values={values} change={change}/>;
}
