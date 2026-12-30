import type {ActivityProps} from "@/lib/public-activities";
import {implicitSeriesTrial,fp2ImplicitSeriesLabs,type FP2ImplicitSeriesModel} from "@/lib/public-fp2-implicit-series-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2ImplicitSeriesLab({model,values,change}:ActivityProps<FP2ImplicitSeriesModel>){
  return <ProofLab trial={implicitSeriesTrial(model,values)} activity={fp2ImplicitSeriesLabs[model]} values={values} change={change}/>;
}
