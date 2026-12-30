import type {ActivityProps} from "@/lib/public-activities";
import {cubicTrial,fp1RootsCubicQuarticLabs,type FP1RootsCubicQuarticModel} from "@/lib/public-fp1-cubic-quartic-roots-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RootsCubicQuarticLab({model,values,change}:ActivityProps<FP1RootsCubicQuarticModel>){
  return <ProofLab trial={cubicTrial(model,values)} activity={fp1RootsCubicQuarticLabs[model]} values={values} change={change}/>;
}
