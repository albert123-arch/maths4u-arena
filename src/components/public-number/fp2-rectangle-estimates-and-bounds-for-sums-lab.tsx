import type {ActivityProps} from "@/lib/public-activities";
import {boundsTrial,fp2RectangleBoundsLabs,type FP2RectangleBoundsModel} from "@/lib/public-fp2-rectangle-estimates-and-bounds-for-sums-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2RectangleBoundsLab({model,values,change}:ActivityProps<FP2RectangleBoundsModel>){
  return <ProofLab trial={boundsTrial(model,values)} activity={fp2RectangleBoundsLabs[model]} values={values} change={change}/>;
}
