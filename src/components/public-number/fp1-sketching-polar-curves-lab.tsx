import type {ActivityProps} from "@/lib/public-activities";
import {polarSketchTrial,fp1PolarSketchesLabs,type FP1PolarSketchesModel} from "@/lib/public-fp1-sketching-polar-curves-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1PolarSketchesLab({model,values,change}:ActivityProps<FP1PolarSketchesModel>){
  return <ProofLab trial={polarSketchTrial(model,values)} activity={fp1PolarSketchesLabs[model]} values={values} change={change}/>;
}
