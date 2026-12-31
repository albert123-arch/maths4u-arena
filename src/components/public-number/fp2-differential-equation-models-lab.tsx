import type {ActivityProps} from "@/lib/public-activities";
import {timeModelTrial,fp2EquationModelsLabs,type FP2EquationModelsModel} from "@/lib/public-fp2-differential-equation-models-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2EquationModelsLab({model,values,change}:ActivityProps<FP2EquationModelsModel>){
  return <ProofLab trial={timeModelTrial(model,values)} activity={fp2EquationModelsLabs[model]} values={values} change={change}/>;
}
