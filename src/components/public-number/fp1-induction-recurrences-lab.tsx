import type {ActivityProps} from "@/lib/public-activities";
import {recurrenceTrial,fp1InductionRecurrencesLabs,type FP1InductionRecurrencesModel} from "@/lib/public-fp1-induction-recurrences-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1InductionRecurrencesLab({model,values,change}:ActivityProps<FP1InductionRecurrencesModel>){
  return <ProofLab trial={recurrenceTrial(model,values)} activity={fp1InductionRecurrencesLabs[model]} values={values} change={change}/>;
}
