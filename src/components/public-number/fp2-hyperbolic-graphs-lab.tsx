import type {ActivityProps} from "@/lib/public-activities";
import {hyperbolicGraphTrial,fp2HyperbolicGraphsLabs,type FP2HyperbolicGraphsModel} from "@/lib/public-fp2-hyperbolic-graphs-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2HyperbolicGraphsLab({model,values,change}:ActivityProps<FP2HyperbolicGraphsModel>){
  return <ProofLab trial={hyperbolicGraphTrial(model,values)} activity={fp2HyperbolicGraphsLabs[model]} values={values} change={change}/>;
}
