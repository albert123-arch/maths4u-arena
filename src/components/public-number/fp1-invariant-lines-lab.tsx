import type {ActivityProps} from "@/lib/public-activities";
import {invariantLineTrial,fp1InvariantLinesLabs,type FP1InvariantLinesModel} from "@/lib/public-fp1-invariant-lines-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1InvariantLinesLab({model,values,change}:ActivityProps<FP1InvariantLinesModel>){
  return <ProofLab trial={invariantLineTrial(model,values)} activity={fp1InvariantLinesLabs[model]} values={values} change={change}/>;
}
