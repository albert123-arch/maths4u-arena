import type {ActivityProps} from "@/lib/public-activities";
import {inverseDerivativeTrial,fp2InverseDerivativesLabs,type FP2InverseDerivativesModel} from "@/lib/public-fp2-inverse-derivatives-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2InverseDerivativesLab({model,values,change}:ActivityProps<FP2InverseDerivativesModel>){
  return <ProofLab trial={inverseDerivativeTrial(model,values)} activity={fp2InverseDerivativesLabs[model]} values={values} change={change}/>;
}
