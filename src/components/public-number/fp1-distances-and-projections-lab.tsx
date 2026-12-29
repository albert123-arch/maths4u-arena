import type {ActivityProps} from "@/lib/public-activities";
import {projectionTrial,fp1ProjectionFeetLabs,type FP1ProjectionFeetModel} from "@/lib/public-fp1-distances-and-projections-tools";
import {FurtherSpaceLab} from "./fp1-space-lab";

export default function FP1ProjectionFeetLab({model,values,change}:ActivityProps<FP1ProjectionFeetModel>){
  return <FurtherSpaceLab trial={projectionTrial(model,values)} activity={fp1ProjectionFeetLabs[model]} values={values} change={change}/>;
}
