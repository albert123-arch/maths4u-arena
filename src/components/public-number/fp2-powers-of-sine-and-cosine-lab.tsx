import type {ActivityProps} from "@/lib/public-activities";
import {harmonicTrial,fp2HarmonicPowersLabs,type FP2HarmonicPowersModel} from "@/lib/public-fp2-powers-of-sine-and-cosine-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2HarmonicPowersLab({model,values,change}:ActivityProps<FP2HarmonicPowersModel>){
  return <ProofLab trial={harmonicTrial(model,values)} activity={fp2HarmonicPowersLabs[model]} values={values} change={change}/>;
}
