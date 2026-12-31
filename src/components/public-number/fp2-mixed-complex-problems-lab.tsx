import type {ActivityProps} from "@/lib/public-activities";
import {linkedTrial,fp2LinkedComplexLabs,type FP2LinkedComplexModel} from "@/lib/public-fp2-mixed-complex-problems-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2LinkedComplexLab({model,values,change}:ActivityProps<FP2LinkedComplexModel>){
  return <ProofLab trial={linkedTrial(model,values)} activity={fp2LinkedComplexLabs[model]} values={values} change={change}/>;
}
