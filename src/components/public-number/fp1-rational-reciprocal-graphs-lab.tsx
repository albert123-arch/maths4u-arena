import type {ActivityProps} from "@/lib/public-activities";
import {reciprocalGraphTrial,fp1RationalReciprocalLabs,type FP1RationalReciprocalModel} from "@/lib/public-fp1-rational-reciprocal-graphs-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RationalReciprocalLab({model,values,change}:ActivityProps<FP1RationalReciprocalModel>){
  return <ProofLab trial={reciprocalGraphTrial(model,values)} activity={fp1RationalReciprocalLabs[model]} values={values} change={change}/>;
}
