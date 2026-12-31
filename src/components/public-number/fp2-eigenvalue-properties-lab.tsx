import type {ActivityProps} from "@/lib/public-activities";
import {propertyTrial,fp2EigenPropertiesLabs,type FP2EigenPropertiesModel} from "@/lib/public-fp2-eigenvalue-properties-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2EigenPropertiesLab({model,values,change}:ActivityProps<FP2EigenPropertiesModel>){
  return <ProofLab trial={propertyTrial(model,values)} activity={fp2EigenPropertiesLabs[model]} values={values} change={change}/>;
}
