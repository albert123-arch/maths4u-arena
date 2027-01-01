import type {ActivityProps} from "@/lib/public-activities";
import {slackTrial,fmSlackStagesLabs,type FMSlackStagesModel} from "@/lib/public-fm-slack-strings-and-multistage-motion-tools";
import {FMStory} from "./fm-story";
import {motionValue as f} from "@/lib/public-m1-motion";
import {VectorMark} from "./fm-wheel";
import {ElasticLink} from "./fm-elastic-link";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMSlackStagesLab({model,values,change}:ActivityProps<FMSlackStagesModel>){
  const d=slackTrial(model,values);
  const low=Math.min(0,d.initial),high=Math.max(d.twin?6:0,d.initial,d.turn);
  const scale=(d.flat?318:154)/(high-low),base=(d.flat?61:84)-low*scale;
  const steps:[string,number][]=d.flat?[["First boundary",4],["Second boundary",12]]:[["Natural length",8]];
  return <FMStory key={model} title={d.title} notes={d} activity={fmSlackStagesLabs[model]} values={values} change={change}
    steps={[["Release",0],...steps,["First turn",16]]}
    label={n=>"Position y = "+f(d.at(n).y)+" m"}
    draw={n=>{
      const p=d.at(n),w=scale*p.y,travel=30*d.sign*p.speed/Math.sqrt(d.speed2);
      return <>
        <text x="220" y="50">{p.state}</text>
        <g transform={d.flat?"translate("+base+" 156)":"translate(220 "+base+") rotate(90)"} data-tension={f(p.force)}>
          <path d={"M"+(-low*scale)+" 0H"+high*scale} className={s.guide}/>
          {[...new Set([d.edge,d.hit])].map(y=><path key={y} d={"M"+(scale*y)+" -28v56"} className={s.axis}/>)}
          <ElasticLink x={0} y={0} dx={w} dy={0} rest={scale*d.l}/>
          {d.twin&&<>
            <ElasticLink x={6*scale} y={0} dx={w-6*scale} dy={0} rest={scale*d.l} stroke={copper}/>
            <circle cx={6*scale} r="5" fill="currentColor"/>
          </>}
          <circle r="5" fill="currentColor"/>
          <VectorMark x={w} y={-17} dx={travel} dy={0} colour={copper}/>
          <circle cx={w} r="7" fill={paper} stroke={jade} strokeWidth="3"/>
        </g>
        <text x={d.flat?base:174} y={d.flat?211:base+5}>0</text>
        {d.twin&&<text x={base+scale*6} y="211">6</text>}
        <text x="220" y="278">Velocity = {f(d.sign*p.speed)} m/s</text>
        <text x="220" y="307">Elastic force = {f(p.force)} N</text>
      </>;
    }}/>;
}
