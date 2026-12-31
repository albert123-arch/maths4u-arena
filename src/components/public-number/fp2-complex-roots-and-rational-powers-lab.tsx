import type {ActivityProps} from "@/lib/public-activities";
import {branchTrial,fp2ComplexRootsLabs,type FP2ComplexRootsModel} from "@/lib/public-fp2-complex-roots-and-rational-powers-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2ComplexRootsLab({model,values,change}:ActivityProps<FP2ComplexRootsModel>){
  return <ProofLab trial={branchTrial(model,values)} activity={fp2ComplexRootsLabs[model]} values={values} change={change}/>;
}
