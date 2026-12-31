import type {ActivityProps} from "@/lib/public-activities";
import {particularTrial,fp2PolynomialExponentialPILabs,type FP2PolynomialExponentialPIModel} from "@/lib/public-fp2-polynomial-exponential-particular-integrals-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2PolynomialExponentialPILab({model,values,change}:ActivityProps<FP2PolynomialExponentialPIModel>){
  return <ProofLab trial={particularTrial(model,values)} activity={fp2PolynomialExponentialPILabs[model]} values={values} change={change}/>;
}
