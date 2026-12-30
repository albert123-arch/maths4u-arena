import type {ActivityProps} from "@/lib/public-activities";
import {fixedPointTrial,fp1InvariantPointsLabs,type FP1InvariantPointsModel} from "@/lib/public-fp1-invariant-points-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1InvariantPointsLab({model,values,change}:ActivityProps<FP1InvariantPointsModel>){
  return <ProofLab trial={fixedPointTrial(model,values)} activity={fp1InvariantPointsLabs[model]} values={values} change={change}/>;
}
