import type {ActivityProps} from "@/lib/public-activities";
import {scaleShearTrial,fp1StretchesShearsLabs,type FP1StretchesShearsModel} from "@/lib/public-fp1-stretches-shears-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1StretchesShearsLab({model,values,change}:ActivityProps<FP1StretchesShearsModel>){
  return <ProofLab trial={scaleShearTrial(model,values)} activity={fp1StretchesShearsLabs[model]} values={values} change={change}/>;
}
