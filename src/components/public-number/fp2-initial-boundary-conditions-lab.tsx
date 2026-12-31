import type {ActivityProps} from "@/lib/public-activities";
import {boundaryTrial,fp2BoundaryDataLabs,type FP2BoundaryDataModel} from "@/lib/public-fp2-initial-boundary-conditions-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2BoundaryDataLab({model,values,change}:ActivityProps<FP2BoundaryDataModel>){
  return <ProofLab trial={boundaryTrial(model,values)} activity={fp2BoundaryDataLabs[model]} values={values} change={change}/>;
}
