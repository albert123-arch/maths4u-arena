import type {ActivityProps} from "@/lib/public-activities";
import {advancedTrial,fmAdvancedObliqueLabs,type FMAdvancedObliqueModel} from "@/lib/public-fm-advanced-oblique-impacts-tools";
import {FMContactLab} from "./fm-contact-lab";

export default function FMAdvancedObliqueLab({model,values,change}:ActivityProps<FMAdvancedObliqueModel>){
  return <FMContactLab key={model} trial={advancedTrial(model,values)} activity={fmAdvancedObliqueLabs[model]}
    values={values} change={change}/>;
}
