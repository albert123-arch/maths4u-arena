import type {ActivityProps} from "@/lib/public-activities";
import {spheresTrial,fmSphereImpactsLabs,type FMSphereImpactsModel} from "@/lib/public-fm-oblique-sphere-impacts-tools";
import {FMContactLab} from "./fm-contact-lab";

export default function FMSphereImpactsLab({model,values,change}:ActivityProps<FMSphereImpactsModel>){
  return <FMContactLab key={model} trial={spheresTrial(model,values)} activity={fmSphereImpactsLabs[model]}
    values={values} change={change}/>;
}
