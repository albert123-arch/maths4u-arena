import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {intervalData,rayData,type InequalitySetsModel} from "@/lib/public-s8-inequalities-tools";

export default function InequalitySetsLab({model,values:v,change}:ActivityProps<InequalitySetsModel>){
  const ray=model==="s8Ray",both=model==="s8Both";
  const data=intervalData(ray?[v[0]-1,v[0]+1,0,0,v[3]]:v);
  const {a,b,l,r,x,empty,list}=data,edge=rayData(v);
  const left=Math.floor(Math.min(a,b,x))-1,right=Math.ceil(Math.max(a,b,x))+1;
  const px=(n:number)=>20+(n-left)*312/(right-left);
  const y=both?128:72,close=a<b&&px(b)-px(a)<12;
  const rule=ray?edge.rule:data.rule;
  const status=ray?x+(edge.inside?" belongs":" is outside"):data.verdict;
  const cap=(n:number,inc:number,h:number)=><circle cx={px(n)} cy={h} r="5" stroke="currentColor" strokeWidth="2" fill={inc?"currentColor":"var(--page)"}/>;
  function half(n:number,inc:number,greater:number,h:number){
    const end=greater?340:12,d=greater?-8:8;
    return <g>
      <path className={s.line} d={"M"+px(n)+" "+h+"H"+end+"m"+d+" -6l"+(-d)+" 6l"+d+" 6"}/>
      {cap(n,inc,h)}
    </g>;
  }
  const ticks=Array.from({length:right-left+1},(_,i)=>left+i);
  const step=Math.ceil(ticks.length/8);
  return <div className={s.lab}>
    <p>{rule}</p>
    <svg viewBox={"0 0 352 "+(y+90)} role="img" aria-label={rule+". "+status+(both?". Two rays above their overlap.":"")}>
      {both&&<>{half(a,l,1,19)}{half(b,r,0,53)}</>}
      <path d={"M10 "+y+"H342"} className={s.axis}/>
      {ticks.map(n=><g key={n} transform={"translate("+px(n)+" "+y+")"}>
        <path d="M0 -6v12" className={s.axis}/>
        {n%step===0&&<text y="28" textAnchor="middle">{n}</text>}
      </g>)}
      {ray?half(edge.edge,edge.include,edge.greater,y):!empty&&<>
        <path className={s.line} d={"M"+px(a)+" "+y+"H"+px(b)}/>
        {close&&<path className={s.axis} d={"M"+px(a)+" "+y+"l-8 -12M"+px(b)+" "+y+"l8 -12"}/>}
        {close?<>{cap(a-8*(right-left)/312,l,y-12)}{cap(b+8*(right-left)/312,r,y-12)}</>:<>{cap(a,l,y)}{cap(b,r,y)}</>}
      </>}
      <path className={s.span} d={"M"+px(x)+" "+(y-42)+"v30m-5 -6l5 6l5 -6"}/>
      {!ray&&!!v[5]&&list.map(n=><rect key={n} x={px(n)-4} y={y+39} width="8" height="8" fill="currentColor"/>)}
      <text x="176" y={y+75} textAnchor="middle">{status}</text>
    </svg>
    {!ray&&empty&&<p>No value meets both conditions.</p>}
    {!ray&&!!v[5]&&<p aria-live="polite">Integers ({list.length}) · {list.join(", ")||"none"}</p>}
    {ray?<><button type="button" onClick={()=>change(3,edge.edge)}>Test boundary</button>
      <button type="button" onClick={()=>change(2,1-edge.include)}>{edge.include?"Exclude boundary":"Include boundary"}</button>
      <button type="button" onClick={()=>change(1,1-edge.greater)}>Reverse direction</button></>:<>
      <button type="button" onClick={()=>change(2,1-l)}>{l?"Open lower end":"Close lower end"}</button>
      <button type="button" onClick={()=>change(3,1-r)}>{r?"Open upper end":"Close upper end"}</button>
      <button type="button" onClick={()=>change(5,1-v[5])}>{v[5]?"Hide integers":"Mark integers"}</button>
    </>}
  </div>;
}
