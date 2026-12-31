import type {ActivityProps} from "@/lib/public-activities";
import {restitutionTrial,fmDirectImpactsLabs,type FMDirectImpactsModel} from "@/lib/public-fm-restitution-and-direct-impacts-tools";
import {FMImpactTrack} from "./fm-impact-track";

export default function FMDirectImpactsLab({model,values,change}:ActivityProps<FMDirectImpactsModel>){
  return <FMImpactTrack key={model} trial={restitutionTrial(model,values)} activity={fmDirectImpactsLabs[model]}
    values={values} change={change}/>;
}
