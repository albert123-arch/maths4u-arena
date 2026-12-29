import type {ActivityProps} from "@/lib/public-activities";
import {boundsTrial,fp1InductionBoundsLabs,type FP1InductionBoundsModel} from "@/lib/public-fp1-induction-bounds-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1InductionBoundsLab({model,values,change}:ActivityProps<FP1InductionBoundsModel>){
  return <ProofLab trial={boundsTrial(model,values)} activity={fp1InductionBoundsLabs[model]} values={values} change={change}/>;
}
