import type {ActivityProps} from "@/lib/public-activities";
import {momentsTrial,fmMomentsLabs,type FMMomentsModel} from "@/lib/public-fm-moments-and-equilibrium-tools";
import {Investigation} from "./fm-investigation";
import {ForceDiagram} from "./fm-force-diagram";

export default function FMMomentsLab({model,values,change}:ActivityProps<FMMomentsModel>){
  const d=momentsTrial(model,values);
  return <Investigation title="Moments about the open circle" notes={d} activity={fmMomentsLabs[model]}
    values={values} change={change} label={d.control}>
    <ForceDiagram d={d} arm={model==="fmMomentsIncline"}/>
  </Investigation>;
}
