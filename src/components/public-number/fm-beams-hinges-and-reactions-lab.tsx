import type {ActivityProps} from "@/lib/public-activities";
import {beamTrial,fmBeamsLabs,type FMBeamsModel} from "@/lib/public-fm-beams-hinges-and-reactions-tools";
import {Investigation} from "./fm-investigation";
import {motionValue as f} from "@/lib/public-m1-motion";
import {copper,jade,paper} from "./am-vector-plane";

function Arrow({x,y,angle,name,ending=false,off=false}:{x:number;y:number;angle:number;name:string;ending?:boolean;off?:boolean}){
  const k=ending?-1:1;
  return <g data-load={name}>
    {off?<circle cx={x} cy={y} r="5" fill={paper} stroke="currentColor" strokeWidth="2"/>:
      <g transform={"translate("+x+" "+y+") rotate("+angle*180/Math.PI+") translate("+(ending?-44:0)+" 0)"}>
        <path d="M0 0H42" stroke={name==="W"||name==="P"?copper:jade} strokeWidth="4"/>
        <path d="M44 0L31 -6V6Z" fill={name==="W"||name==="P"?copper:jade}/>
      </g>}
    <text x={x+k*61*Math.cos(angle)} y={y+k*61*Math.sin(angle)+6}>{name}</text>
  </g>;
}
export default function FMBeamsLab({model,values,change}:ActivityProps<FMBeamsModel>){
  const d=beamTrial(model,values),pin=d.kind==="cable",scale=pin?(d.y?31:34):40;
  const x0=pin?(d.y?162:84):60,y0=pin?(d.y?221:182):163;
  const x1=x0+scale*(pin?d.x:8),y1=y0-scale*(pin?d.y:0),q=d.s/(pin?d.L:8);
  const down=Math.PI/2;
  return <Investigation title={pin?"Hinge H and tension T":"Vertical support reactions"} notes={d}
    activity={fmBeamsLabs[model]} values={values} change={change} label={d.control}>
    <text x="220" y="48">{pin?"x right · y up":"A and B below · W at centre"}</text>
    <path stroke="currentColor" strokeWidth="5" d={"M"+x0+" "+y0+"L"+x1+" "+y1}/>
    <Arrow name="W" x={(x0+x1)/2} y={(y0+y1)/2} angle={down}/>
    <Arrow name="P" x={x0+q*(x1-x0)} y={y0+q*(y1-y0)} angle={down} ending/>
    {pin?<>
      <Arrow name="T" ending={d.y>0} x={x1} y={y1} angle={Math.atan2(-d.ty,d.tx)}/>
      <Arrow name="H" x={x0} y={y0} angle={Math.atan2(-d.hy,d.hx)} ending/>
      <circle cx={x0} cy={y0} r="6" fill={paper} stroke="currentColor" strokeWidth="2"/>
    </>:<>
      {([["A",d.a,d.A],["B",d.b,d.B]] as const).map(([name,x,R])=>
        <Arrow key={name} name={name} x={x0+x*scale} y={y0} angle={R>=0?-down:down} ending={R>=0} off={R===0}/>)}
      <text x="220" y="269">{d.state}</text>
    </>}
    <text x="220" y={pin?321:304}>{pin?"Arrows show force directions":"Open circle means zero reaction"}</text>
  </Investigation>;
}
