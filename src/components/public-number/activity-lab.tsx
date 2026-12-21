import dynamic from "next/dynamic";
import {isRoundingModel} from "@/lib/public-rounding-tools";
import {isOrderModel} from "@/lib/public-order-tools";
import type {ActivityProps} from "@/lib/public-activities";

const RoundingLab=dynamic(()=>import("./rounding-lab"));
const OrderLab=dynamic(()=>import("./order-lab"));
const DirectedLab=dynamic(()=>import("./directed-lab"));
export function ActivityLab({model,values,change}:ActivityProps){
  if(isRoundingModel(model))return <RoundingLab model={model} values={values} change={change}/>;
  if(isOrderModel(model))return <OrderLab model={model} values={values} change={change}/>;
  return <DirectedLab model={model} values={values} change={change}/>;
}
