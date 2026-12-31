import type {ActivityProps} from "@/lib/public-activities";
import {spatialTrial,fp2SpatialEigenvectorsLabs,type FP2SpatialEigenvectorsModel} from "@/lib/public-fp2-three-by-three-eigenvectors-tools";
import {FurtherSpaceLab} from "./fp1-space-lab";

export default function FP2SpatialEigenvectorsLab({model,values,change}:ActivityProps<FP2SpatialEigenvectorsModel>){
  return <FurtherSpaceLab trial={spatialTrial(model,values)} activity={fp2SpatialEigenvectorsLabs[model]} values={values} change={change}/>;
}
