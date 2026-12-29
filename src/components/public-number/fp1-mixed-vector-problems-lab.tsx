import type {ActivityProps} from "@/lib/public-activities";
import {mixedTrial,fp1MixedVectorsLabs,type FP1MixedVectorsModel} from "@/lib/public-fp1-mixed-vector-problems-tools";
import {FurtherSpaceLab} from "./fp1-space-lab";

export default function FP1MixedVectorsLab({model,values,change}:ActivityProps<FP1MixedVectorsModel>){
  return <FurtherSpaceLab trial={mixedTrial(model,values)} activity={fp1MixedVectorsLabs[model]} values={values} change={change}/>;
}
