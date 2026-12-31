import type {ActivityProps} from "@/lib/public-activities";
import {parameterTrial,fmImpactParametersLabs,type FMImpactParametersModel} from "@/lib/public-fm-impact-parameters-energy-loss-tools";
import {FMImpactTrack} from "./fm-impact-track";

export default function FMImpactParametersLab({model,values,change}:ActivityProps<FMImpactParametersModel>){
  return <FMImpactTrack key={model} trial={parameterTrial(model,values)} activity={fmImpactParametersLabs[model]}
    values={values} change={change}/>;
}
