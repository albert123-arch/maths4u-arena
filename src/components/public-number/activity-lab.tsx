import dynamic from "next/dynamic";
import type {ActivityProps} from "@/lib/public-activities";

const DirectedLab=dynamic(()=>import("./directed-lab"));
export function ActivityLab({model,values,change}:ActivityProps){
  return <DirectedLab model={model} values={values} change={change}/>;
}
