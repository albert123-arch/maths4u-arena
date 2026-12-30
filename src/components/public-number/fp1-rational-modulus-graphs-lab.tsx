import type {ActivityProps} from "@/lib/public-activities";
import {modulusTrial,fp1RationalModulusLabs,type FP1RationalModulusModel} from "@/lib/public-fp1-rational-modulus-graphs-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RationalModulusLab({model,values,change}:ActivityProps<FP1RationalModulusModel>){
  return <ProofLab trial={modulusTrial(model,values)} activity={fp1RationalModulusLabs[model]} values={values} change={change}/>;
}
