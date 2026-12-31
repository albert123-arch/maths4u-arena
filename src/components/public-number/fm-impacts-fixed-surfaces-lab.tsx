import type {ActivityProps} from "@/lib/public-activities";
import {surfaceTrial,fmFixedSurfaceLabs,type FMFixedSurfaceModel} from "@/lib/public-fm-impacts-fixed-surfaces-tools";
import {FMContactLab} from "./fm-contact-lab";

export default function FMFixedSurfaceLab({model,values,change}:ActivityProps<FMFixedSurfaceModel>){
  return <FMContactLab key={model} trial={surfaceTrial(model,values)} activity={fmFixedSurfaceLabs[model]}
    values={values} change={change}/>;
}
