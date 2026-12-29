import type {ActivityProps} from "@/lib/public-activities";
import {variableTrial,m1VariableAccelerationLabs,type M1VariableAccelerationModel} from "@/lib/public-m1-variable-acceleration-tools";
import {MotionPlot} from "./m1-motion-plot";

export default function M1VariableAccelerationLab({model,values,change}:ActivityProps<M1VariableAccelerationModel>){
  return <MotionPlot key={model} activity={m1VariableAccelerationLabs[model]} trial={variableTrial(model,values)}
    values={values} change={change}/>;
}
