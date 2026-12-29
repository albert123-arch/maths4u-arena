import type {ActivityProps} from "@/lib/public-activities";
import {pieceTransformTrial,fsPiecewiseTransformLabs,type FSPiecewiseTransformModel} from "@/lib/public-fs-piecewise-transformations-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSPiecewiseTransformLab({model,values,change}:ActivityProps<FSPiecewiseTransformModel>){
  return <StatisticsLab trial={pieceTransformTrial(model,values)} activity={fsPiecewiseTransformLabs[model]} values={values} change={change}/>;
}
