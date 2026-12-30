import type {ActivityProps} from "@/lib/public-activities";
import {polarSectorTrial,fp1PolarSectorLabs,type FP1PolarSectorModel} from "@/lib/public-fp1-polar-sector-area-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP1PolarSectorLab({model,values,change}:ActivityProps<FP1PolarSectorModel>){
  return <ProofLab trial={polarSectorTrial(model,values)} activity={fp1PolarSectorLabs[model]} values={values} change={change}/>;
}
