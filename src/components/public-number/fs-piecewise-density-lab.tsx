import type {ActivityProps} from "@/lib/public-activities";
import {piecewiseTrial,fsPiecewiseDensityLabs,type FSPiecewiseDensityModel} from "@/lib/public-fs-piecewise-density-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSPiecewiseDensityLab({model,values,change}:ActivityProps<FSPiecewiseDensityModel>){
  return <StatisticsLab trial={piecewiseTrial(model,values)} activity={fsPiecewiseDensityLabs[model]} values={values} change={change}/>;
}
