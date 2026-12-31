import type {ActivityProps} from "@/lib/public-activities";
import {wireTrial,fmWireCentresLabs,type FMWireCentresModel} from "@/lib/public-fm-centres-of-mass-of-rods-and-wires-tools";
import {Investigation} from "./fm-investigation";
import {CentrePlot} from "./fm-centre-plot";

export default function FMWireCentresLab({model,values,change}:ActivityProps<FMWireCentresModel>){
  const d=wireTrial(model,values);
  return <Investigation title="Wire and component centres" notes={d} activity={fmWireCentresLabs[model]}
    values={values} change={change} label={d.control}>
    <CentrePlot d={d} components={values[3]>0}/>
  </Investigation>;
}
