import type {ActivityProps} from "@/lib/public-activities";
import {hyperDerivativeTrial,fp2HyperbolicDerivativesLabs,type FP2HyperbolicDerivativesModel} from "@/lib/public-fp2-hyperbolic-derivatives-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2HyperbolicDerivativesLab({model,values,change}:ActivityProps<FP2HyperbolicDerivativesModel>){
  return <ProofLab trial={hyperDerivativeTrial(model,values)} activity={fp2HyperbolicDerivativesLabs[model]} values={values} change={change}/>;
}
