import type {ActivityProps} from "@/lib/public-activities";
import {graphSolveTrial,fp1RationalGraphSolvingLabs,type FP1RationalGraphSolvingModel} from "@/lib/public-fp1-rational-graph-solving-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RationalGraphSolvingLab({model,values,change}:ActivityProps<FP1RationalGraphSolvingModel>){
  return <ProofLab trial={graphSolveTrial(model,values)} activity={fp1RationalGraphSolvingLabs[model]} values={values} change={change}/>;
}
