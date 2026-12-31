import type {ActivityProps} from "@/lib/public-activities";
import {moivreTrial,fp2DeMoivreLabs,type FP2DeMoivreModel} from "@/lib/public-fp2-de-moivres-theorem-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2DeMoivreLab({model,values,change}:ActivityProps<FP2DeMoivreModel>){
  return <ProofLab trial={moivreTrial(model,values)} activity={fp2DeMoivreLabs[model]} values={values} change={change}/>;
}
