import type {ActivityProps} from "@/lib/public-activities";
import {frictionTrial,fmContactsLabs,type FMContactsModel} from "@/lib/public-fm-contact-forces-and-limiting-friction-tools";
import {Investigation} from "./fm-investigation";
import {jade,copper,paper} from "./am-vector-plane";
import {motionValue as f} from "@/lib/public-m1-motion";

function gauge(y:number,F:number,cap:number,label:string){
  const scale=2.6;
  return <g transform={"translate(220 "+y+")"}>
    <text y="-20">{label+" = "+f(F)+" N"}</text>
    <path d="M-185 0H185" stroke="currentColor"/>
    {cap>=0&&<rect x={-scale*cap} y="-8" width={2*scale*cap} height="16" fill={jade} fillOpacity=".3" stroke={jade} strokeWidth="2"/>}
    <path d="M0 -13V13" stroke="currentColor" strokeWidth="2"/>
    <circle cx={scale*F} r="7" fill={copper} stroke={paper} strokeWidth="2"/>
    <text y="34">{cap<0?"No normal support":"Limit ±"+f(cap)+" N"}</text>
  </g>;
}

export default function FMContactsLab({model,values,change}:ActivityProps<FMContactsModel>){
  const d=frictionTrial(model,values),[step]=values;
  const ladder=d.H>0,angle=model==="fmContactsSlope"?-36.87:0;
  const force=(x:number,y:number,dx:number,dy:number,color=copper)=>{
    const size=Math.hypot(dx,dy);
    if(!size)return null;
    return <g transform={"translate("+x+" "+y+") rotate("+Math.atan2(dy,dx)*180/Math.PI+")"}>
      <path d={"M0 0H"+size} stroke={color} strokeWidth="4"/>
      <path d="M0 0L-10 -5V5Z" transform={"translate("+size+" 0) scale("+Math.min(1,size/10)+")"} fill={color}/>
    </g>;
  };
  return <Investigation title="Required friction and limits" notes={d} label={d.control} activity={fmContactsLabs[model]} values={values} change={change}>
    <text x="220" y="47">Dot in band · friction possible</text>
    {ladder?<g>
      <path d="M102 154H260V60" fill="none" stroke="currentColor" strokeWidth="3"/>
      <path d="M200 153L259 74" fill="none" stroke={jade} strokeWidth="6"/>
      {force(200,153,d.F,0)}{force(259,74,-d.H,0,jade)}{force(200,153,0,-d.N*.7,jade)}
      {force(230,114,0,36,"currentColor")}{force(259,74,0,-d.Y*.45)}
      {model==="fmContactsLadder"&&force(200+59*step/16,153-79*step/16,0,23)}
    </g>:<g transform={"translate(220 129) rotate("+angle+")"}>
      <path d="M-100 0H100" stroke="currentColor" strokeWidth="3"/>
      <rect x="-32" y="-46" width="64" height="45" fill={jade} fillOpacity=".2" stroke={jade} strokeWidth="3"/>
      {force(0,0,d.F*2,0)}
      {force(0,0,0,-Math.max(0,d.N)*.55,jade)}
    </g>}
    <g data-balance={d.status}>
      {gauge(211,d.F,d.cap,"Base F")}
      {d.wall?gauge(291,d.Y,d.upper,"Wall F"):<>
        <text x="220" y="289">Normal = {f(d.N)} N</text>
        <text x="220" y="316">{d.status}</text>
      </>}
    </g>
  </Investigation>;
}
