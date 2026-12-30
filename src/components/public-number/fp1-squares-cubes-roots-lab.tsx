import type {ActivityProps} from "@/lib/public-activities";
import {powersTrial,fp1RootsPowersLabs,type FP1RootsPowersModel} from "@/lib/public-fp1-squares-cubes-roots-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RootsPowersLab({model,values,change}:ActivityProps<FP1RootsPowersModel>){
  return <ProofLab trial={powersTrial(model,values)} activity={fp1RootsPowersLabs[model]} values={values} change={change}/>;
}
