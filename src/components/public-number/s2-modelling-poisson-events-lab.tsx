import type {ActivityProps} from "@/lib/public-activities";
import {processTrial,s2PoissonProcessLabs,type S2PoissonProcessModel} from "@/lib/public-s2-modelling-poisson-events-tools";
import {FMStory} from "./fm-story";
import {jade,copper} from "./am-vector-plane";
import {probabilityLabel as label} from "@/lib/public-s2-poisson";

export default function S2PoissonProcessLab({model,values,change}:ActivityProps<S2PoissonProcessModel>){
  const d=processTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2PoissonProcessLabs[model]} values={values} change={change}
    title={d.title} label={n=>["Sample "+(Math.round(n)+1),Math.round(n)+" min","Width = "+Math.round(n)/4+" m",
      "Start of B = "+Math.round(n)/2+" min","Windows = "+(Math.round(n)+1)][["stream","time","area","overlap","repeat"].indexOf(d.kind)]}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const n=Math.round(frame),p=processTrial(model,[n,values[1],values[2]]);
      if(p.kind==="stream"){
        const scale=129/Math.max(6,...p.counts);
        return <g>
          <text x="220" y="57">Sample mean {p.avg.toFixed(2)} · variance {p.variance.toFixed(2)}</text>
          <path d="M37 243H403" stroke="currentColor"/>
          {p.counts.map((c,k)=><g key={k}>
            <rect x={44+30*k} y={242-c*scale} width="22" height={c*scale} fill={c%2?copper:jade}/>
            <text x={55+30*k} y={233-c*scale}>{c}</text>
          </g>)}
          <text x="220" y="274">Twelve successive windows</text>
          <text x="220" y="311">Model P(empty) ≈ {label(p.p)}</text>
        </g>;
      }
      if(p.kind==="overlap")return <g>
        <text x="220" y="56">Shared time = {p.shared} min</text>
        {[0,p.shift].map((v,k)=><g key={k}>
          <text x="31" y={110+k*57}>{k?"B":"A"}</text>
          <rect x={54+25*v} width={p.length*25} height="37" y={86+k*57} fill={k?copper:jade}/>
        </g>)}
        <rect x={54+25*p.shift} y="86" width={25*p.shared} height="94" fill="currentColor" opacity=".25"/>
        <path d="M54 208H404" stroke="currentColor"/>
        {[0,4,8,12,14].map(k=><text key={k} x={54+25*k} y="235">{k}</text>)}
        <text x="220" y="276">Union = {p.union} min</text>
        <text x="220" y="309">Both empty · {label(p.p)}</text>
      </g>;
      if(p.kind==="area")return <g>
        <text x="220" y="56">Area = {p.exposure} m² · mean = {p.mean}</text>
        <rect x="108" y="81" width={56*p.width} height={56*p.height} fill={jade} opacity=".75"/>
        {Array.from({length:4*p.height},(_,k)=><rect key={k} x={108+(k%4)*56} y={81+Math.floor(k/4)*56}
          width="56" height="56" fill="none" stroke="currentColor"/>)}
        <text x="220" y="278">Height = {p.height} m</text>
        <text x="220" y="310">At least one defect · {label(p.p)}</text>
      </g>;
      if(p.kind==="repeat")return <g>
        <text x="220" y="61">One window · P(empty) ≈ {label(p.success)}</text>
        {[p.all,p.one].map((v,k)=><g key={k}>
          <text x="220" y={115+k*93}>{k?"Exactly one empty":"All empty"} · {label(v)}</text>
          <rect x="55" y={127+k*93} width={330*v} height="30" fill={k?copper:jade}/>
          <rect x="55" y={127+k*93} width="330" height="30" fill="none" stroke="currentColor"/>
        </g>)}
        <text x="220" y="302">Full width = probability 1</text>
      </g>;
      return <g>
        <text x="220" y="70">Rate = {p.rate} per minute</text>
        {Array.from({length:16},(_,k)=><rect key={k} x={58+20.5*k} y="116" width="17" height="70" fill={k<n?jade:"none"} stroke="currentColor"/>)}
        <text x="220" y="230">Expected count = {p.mean}</text>
        <text x="220" y="289">Exactly {p.target} · {label(p.p)}</text>
      </g>;
    }}/>;
}
