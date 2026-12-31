import type {ActivityProps} from "@/lib/public-activities";
import {variableTrial,fp2FurtherFirstOrderLabs,type FP2FurtherFirstOrderModel} from "@/lib/public-fp2-further-first-order-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2FurtherFirstOrderLab({model,values,change}:ActivityProps<FP2FurtherFirstOrderModel>){
  return <ProofLab trial={variableTrial(model,values)} activity={fp2FurtherFirstOrderLabs[model]} values={values} change={change}/>;
}
