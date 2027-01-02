import type {ActivityProps} from "@/lib/public-activities";
import {errorProbabilityTrial,s2ErrorProbabilitiesLabs,type S2ErrorProbabilitiesModel} from "@/lib/public-s2-error-probabilities-and-power-tools";
import {FMStory} from "./fm-story";
import {jade,copper} from "./am-vector-plane";
import {CriticalBars} from "./s2-critical-bars";

export default function S2ErrorProbabilitiesLab({model,values,change}:ActivityProps<S2ErrorProbabilitiesModel>){
  const d=errorProbabilityTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2ErrorProbabilitiesLabs[model]} values={values} change={change}
    title={d.title} label={v=>errorProbabilityTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=errorProbabilityTrial(model,[Math.round(frame),values[1],values[2]]);
      if("bars" in p)return <CriticalBars {...p}/>;
      const {base,trueValue,low,high,se,centre}=p;
      const left=Math.min(base,trueValue)-3.6*se,right=Math.max(base,trueValue)+3.6*se;
      const X=(x:number)=>36+368*(x-left)/(right-left);
      const path=(m:number,a:number,b:number)=>Array.from({length:141},(_,k)=>{
        const x=a+(b-a)*k/140;
        const y=249-142*Math.exp(-.5*((x-m)/se)**2);
        return (k?"L":"M")+X(x).toFixed(2)+" "+y.toFixed(2);
      }).join("");
      const lo=Math.max(left,low),hi=Math.min(right,high);
      const shade=p.showNull||p.detect?[[left,lo],[hi,right]]:[[lo,hi]];
      return <g>
        <text x="220" y="51">{p.heading}</text><text x="220" y="80">{p.detail}</text>
        {shade.map(([a,b],k)=>b>a?<path key={k} d={path(centre,a,b)+"V249H"+X(a)+"Z"}
          fill={p.showNull?copper:jade} fillOpacity=".52"/>:null)}
        <path d={path(base,left,right)} stroke="currentColor" strokeWidth="2.3" strokeDasharray="5 4" fill="none"/>
        <path d={path(trueValue,left,right)} stroke={jade} strokeWidth="3" fill="none"/>
        <path d="M30 249H410" stroke="currentColor"/>
        {[low,high].filter(Number.isFinite).map(v=><path key={v} d={"M"+X(v)+" 103V249"} stroke={copper} strokeWidth="3"/>)}
        {[-2,0,2].map(k=><text key={k} x={X(base+se*k)} y="277">{Number((base+se*k).toFixed(2))}</text>)}
        <text x="220" y="311">{p.status}</text>
      </g>;
    }}/>;
}
