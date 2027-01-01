import type {ActivityProps} from "@/lib/public-activities";
import {normalCountTrial,s2CountCorrectionLabs,type S2CountCorrectionModel} from "@/lib/public-s2-poisson-to-normal-tools";
import {FMStory} from "./fm-story";
import {jade,copper} from "./am-vector-plane";
import {probabilityLabel as show} from "@/lib/public-s2-poisson";
import s from "./curve-plane.module.css";

export default function S2CountCorrectionLab({model,values,change}:ActivityProps<S2CountCorrectionModel>){
  const d=normalCountTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2CountCorrectionLabs[model]} values={values} change={change}
    title={d.title} label={v=>{
      const p=normalCountTrial(model,[Math.round(v),values[1],values[2]]);
      return d.kind==="shape"?"Mean = "+p.mean:"Count = "+p.k;
    }}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=normalCountTrial(model,[Math.round(frame),values[1],values[2]]);
      const {mean,sd,start,end,low,high}=p;
      const left=Math.min(start-.5,mean-3.7*sd),right=end+.5,dx=366/(right-left);
      const x=(k:number)=>37+(k-left)*dx;
      const peak=1/(sd*Math.sqrt(2*Math.PI));
      const y=(height:number)=>246-135*height/peak;
      const curve=(a:number,b:number)=>Array.from({length:121},(_,i)=>{
        const k=a+(b-a)*i/120,density=peak*Math.exp(-.5*((k-mean)/sd)**2);
        return (i?"L":"M")+x(k).toFixed(2)+" "+y(density).toFixed(2);
      }).join("");
      const a=low??left,b=high??right,step=Math.ceil(2*sd);
      return <g data-boundary={p.region}>
        <text x="220" y="51">{p.event+" → "+p.region}</text>
        <text x="220" y="78">{"Exact "+show(p.exact)+" · Normal "+show(p.approx)}</text>
        <path d={curve(a,b)+"V246H"+x(a)+"Z"} fill={copper} opacity=".21"/>
        {p.bars.map((v,h)=>{
          const k=start+h,chosen=k>=p.first&&(p.last===null||k<=p.last);
          return <rect key={k} x={x(k-.5)} y={y(v)} width={dx} height={246-y(v)}
            fill={chosen?jade:"currentColor"} fillOpacity={chosen?.39:.06} stroke={chosen?jade:"currentColor"} strokeOpacity=".72">
            <title>{k+" · "+show(v)}</title>
          </rect>;
        })}
        <path d={curve(left,right)} stroke={copper} strokeWidth="2.7" fill="none"/>
        {[low,high].map(v=>v===null?null:<path key={v} d={"M"+x(v)+" 97V250"} className={s.guide}/>)}
        <path d="M37 246H403" className={s.axis}/>
        {[mean-step,mean,mean+step].map(v=><text key={v} x={x(v)} y="271">{v}</text>)}
        <text x="220" y="312">{p.summary}</text>
      </g>;
    }}/>;
}
