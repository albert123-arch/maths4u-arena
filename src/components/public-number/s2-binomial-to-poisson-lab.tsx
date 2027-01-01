import type {ActivityProps} from "@/lib/public-activities";
import {rareTrial,s2RareEventsLabs,type S2RareEventsModel} from "@/lib/public-s2-binomial-to-poisson-tools";
import {FMStory} from "./fm-story";
import {CountPlot} from "./s2-count-plot";
import {ParameterPlot} from "./s2-parameter-plot";
import {probabilityLabel as label} from "@/lib/public-s2-poisson";

export default function S2RareEventsLab({model,values,change}:ActivityProps<S2RareEventsModel>){
  const d=rareTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2RareEventsLabs[model]} values={values} change={change}
    title={d.title} label={n=>d.kind==="point"||d.kind==="tail"?"Count = "+Math.round(n):"Trials = "+d.candidates[Math.round(n)]}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const n=Math.round(frame),p=rareTrial(model,[n,values[1],values[2]]);
      if(p.kind==="point"||p.kind==="tail"){
        return <CountPlot bars={p.bars} selected={p.selected} compare={p.compare}
          title={p.event+" · mean "+p.mean} detail={"Exact "+label(p.exact)+" · Poisson "+label(p.approx)}
          footer="Count · outlines show exact masses"/>;
      }
      const screen=p.kind==="screen",flip=p.kind==="flip";
      return <ParameterPlot n={n} series={p.series} other={p.other} target={screen?5:flip?undefined:p.approx}
        heading={screen?"p = "+p.p+" · mean "+p.mean:flip?"S ≥ "+(p.size-p.threshold)+" gives "+p.event:p.event+" · mean "+p.mean}
        sub={screen?(p.eligible?"Both checks pass":"Check n and the mean"):"Exact "+label(p.exact)+" · Poisson "+label(p.approx)}
        ticks={[String(p.candidates[0]),String(p.candidates[8]),String(p.candidates[16])]}
        foot={screen?"Trials · height shows the mean":"Trials · height shows probability"}/>;
    }}/>;
}
