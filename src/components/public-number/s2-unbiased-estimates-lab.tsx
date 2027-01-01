import type {ActivityProps} from "@/lib/public-activities";
import {estimateTrial,s2UnbiasedLabs,type S2UnbiasedModel} from "@/lib/public-s2-unbiased-estimates-tools";
import {FMStory} from "./fm-story";
import {jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function S2UnbiasedLab({model,values,change}:ActivityProps<S2UnbiasedModel>){
  const d=estimateTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2UnbiasedLabs[model]} values={values} change={change}
    title={d.title} label={v=>estimateTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=estimateTrial(model,[Math.round(frame),values[1],values[2]]);
      const display=(v:number)=>String(Number(v.toFixed(4)));
      const repeat=p.kind==="repeat",dots=p.kind==="mean"||p.kind==="coding";
      const bars=repeat?p.variances:p.dev.map(v=>v*v);
      const step=342/bars.length,peak=Math.max(...bars,1),Y=(v:number)=>250-122*v/peak;
      const a=Math.min(...p.x),b=Math.max(...p.x),X=(v:number)=>62+316*(v-a)/(b-a||1);
      return <g data-sample={p.kind}>
        <text x="220" y="52">{p.heading}</text>
        <text x="220" y="80">{p.detail}</text>
        {dots?<g>
          <path d="M54 245H388" className={s.axis}/>
          <path d={"M"+X(p.centre)+" 136V245"} stroke={copper} strokeWidth="3" strokeDasharray="6 4"/>
          <text x="220" y="119">{p.kind==="coding"?"Mean of x = "+display(p.centre):"Values "+p.x.join(", ")}</text>
          {p.x.map((v,k)=><circle key={k} cx={X(v)} cy={226-23*p.x.slice(0,k).filter(z=>z===v).length} r="9"
            fill={k===p.size-1?copper:jade}><title>{"Value "+v}</title></circle>)}
          {[a,b].map(v=><text key={v} x={X(v)} y="271">{v}</text>)}
        </g>:p.kind==="match"?<g>
          <rect x="61" y="107" width="318" height="163" rx="12" fill="none" stroke={jade} strokeWidth="2"/>
          <text x="220" y="143">{"Mean "+display(p.centre)}</text>
          <text x="220" y="193">{"Corrected sum "+display(p.corrected)}</text>
          <text x="220" y="242">{"Divisor "+p.divisor+" → "+display(p.shown)}</text>
        </g>:<g>
          <path d="M49 250H391" className={s.axis}/>
          {bars.map((v,k)=><g key={k}>
            <rect x={49+step*(k+.1)} y={Y(v)} width={step*.8} height={250-Y(v)}
              fill={repeat&&k===p.index?copper:jade}><title>{display(v)}</title></rect>
            {!repeat&&<text x={49+step*(k+.5)} y="275">{p.x[k]}</text>}
          </g>)}
          {repeat?<g>
            <path d={"M49 "+Y(p.high**2/4)+"H391"} stroke="currentColor" strokeWidth="2" strokeDasharray="5 4"/>
            <text x={49+step*(p.index+.5)} y="275">{p.index+1}</text>
          </g>:<text x="220" y="113">{"Largest square "+display(peak)}</text>}
        </g>}
        <text x="220" y="312">{p.status}</text>
      </g>;
    }}/>;
}
