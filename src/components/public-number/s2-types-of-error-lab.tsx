import type {ActivityProps} from "@/lib/public-activities";
import {errorTypeTrial,s2ErrorTypesLabs,type S2ErrorTypesModel} from "@/lib/public-s2-types-of-error-tools";
import {FMStory} from "./fm-story";
import {jade,copper} from "./am-vector-plane";
import {CriticalBars} from "./s2-critical-bars";

export default function S2ErrorTypesLab({model,values,change}:ActivityProps<S2ErrorTypesModel>){
  const d=errorTypeTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2ErrorTypesLabs[model]} values={values} change={change}
    title={d.title} label={v=>errorTypeTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=errorTypeTrial(model,[Math.round(frame),values[1],values[2]]);
      if(p.kind==="grid")return <g>
        <text x="220" y="54">{p.heading}</text>
        <text x="220" y="83">{p.detail}</text>
        <text x="195" y="127">Reject</text><text x="339" y="127">Do not reject</text>
        {["H₀ true","H₀ false"].map((v,row)=><g key={v}>
          <text x="65" y={174+68*row}>{v}</text>
          {["Reject","Keep"].map((key,col)=>{
            const active=Number(!p.isNull)===row&&Number(!p.reject)===col;
            const x=195+144*col,y=167+68*row;
            return <g key={key}>
              <rect x={x-68} y={y-30} width="136" height="60" rx="6"
                fill={active?row===col?copper:jade:"none"} fillOpacity=".23"
                stroke="currentColor" strokeWidth={active?3:1}/>
              <text x={x} y={y+7}>{row!==col?"Correct":row?"Type II":"Type I"}</text>
            </g>;
          })}
        </g>)}
        <text x="220" y="309">{p.status}</text>
      </g>;
      if(p.kind==="policy")return <g>
        <text x="220" y="53">{p.heading}</text><text x="220" y="82">{p.detail}</text>
        {[p.alpha,p.beta].map((x,k)=><g key={k}>
          <text x="220" y={130+85*k}>{(k?"Type II · ":"Type I · ")+p.amounts[k]}</text>
          <rect x="45" y={145+85*k} width="350" height="31" fill="none" stroke="currentColor"/>
          <rect x="45" y={145+85*k} width={350*x} height="31" fill={k?jade:copper}/>
        </g>)}
        <text x="220" y="306">{p.status}</text>
      </g>;
      return <CriticalBars {...p}/>;
    }}/>;
}
