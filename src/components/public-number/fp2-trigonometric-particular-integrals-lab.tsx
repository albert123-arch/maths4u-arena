import type {ActivityProps} from "@/lib/public-activities";
import {waveTrial,fp2TrigonometricPILabs,type FP2TrigonometricPIModel} from "@/lib/public-fp2-trigonometric-particular-integrals-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2TrigonometricPILab({model,values,change}:ActivityProps<FP2TrigonometricPIModel>){
  return <ProofLab trial={waveTrial(model,values)} activity={fp2TrigonometricPILabs[model]} values={values} change={change}/>;
}
