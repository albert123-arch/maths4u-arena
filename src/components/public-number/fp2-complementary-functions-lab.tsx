import type {ActivityProps} from "@/lib/public-activities";
import {auxiliaryTrial,fp2ComplementaryFunctionsLabs,type FP2ComplementaryFunctionsModel} from "@/lib/public-fp2-complementary-functions-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2ComplementaryFunctionsLab({model,values,change}:ActivityProps<FP2ComplementaryFunctionsModel>){
  return <ProofLab trial={auxiliaryTrial(model,values)} activity={fp2ComplementaryFunctionsLabs[model]} values={values} change={change}/>;
}
