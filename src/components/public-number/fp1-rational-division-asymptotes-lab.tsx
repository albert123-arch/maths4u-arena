import type {ActivityProps} from "@/lib/public-activities";
import {divisionTrial,fp1RationalDivisionLabs,type FP1RationalDivisionModel} from "@/lib/public-fp1-rational-division-asymptotes-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RationalDivisionLab({model,values,change}:ActivityProps<FP1RationalDivisionModel>){
  return <ProofLab trial={divisionTrial(model,values)} activity={fp1RationalDivisionLabs[model]} values={values} change={change}/>;
}
