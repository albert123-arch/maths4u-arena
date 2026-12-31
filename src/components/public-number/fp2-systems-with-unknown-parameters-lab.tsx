import type {ActivityProps} from "@/lib/public-activities";
import {parameterTrial,fp2ParameterSystemsLabs,type FP2ParameterSystemsModel} from "@/lib/public-fp2-systems-with-unknown-parameters-tools";
import {FurtherSpaceLab} from "./fp1-space-lab";

export default function FP2ParameterSystemsLab({model,values,change}:ActivityProps<FP2ParameterSystemsModel>){
  return <FurtherSpaceLab trial={parameterTrial(model,values)} activity={fp2ParameterSystemsLabs[model]} values={values} change={change}/>;
}
