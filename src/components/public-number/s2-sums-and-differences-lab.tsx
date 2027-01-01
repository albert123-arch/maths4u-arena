import type {ActivityProps} from "@/lib/public-activities";
import {copiesTrial,s2IndependentCopiesLabs,type S2IndependentCopiesModel} from "@/lib/public-s2-sums-and-differences-tools";
import {FMStory} from "./fm-story";
import {jade,copper} from "./am-vector-plane";
import {ParameterPlot} from "./s2-parameter-plot";
import s from "./curve-plane.module.css";

export default function S2IndependentCopiesLab({model,values,change}:ActivityProps<S2IndependentCopiesModel>){
  const d=copiesTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2IndependentCopiesLabs[model]} values={values} change={change}
    title={d.title} label={v=>{
      const n=Math.round(v);
      return d.kind==="weights"?"P(same level) = "+n/16:d.kind==="variance"?"a = "+(n-8):
        d.kind==="shared"?"c = "+(n-8)/4:"Draws = "+(n+1);
    }}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const n=Math.round(frame),p=copiesTrial(model,[n,values[1],values[2]]);
      if(p.kind==="copies"||p.kind==="average"){
        return <ParameterPlot n={n} series={p.series} other={p.other} ticks={["1","9","17"]}
          heading={(p.kind==="copies"?"Sum":"Average")+" · terms = "+p.size} sub={p.summary}
          foot="Draws · solid for independent"/>;
      }
      if(p.kind==="weights"){
        return <g data-pairing={n}>
          <text x="220" y="52">{p.expression+" · "+p.summary}</text>
          <text x="174" y="90">Y = 2</text><text x="330" y="90">Y = 6</text>
          <text x="54" y="152">X = 1</text><text x="54" y="243">X = 5</text>
          {p.values.map((v,k)=>{
            const x=174+k%2*156,y=146+Math.floor(k/2)*91;
            return <g key={k}>
              <rect x={x-75} y={y-41} width="150" height="83" stroke={jade} fill={jade} fillOpacity={.65*p.probs[k]}/>
              <text x={x} y={y-6}>{"Value "+v}</text>
              <text x={x} y={y+21}>{"p = "+p.probs[k]}</text>
            </g>;
          })}
          <text x="220" y="315">{n===8?"Independent outcomes":"Dependent outcomes"}</text>
        </g>;
      }
      return <g data-variance={p.total}>
        <text x="220" y="52">{p.expression}</text><text x="220" y="81">{p.summary}</text>
        {p.parts.map((v,k)=>{
          const y=124+66*k;
          return <g key={k}>
            <text x="56" y={y+6}>{p.rows[k][0]}</text>
            <path d={"M108 "+y+"H331"} className={s.grid}/>
            <rect x="108" y={y-13} width={223*v/p.total} height="26" fill={k%2?copper:jade}/>
            <text x="380" y={y+6}>{v}</text>
          </g>;
        })}
        <text x="220" y="312">Share of total variance</text>
      </g>;
    }}/>;
}
