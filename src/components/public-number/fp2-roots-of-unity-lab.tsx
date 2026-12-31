import type {ActivityProps} from "@/lib/public-activities";
import {unityTrial,fp2UnityRootsLabs,type FP2UnityRootsModel} from "@/lib/public-fp2-roots-of-unity-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2UnityRootsLab({model,values,change}:ActivityProps<FP2UnityRootsModel>){
  return <ProofLab trial={unityTrial(model,values)} activity={fp2UnityRootsLabs[model]} values={values} change={change}/>;
}
