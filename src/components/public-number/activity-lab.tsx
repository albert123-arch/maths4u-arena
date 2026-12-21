import dynamic from "next/dynamic";
import {isQuadsModel} from "@/lib/public-quads-tools";
import {isTrianglesModel} from "@/lib/public-triangles-tools";
import {isAnglesModel} from "@/lib/public-angles-tools";
import {isIndicesModel} from "@/lib/public-indices-tools";
import {isBracketsModel} from "@/lib/public-brackets-tools";
import {isSimplifyingModel} from "@/lib/public-simplifying-tools";
import {isSubstitutionModel} from "@/lib/public-substitution-tools";
import {isLettersModel} from "@/lib/public-letters-tools";
import {isRoundingModel} from "@/lib/public-rounding-tools";
import {isOrderModel} from "@/lib/public-order-tools";
import type {ActivityProps} from "@/lib/public-activities";

const RoundingLab=dynamic(()=>import("./rounding-lab"));
const LettersLab=dynamic(()=>import("./letters-lab"));
const SubstitutionLab=dynamic(()=>import("./substitution-lab"));
const SimplifyingLab=dynamic(()=>import("./simplifying-lab"));
const BracketsLab=dynamic(()=>import("./brackets-lab"));
const IndicesLab=dynamic(()=>import("./indices-lab"));
const AnglesLab=dynamic(()=>import("./angles-lab"));
const TrianglesLab=dynamic(()=>import("./triangles-lab"));
const QuadsLab=dynamic(()=>import("./quads-lab"));
const OrderLab=dynamic(()=>import("./order-lab"));
const DirectedLab=dynamic(()=>import("./directed-lab"));
export function ActivityLab({model,values,change}:ActivityProps){
  if(isRoundingModel(model))return <RoundingLab model={model} values={values} change={change}/>;
  if(isLettersModel(model))return <LettersLab model={model} values={values} change={change}/>;
  if(isSubstitutionModel(model))return <SubstitutionLab model={model} values={values} change={change}/>;
  if(isSimplifyingModel(model))return <SimplifyingLab model={model} values={values} change={change}/>;
  if(isBracketsModel(model))return <BracketsLab model={model} values={values} change={change}/>;
  if(isIndicesModel(model))return <IndicesLab model={model} values={values} change={change}/>;
  if(isAnglesModel(model))return <AnglesLab model={model} values={values} change={change}/>;
  if(isTrianglesModel(model))return <TrianglesLab model={model} values={values} change={change}/>;
  if(isQuadsModel(model))return <QuadsLab model={model} values={values} change={change}/>;
  if(isOrderModel(model))return <OrderLab model={model} values={values} change={change}/>;
  return <DirectedLab model={model} values={values} change={change}/>;
}
