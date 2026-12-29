import type {ActivityProps} from "@/lib/public-activities";
import {principleTrial,fp1InductionPrincipleLabs,type FP1InductionPrincipleModel} from "@/lib/public-fp1-induction-principle-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1InductionPrincipleLab({model,values,change}:ActivityProps<FP1InductionPrincipleModel>){
  return <ProofLab trial={principleTrial(model,values)} activity={fp1InductionPrincipleLabs[model]} values={values} change={change}/>;
}
