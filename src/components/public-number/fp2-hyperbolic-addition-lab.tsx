import type {ActivityProps} from "@/lib/public-activities";
import {additionTrial,fp2HyperbolicAdditionLabs,type FP2HyperbolicAdditionModel} from "@/lib/public-fp2-hyperbolic-addition-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2HyperbolicAdditionLab({model,values,change}:ActivityProps<FP2HyperbolicAdditionModel>){
  return <ProofLab trial={additionTrial(model,values)} activity={fp2HyperbolicAdditionLabs[model]} values={values} change={change}/>;
}
