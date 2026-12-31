import type {ActivityProps} from "@/lib/public-activities";
import {polynomialTrial,fp2PolynomialAnglesLabs,type FP2PolynomialAnglesModel} from "@/lib/public-fp2-complex-polynomial-equations-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2PolynomialAnglesLab({model,values,change}:ActivityProps<FP2PolynomialAnglesModel>){
  return <ProofLab trial={polynomialTrial(model,values)} activity={fp2PolynomialAnglesLabs[model]} values={values} change={change}/>;
}
