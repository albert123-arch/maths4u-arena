import type {ActivityProps} from "@/lib/public-activities";
import {directTrial,m1DirectCollisionsLabs,type M1DirectCollisionsModel} from "@/lib/public-m1-direct-collisions-tools";
import {ImpactTrack} from "./m1-impact-track";

export default function M1DirectCollisionsLab({model,values,change}:ActivityProps<M1DirectCollisionsModel>){
  return <ImpactTrack key={model} activity={m1DirectCollisionsLabs[model]} trial={directTrial(model,values)}
    values={values} change={change}/>;
}
