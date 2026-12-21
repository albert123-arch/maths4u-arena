import dynamic from "next/dynamic";
import {isOrderModel} from "@/lib/public-order-tools";
import type {ActivityProps} from "@/lib/public-activities";

const OrderLab=dynamic(()=>import("./order-lab"));
const DirectedLab=dynamic(()=>import("./directed-lab"));
export function ActivityLab({model,values,change}:ActivityProps){
  if(isOrderModel(model))return <OrderLab model={model} values={values} change={change}/>;
  return <DirectedLab model={model} values={values} change={change}/>;
}
