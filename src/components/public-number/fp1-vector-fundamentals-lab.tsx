import type {ActivityProps} from "@/lib/public-activities";
import {foundationTrial,fp1VectorBasicsLabs,type FP1VectorBasicsModel} from "@/lib/public-fp1-vector-fundamentals-tools";
import {FurtherSpaceLab} from "./fp1-space-lab";

export default function FP1VectorBasicsLab({model,values,change}:ActivityProps<FP1VectorBasicsModel>){
  return <FurtherSpaceLab trial={foundationTrial(model,values)} activity={fp1VectorBasicsLabs[model]} values={values} change={change}/>;
}
