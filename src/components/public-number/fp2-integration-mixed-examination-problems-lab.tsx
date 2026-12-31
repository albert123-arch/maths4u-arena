import type {ActivityProps} from "@/lib/public-activities";
import {mixedTrial,fp2MixedIntegrationLabs,type FP2MixedIntegrationModel} from "@/lib/public-fp2-integration-mixed-examination-problems-tools";
import {RotatingSurface} from "./fp2-surfaces-of-revolution-lab";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2MixedIntegrationLab({model,values,change}:ActivityProps<FP2MixedIntegrationModel>){
  const p=mixedTrial(model,values),lab=fp2MixedIntegrationLabs[model];
  if("axis" in p)return <RotatingSurface p={p} flag={lab.fields[2][0]} values={values} change={change}/>;
  return <ProofLab trial={p} activity={lab} values={values} change={change}/>;
}
