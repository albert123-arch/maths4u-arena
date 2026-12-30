import type {ActivityProps} from "@/lib/public-activities";
import {implicitSecondTrial,fp2ImplicitSecondLabs,type FP2ImplicitSecondModel} from "@/lib/public-fp2-implicit-second-derivatives-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2ImplicitSecondLab({model,values,change}:ActivityProps<FP2ImplicitSecondModel>){
  return <ProofLab trial={implicitSecondTrial(model,values)} activity={fp2ImplicitSecondLabs[model]} values={values} change={change}/>;
}
