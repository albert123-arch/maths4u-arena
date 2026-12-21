import type { Experiment } from "@/lib/measurement-index";
import { project, projectedFaces, solidFaces, type Projection } from "@/lib/measurement-geometry";
import { sectorValues, setups } from "@/lib/measurement-labs";

const ink="#153753", edge="#12695f", accent="#b74b12";
const paint=["#9cd9d4","#c0e0fd","#5ebbb4","#ffcc89"];
export type Orientation={view:Projection;angle:number;fold:number;tip:boolean};
export const initialView:Orientation={view:"Rotate",angle:32,fold:1,tip:false};

function plane(key:Experiment,i:number) {
  switch(key) {
    case "metric": case "units": {
      const scale=key==="units"?"1 mm":["0.125 m","12.5 cm","125 mm"][i];
      return <>
        <text x="210" y="52">10 equal steps</text>
        {Array.from({length:10},(_,k)=><rect key={k} x={40+34*k} y="90" width="34" height="42" fill={k%2?paint[1]:paint[0]} stroke={ink}/>)}
        <path d="M40 144v12h34v-12" fill="none" stroke={ink} strokeWidth="2"/>
        <text x="82" y="181">{scale}</text>
        <text x="210" y="221">{key==="metric"?"Whole cable · 1.25 m":"One edge · 1 cm"}</text>
      </>;
    }
    case "flat": case "edges": {
      const trap=key==="flat", base=trap?12:8,h=trap?6:4,k=trap?22:26;
      const top=trap?Number(setups.flat.options[i]):base, shift=trap?(base-top)/2:3*i;
      const x=trap?78:60,y=181-h*k;
      return <>
        <polygon points={[x,181,x+base*k,181,x+(shift+top)*k,y,x+shift*k,y].join(" ")} stroke={ink} strokeWidth="3" fill={paint[0]}/>
        <path d={"M210 "+y+"V181"} stroke={accent} strokeDasharray="6 4" strokeWidth="2"/>
        <path d="M210 170h11v11" stroke={ink} fill="none" strokeWidth="2"/>
        <text x={x+(shift+top/2)*k} y={y-13}>{top} cm</text>
        <text x={x+base*k/2} y="209">{base} cm</text>
        <text x="220" textAnchor="start" y={(181+y)/2}>{h} cm</text>
        {!trap&&<text x={x+shift*k/2-7} y="131" textAnchor="end">{i?5:4} cm</text>}
      </>;
    }
    case "notch": {

      return <>
        <rect x="50" y="24" width="256" height="192" stroke={accent} strokeDasharray="6 4" fill="#ffedce"/>
        <path d={i?"M50 24H138V88H218V24H306V216H50Z":"M50 24H226V88H306V216H50Z"} stroke={ink} strokeWidth="3" fill={paint[0]}/>
        <text x={i?178:266} y="61">5 × 4</text>
        <text x="178" y="239">16 cm</text><text x="351" y="140">12 cm</text>
      </>;
    }
    case "circles": case "sectors": {
      const {r,theta}=sectorValues(key,i), t=theta*Math.PI/180;
      const arc="M305 123 A96 96 0 "+(theta>180?1:0)+" 0 "+(209+96*Math.cos(t))+" "+(123-96*Math.sin(t));
      return <>
        <circle cx="209" cy="123" r="96" fill="#edf4fa" stroke={ink} strokeWidth="2"/>
        <path d={arc+"L209 123Z"} fill={paint[0]} stroke={ink} strokeWidth="2"/>
        <path d={arc} fill="none" stroke={accent} strokeWidth="5"/>
        <circle cx="209" cy="123" r="4" fill={ink}/>
        <text x="56" y="59">{theta}°</text>
        <text x="350" y="128">{r} cm</text>
      </>;
    }
  }
}

type DrawingProps = {
  topic:Experiment; index:number; length?:number; orientation?:Orientation;
};
export function MeasureDrawing({topic,index,length=5,orientation=initialView}:DrawingProps){
  const {view,angle,fold,tip}=orientation;
  const {options,label,spatial}=setups[topic];
  const solid=spatial && !(topic==="units" && index===0);
  const description=label+" · "+options[index]+(solid?" · "+view+" view":"")+
    (topic==="prisms"?" · length "+length+" cm":"")+
    (topic==="prism-surface"?" · "+Math.round(fold*100)+"% folded":"")+
    (topic==="frustum"&&tip?" · original cone restored":"");
  if(!solid) return <svg viewBox="0 0 420 255" role="img" aria-label={description} fill={ink} textAnchor="middle" fontSize="18" fontWeight="600">
    {plane(topic,index)}
  </svg>;

  const mesh=solidFaces(topic,index,length,fold,tip);
  const projector=project(view,angle);
  const faces=projectedFaces(mesh,projector,(topic==="prism-surface"&&fold<1) ||
    (topic==="units"&&index===1) || (topic==="spheres"&&index===1));
  const points=mesh.flatMap(face=>face.corners.map(projector));
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const left=Math.min(...xs),top=Math.min(...ys),w=Math.max(...xs)-left,h=Math.max(...ys)-top;
  const scale=Math.min(340/Math.max(.01,w),197/Math.max(.01,h));
  const path=(points:typeof mesh[number]["corners"])=>"M"+points.map(([x,y])=>
    (210+(x-left-w/2)*scale).toFixed(1)+","+(116+(y-top-h/2)*scale).toFixed(1)).join("L")+"Z";
  const caption=topic==="units"?(index===1?"10 × 10 squares":"10 layers of 100 cubes"):
    topic==="prisms"?"End 6 × 4 cm · length "+length+" cm":
    topic==="prism-surface"?"End sides 3, 4, 5 cm · length "+options[index]+" cm":
    topic==="pyramid"?"Vertical "+(index?8:4)+" cm · face height "+(index?10:5)+" cm":
    topic==="frustum"?"Bottom radius 8 cm · height 6 cm":
    topic==="spheres"?"Radius 6 cm · "+options[index]:"Radius 3 cm · cylinder height 8 cm";
  // Batch the grid and curved surfaces into paths to avoid hundreds of DOM nodes.
  const groups:{tone:number;wire?:boolean;d:string}[]=[];
  for(const face of faces){
    const last=groups.at(-1);
    if(last && last.tone===face.tone && last.wire===face.wire)last.d+=path(face.points);
    else groups.push({tone:face.tone,wire:face.wire,d:path(face.points)});
  }
  return <svg viewBox="0 0 420 255" role="img" aria-label={description+". "+caption}>
    <g strokeLinejoin="round">{groups.map(({tone,wire,d},k)=>
      <path key={k} d={d} fill={paint[tone]} stroke={wire?edge:ink} strokeWidth={wire ? 0.65 : topic==="units"?1:2.2}/>)}</g>
    {faces.length===0&&<path d={"M"+(210-w*scale/2)+" "+(116-h*scale/2)+"L"+(210+w*scale/2)+" "+(116+h*scale/2)} stroke={ink} strokeWidth="3"/>}
    {topic==="prism-surface"&&fold===0&&view==="Top"&&
      <g textAnchor="middle" fontSize="15" fontWeight="700" fill={ink}>
        {[3,4,5].map((width,j)=><text key={width} x={210+[-4.5,-1,3.5][j]*scale} y="121">{width}</text>)}
      </g>}
    <text x="210" y="243" textAnchor="middle" fontSize="16" fontWeight="600" fill={ink}>{caption}</text>
  </svg>;
}
