import type {ActivityProps} from "@/lib/public-activities";
import {mixedIntegralTrial,fp2IntegratingInversesLabs,type FP2IntegratingInversesModel} from "@/lib/public-fp2-integrating-inverses-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2IntegratingInversesLab({model,values,change}:ActivityProps<FP2IntegratingInversesModel>){
  return <ProofLab trial={mixedIntegralTrial(model,values)} activity={fp2IntegratingInversesLabs[model]} values={values} change={change}/>;
}
