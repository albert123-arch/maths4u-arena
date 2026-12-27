import type {ActivityProps} from "@/lib/public-activities";
import {chordTrial,decimal,type AmDerivedFunctionModel} from "@/lib/public-am-derived-function-tools";
import {Modes,RailPlot} from "./am-vector-plane";
import {CalculusPlot} from "./am-calculus-plot";
import s from "./curve-plane.module.css";

export default function AmDerivedFunctionLab({model,values,change}:ActivityProps<AmDerivedFunctionModel>){
  const d=chordTrial(model,values),{a,h,value,slope,trace,both,view}=d;
  const p={x:a,y:value(a),guide:trace};
  const along=(m:number)=>(x:number)=>p.y+(x-a)*m;
  const tangent={value:along(d.gradient),style:"tangent"} as const;
  const curve={value,style:"curve"} as const;
  const q={x:a+h,y:value(a+h)},r={x:a-h,y:value(a-h)};
  const control=trace?0:1;
  const radius=trace?4:6;
  const limit=(f:(n:number)=>number,reach:number)=>{
    const height=Math.max(...Array.from({length:2*reach+1},(_,i)=>Math.abs(f(i-reach))));
    return Math.max(2,Math.ceil(height*1.12));
  };
  const range=trace?4:Math.abs(a)+2;
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.title+" · "+(view===2?d.report:d.info)}
      lo={trace?-3:0} hi={trace?3:6} probe={values[control]} move={n=>change(control,n)}
      caption={trace?"x = "+decimal(a):"x = "+decimal(a)+" · "+(both?"gap":"step")+" = "+decimal(h)}>
      <CalculusPlot top={53} bottom={trace?148:298} name="y" radius={radius} limit={limit(value,range)}
        lines={trace?[curve,tangent]:[curve,{value:along(d.m),style:"chord"},
          ...both?[{value:along(d.left),style:"second"} as const]:[],...view===2?[tangent]:[]]}
        points={trace?[p]:both?[p,q,r]:[p,q]}/>
      {trace&&<CalculusPlot top={200} bottom={298} name="Gradient" radius={4} limit={limit(slope,4)}
        lines={view?[{value:slope,style:"curve"}]:[]} points={[{x:a,y:d.gradient,guide:true}]}/>}
    </RailPlot>
    <p>{d.info}</p>
    <div>
      {trace?<>
        <button type="button" onClick={()=>change(0,a===3?-3:a+1)}>Next point</button>
        {model==="amSlopeMap"?
          <button type="button" onClick={()=>change(1,values[1]%7+1)}>Next curve</button>:
          <button type="button" onClick={()=>change(3,values[3]===4?-4:values[3]+1)}>{values[3]===4?"Lowest shift":"Shift up"}</button>}
      </>:<>
        <button type="button" onClick={()=>change(1,(values[1]+1)%7)}>{values[1]===6?"Widen gap":"Move closer"}</button>
        {!both&&<button type="button" onClick={()=>change(2,1-values[2])}>Switch side</button>}
      </>}
    </div>
    <Modes view={view} choose={n=>change(values.length-1,n)}/>
    {view>0&&<p>{d.explain}</p>}
    {view===2&&<p data-chords>{d.report}</p>}
  </div>;
}
