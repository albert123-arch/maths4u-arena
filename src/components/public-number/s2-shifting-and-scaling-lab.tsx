import type {ActivityProps} from "@/lib/public-activities";
import {shiftTrial,s2ShiftScaleLabs,type S2ShiftScaleModel} from "@/lib/public-s2-shifting-and-scaling-tools";
import {FMStory} from "./fm-story";
import {jade,copper} from "./am-vector-plane";
import {ParameterPlot} from "./s2-parameter-plot";
import s from "./curve-plane.module.css";

export default function S2ShiftScaleLab({model,values,change}:ActivityProps<S2ShiftScaleModel>){
  const d=shiftTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2ShiftScaleLabs[model]} values={values} change={change}
    title={d.title} label={v=>d.kind==="shift"||d.kind==="reverse"?"b = "+(Math.round(v)-8):"a = "+(Math.round(v)-8)/2}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const n=Math.round(frame),p=shiftTrial(model,[n,values[1],values[2]]);
      if(p.kind==="spread"||p.kind==="design"){
        const target=p.kind==="design"?p.target:undefined;
        return <ParameterPlot n={n} series={p.series} target={target} ticks={["−4","0","4"]}
          heading={p.rule} sub={p.metric+" = "+p.series[n]+(target?" · target "+target:"")}
          foot={"Multiplier a · height shows "+p.metric.toLowerCase()}/>;
      }
      const lo=Math.min(...p.x,...p.y),hi=Math.max(...p.x,...p.y);
      const X=(v:number)=>71+(v-lo)*318/(hi-lo);
      const line=(label:string,y:number,centre:number)=><g>
        <path className={s.axis} d={"M48 "+y+"H411"}/>
        <text x="22" y={y+6}>{label}</text>
        <path d={"M"+X(centre)+" "+(y-13)+"v26"} stroke="currentColor" strokeWidth="3"/>
      </g>;
      return <g data-map={p.kind}>
        <text x="220" y="52">{p.rule}</text>
        <text x="220" y="87">{"X values · "+p.x.join(" and ")}</text>
        {line("X",119,p.centre)}{line("Y",230,p.mean)}
        {p.x.map((v,h)=>{
          const x=X(v),u=X(p.y[h]),colour=h?copper:jade;
          return <g key={h} stroke={colour} fill={colour}>
            <path d={"M"+x+" 119L"+u+" 230"} strokeWidth="3" strokeDasharray={h?"6 4":undefined}/>
            <circle cx={x} cy="119" r="6"/><circle cx={u} cy="230" r={p.a===0?8:6}/>
          </g>;
        })}
        <text x="220" y="271">{p.a===0?"Y is constant at "+p.b:"Y values · "+p.y.join(" and ")}</text>
        <text x="220" y="310">{"Y mean "+p.mean+" · SD "+p.sd}</text>
      </g>;
    }}/>;
}
