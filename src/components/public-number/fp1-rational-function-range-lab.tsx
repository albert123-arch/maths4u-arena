import type {ActivityProps} from "@/lib/public-activities";
import {rangeTrial,fp1RationalRangeLabs,type FP1RationalRangeModel} from "@/lib/public-fp1-rational-function-range-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1RationalRangeLab({model,values,change}:ActivityProps<FP1RationalRangeModel>){
  return <ProofLab trial={rangeTrial(model,values)} activity={fp1RationalRangeLabs[model]} values={values} change={change}/>;
}
