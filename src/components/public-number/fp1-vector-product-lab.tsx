import type {ActivityProps} from "@/lib/public-activities";
import {productTrial,fp1VectorProductLabs,type FP1VectorProductModel} from "@/lib/public-fp1-vector-product-tools";
import {FurtherSpaceLab} from "./fp1-space-lab";

export default function FP1VectorProductLab({model,values,change}:ActivityProps<FP1VectorProductModel>){
  return <FurtherSpaceLab trial={productTrial(model,values)} activity={fp1VectorProductLabs[model]} values={values} change={change}/>;
}
