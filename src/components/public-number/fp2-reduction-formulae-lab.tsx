import type {ActivityProps} from "@/lib/public-activities";
import {reductionTrial,fp2ReductionFormulaeLabs,type FP2ReductionFormulaeModel} from "@/lib/public-fp2-reduction-formulae-tools";
import {ProofLab} from "./fp1-proof-lab";

export default function FP2ReductionFormulaeLab({model,values,change}:ActivityProps<FP2ReductionFormulaeModel>){
  return <ProofLab trial={reductionTrial(model,values)} activity={fp2ReductionFormulaeLabs[model]} values={values} change={change}/>;
}
