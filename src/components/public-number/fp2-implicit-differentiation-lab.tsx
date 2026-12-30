import type {ActivityProps} from "@/lib/public-activities";
import {implicitTrial,fp2ImplicitProductsLabs,type FP2ImplicitProductsModel} from "@/lib/public-fp2-implicit-differentiation-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2ImplicitProductsLab({model,values,change}:ActivityProps<FP2ImplicitProductsModel>){
  return <ProofLab trial={implicitTrial(model,values)} activity={fp2ImplicitProductsLabs[model]} values={values} change={change}/>;
}
