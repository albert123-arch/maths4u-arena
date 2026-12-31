import type {ActivityProps} from "@/lib/public-activities";
import {laminaTrial,fmLaminasLabs,type FMLaminasModel} from "@/lib/public-fm-centres-of-mass-of-composite-laminas-tools";
import {Investigation} from "./fm-investigation";
import {CentrePlot} from "./fm-centre-plot";

export default function FMLaminasLab({model,values,change}:ActivityProps<FMLaminasModel>){
  const d=laminaTrial(model,values);
  return <Investigation title="Centre of a composite lamina" notes={d} activity={fmLaminasLabs[model]}
    values={values} change={change} label={d.control}>
    <CentrePlot d={d} components={values[3]>0}/>
  </Investigation>;
}
