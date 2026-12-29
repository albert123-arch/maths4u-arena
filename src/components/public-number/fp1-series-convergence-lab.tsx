import type {ActivityProps} from "@/lib/public-activities";
import {convergenceTrial,fp1SeriesConvergenceLabs,type FP1SeriesConvergenceModel} from "@/lib/public-fp1-series-convergence-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1SeriesConvergenceLab({model,values,change}:ActivityProps<FP1SeriesConvergenceModel>){
  return <ProofLab trial={convergenceTrial(model,values)} activity={fp1SeriesConvergenceLabs[model]} values={values} change={change}/>;
}
