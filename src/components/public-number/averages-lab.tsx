import type {ActivityProps} from "@/lib/public-activities";
import {central,changed,extreme,pool,sixth,sports,stemList,type AveragesModel} from "@/lib/public-averages-tools";
import {sorted,total} from "@/lib/public-organising-tools";
import s from "./averages-lab.module.css";

type Props=ActivityProps<AveragesModel>;

function Bars({model,values:v,change}:Props){
  const vote=model==="avVotes",level=!vote&&v[5]===1;
  const data=v.slice(0,vote?3:5),mean=total(data)/data.length;
  const pitch=470/data.length;
  return <>
    <p>{vote?"One bar per category":"Original readings · "+data.join(", ")}</p>
    <svg role="img" viewBox="0 0 520 262" aria-label={vote?sports.map((x,i)=>x+" "+v[i]).join(", "):level?"Each bar now has height "+mean:"Five bars of heights "+data.join(", ")}>
      {data.map((n,i)=>{
        const u=level?mean:n;
        return <g key={i} transform={"translate("+(25+pitch*(i+.5))+" 215)"}>
          <rect x={-.32*pitch} y={-7.4*u} width={.64*pitch} height={7.4*u} className={vote&&total(data)>0&&n===Math.max(...data)?s.b:s.a}/>
          <text y={-7.4*u-10}>{u}</text>
          <text y="34">{vote?sports[i]:i+1}</text>
        </g>;
      })}
      <path d="M22 215H498" className={s.axis}/>
      {level&&<path d={"M22 "+(215-mean*7.4)+"H498"} className={s.mean}/>}
    </svg>
    {vote?<button type="button" onClick={()=>change(1,Math.max(data[0],data[2]))}>Tie Cycle with its top rival</button>:
      <button type="button" onClick={()=>change(5,+!level)}>{level?"Restore readings":"Level the bars"}</button>}
  </>;
}

function Order({values:v,change}:Props){
  const data=sixth(v),order=v[6]?sorted(data):data;
  const mid=(data.length-1)/2;
  return <>
    <svg role="img" viewBox="0 0 520 173" aria-label={(v[6]?"Ordered":"Unsorted")+" values "+order.join(", ")}>
      {order.map((n,i)=>{
        const active=v[6]&&Math.abs(i-mid)<=.5;
        return <g key={i} transform={"translate("+(260+81*(i-mid))+" 49)"}>
          <text y="-18">{i+1}</text>
          <rect x="-35" width="70" height="77" rx="7" className={active?s.b:s.a}/>
          <text y="46">{n}</text>
          {!!active&&<path d="M0 114V87l-9 10m9 -10l9 10" className={s.axis}/>}
        </g>;
      })}
    </svg>
    <p>Position above · value inside</p>
    <button type="button" onClick={()=>change(6,1-v[6])}>{v[6]?"Original order":"Sort cards"}</button>
    <button type="button" onClick={()=>change(5,data.length===5?10:-1)}>{data.length===5?"Include a sixth":"Use five"}</button>
  </>;
}

function Stems({values:[n,d],change}:Props){
  const list=stemList(n);
  return <>
    <table>
      <caption>{d?"Key · 2 | 7 means 2.7":"Key · 2 | 7 means 27"}</caption>
      <thead><tr><th scope="col">Stem</th><th scope="col">Leaves</th></tr></thead>
      <tbody>{[1,2,3].map(i=><tr key={i}>
        <th scope="row">{i}</th><td className={s.leaf}>{list.filter(x=>Math.floor(x/10)===i).map(x=>x%10).join(" ")}</td>
      </tr>)}</tbody>
    </table>
    <svg role="img" viewBox="0 0 520 143" aria-label={"Ordered dot plot of "+list.map(x=>d?x/10:x).join(", ")}>
      <path className={s.axis} d="M20 92H500"/>
      {[10,15,20,25,30,35,40].map(x=><text key={x} x={20+16*(x-10)} y="126">{d?x/10:x}</text>)}
      {list.map((x,i)=><circle key={i} cx={20+16*(x-10)} cy={79-18*(i-list.indexOf(x))} r="7" className={x===n&&list.lastIndexOf(x)===i?s.last:s.point}/>)}
    </svg>
    <button type="button" onClick={()=>change(1,1-d)}>{d?"Use units":"Use tenths"}</button>
    <button type="button" onClick={()=>change(0,n===21?14:21)}>Change the new leaf</button>
  </>;
}

function Strip({model,values:[a,b],change}:Props){
  const unusual=model==="avExtreme",data=unusual?extreme(a):changed(a,b);
  const {middle,mean}=central(data),lo=unusual?0:-10;
  const step=unusual?Math.max(2,Math.ceil(a/5)):12;
  const x=(v:number)=>40+440*(v-lo)/(5*step);
  const show=!unusual||b;
  return <>
    <p>{unusual?"Readings":"Original · 1, 3, 3, 5, 8 → new"} · {data.join(", ")}</p>
    <svg role="img" viewBox="0 0 520 251" aria-label={"One reading per row. "+data.join(", ")+(show?". Mean "+mean+", median "+middle:"")}>
      {data.map((n,i)=><g key={i}>
        <path d={"M40 "+(29+i*36)+"H480"} className={s.axis} opacity=".35"/>
        <circle cx={x(n)} cy={29+i*36} r="10" className={i===4&&unusual?s.last:s.point}/>
      </g>)}
      {!!show&&<>
        <path d={"M"+x(middle)+" 9V192"} className={s.median}/>
        <path d={"M"+x(mean)+" 9V192"} className={s.mean}/>
      </>}
      <path d="M40 199H480" className={s.axis}/>
      {Array.from({length:6},(_,i)=><g key={i}>
        <path d={"M"+(40+i*88)+" 199v8"} className={s.axis}/>
        <text x={40+i*88} y="237">{lo+i*step}</text>
      </g>)}
    </svg>
    {!!show&&<p>Solid line · median {middle} &nbsp; Dashed line · mean {mean}</p>}
    {unusual?<>
      <button type="button" onClick={()=>change(1,1-b)}>{b?"Hide centres":"Show centres"}</button>
      <button type="button" onClick={()=>change(0,a===80?5:80)}>{a===80?"Try 5":"Try 80"}</button>
    </>:<button type="button" onClick={()=>change(1,-b||5)}>Change the shift</button>}
  </>;
}

function Groups({model,values:v,change}:Props){
  const gap=model==="avGap";
  const [a,x,b,y]=gap?[v[0]-1,v[2],v[0],v[1]]:v;
  const mean=gap?0:pool(v).mean,k=460/(a+b);
  const scale=179/Math.max(1,x,y);
  const label=gap?["Earlier","Target"]:["Group A","Group B"];
  return <>
    <table>
      <caption>{gap?"One extra observation":"Group size and average"}</caption>
      <thead><tr><th scope="col">Set</th><th scope="col">Count</th><th scope="col">Mean</th><th scope="col">Total</th></tr></thead>
      <tbody>{[[a,x],[b,y]].map(([n,m],i)=><tr key={i}><th scope="row">{label[i]}</th><td>{n}</td><td>{m}</td><td>{n*m}</td></tr>)}</tbody>
    </table>
    <svg role="img" viewBox="0 0 520 246" aria-label={label[0]+" total "+a*x+", "+label[1]+" total "+b*y+(gap?"":" with a dashed pooled mean")}>
      <rect x="30" y={202-x*scale} height={x*scale} width={a*k} className={s.a}/>
      <rect x={30+a*k} y={202-y*scale} height={y*scale} width={b*k} className={s.b}/>
      <path d="M30 202H490" className={s.axis}/>
      {!gap&&<path d={"M20 "+(202-mean*scale)+"H500"} className={s.mean}/>}
      <text x={30+a*k/2} y="236">{gap?"Earlier":"A"}</text>
      <text x={490-b*k/2} y="236">{gap?"Target":"B"}</text>
    </svg>
    <p>Width = count · height = mean · area = total</p>
    {gap?<button type="button" onClick={()=>change(1,x)}>Keep the same mean</button>:
      <button type="button" onClick={()=>change(2,a)}>Equal group sizes</button>}
  </>;
}

export default function AveragesLab(props:Props){
  const {model}=props;
  return <div className={s.lab}>
    {model==="avShare"||model==="avVotes"?<Bars {...props}/>:model==="avOrder"?<Order {...props}/>:model==="avStem"?<Stems {...props}/>:
      model==="avExtreme"||model==="avChange"?<Strip {...props}/>:<Groups {...props}/>}
  </div>;
}
