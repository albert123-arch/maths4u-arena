import type {ActivityProps} from "@/lib/public-activities";
import {positionTrial,m1PositionGraphsLabs,type M1PositionGraphsModel} from "@/lib/public-m1-position-time-graphs-tools";
import {MotionPlot} from "./m1-motion-plot";

export default function M1PositionGraphsLab({model,values,change}:ActivityProps<M1PositionGraphsModel>){
  return <MotionPlot key={model} activity={m1PositionGraphsLabs[model]} trial={positionTrial(model,values)}
    values={values} change={change}/>;
}
