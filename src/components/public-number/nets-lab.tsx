import type {ActivityProps} from "@/lib/public-activities";
import {foldNet,locations,regularSolid,tiles,type NetsModel} from "@/lib/public-nets-tools";
import {camera,type Point3} from "@/lib/public-solid-view";
import {SolidTurn,TurnStage} from "@/components/public-number/solid-turn";
import s from "./nets-lab.module.css";

function Folding({layout,fold,turn,index}:{layout:number;fold:number;turn:number;index:number}){
  const project=camera(turn,fold*0.32);
  const faces=foldNet(layout,fold).map((tile,i)=>({
    i,corners:tile.corners.map(project),centre:project(tile.centre),facing:project(tile.normal)[2]
  })).sort((a,b)=>a.centre[2]-b.centre[2]);
  const points=faces.flatMap(f=>f.corners);
  const range=(axis:number)=>{
    const values=points.map(p=>p[axis]);
    const lo=Math.min(...values),hi=Math.max(...values);
    return {mid:(lo+hi)/2,length:hi-lo};
  };
  const x=range(0),y=range(1),k=Math.min(464/Math.max(.01,x.length),224/y.length);
  const xy=([u,v]:Point3)=>[260+k*(u-x.mid),132-k*(v-y.mid)];
  return <>{faces.map(({i,corners,centre,facing})=>{
    const [cx,cy]=xy(centre),selected=i===index;
    const overlap=fold===90&&layout===3&&(i===4||i===5);
    if(overlap&&i===(index===5?4:5))return null;
    const label=overlap?"E/F":tiles[i];
    const letters=fold===90||fold===0;
    return <g key={i}>
      <polygon points={corners.map(p=>xy(p).join(",")).join(" ")} fill="var(--page)" stroke="currentColor" strokeWidth={2}/>
      <polygon points={corners.map(p=>xy(p).join(",")).join(" ")} fill={selected||overlap?"var(--copper)":"var(--jade)"} opacity={selected ? .4 : .09+.13*Math.abs(facing)}/>
      {letters&&facing>.42&&<text x={cx} y={cy+8}>{label}</text>}
      {selected&&<g stroke="var(--copper)" strokeWidth={5}>
        <polyline points={corners.slice(0,2).map(p=>xy(p).join(",")).join(" ")}/>
        <circle cx={xy(corners[0])[0]} cy={xy(corners[0])[1]} r={5} fill="var(--page)"/>
      </g>}
    </g>;
  })}</>;
}

export default function NetsLab({model,values,change}:ActivityProps<NetsModel>){
  const [a,b,turn,d]=values;
  const pick=(i:number,v:number,name:string)=><button key={name} type="button" aria-pressed={values[i]===v} onClick={()=>change(i,v)}>{name}</button>;
  const rotate=(angle:number)=>change(2,angle);
  if(model==="netCount"){
    const mesh=regularSolid(a,!!b);
    const label=(b?"Pyramid":"Prism")+" with a "+a+"-sided base";
    return <div className={s.lab}>
      <p>{label} · hidden edges dashed</p>
      <SolidTurn mesh={mesh} turn={turn} rotate={rotate} label={label} accent={b?0:1} overlay={({visible,point})=>{
        const front=new Set(visible.map(f=>f.index));
        const drawn=new Set<string>();
        const hidden=[];
        for(const [index,face] of mesh.faces.entries()){
          if(front.has(index))continue;
          for(const [j,u] of face.entries()){
            const v=face[(j+1)%face.length],key=[Math.min(u,v),Math.max(u,v)].join("-");
            if(drawn.has(key)||visible.some(f=>mesh.faces[f.index].includes(u)&&mesh.faces[f.index].includes(v)))continue;
            drawn.add(key);
            hidden.push(<polyline key={key} points={point(mesh.points[u])+" "+point(mesh.points[v])}/>);
          }
        }
        return <g fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 5" opacity=".65">{hidden}</g>;
      }}/>
      <div className={s.keys}>{pick(1,0,"Prism")}{pick(1,1,"Pyramid")}<button type="button" onClick={()=>change(0,a===10?3:a+1)}>Next base</button></div>
    </div>;
  }
  const plan="A B C D in a row · E above B · F "+locations[a-1];
  return <div className={s.lab}>
    <p>{plan}</p>
    <TurnStage turn={turn} rotate={rotate} label={plan+". Fold "+b+"°. Marked top edge and top left corner of "+tiles[d-1]}>
      <Folding layout={a} fold={b} turn={turn} index={d-1}/>
    </TurnStage>
    <div className={s.keys}>{pick(1,0,"Flat")}{pick(1,45,"Half fold")}{pick(1,90,"Close cube")}{pick(2,0,"Front view")}</div>
    <p>Trace face {tiles[d-1]} · dot at its original top left</p>
    <div className={s.keys}>{[...tiles].map((name,i)=>pick(3,i+1,name))}</div>
    <div className={s.keys}>{locations.map((name,i)=>pick(0,i+1,"F "+name))}</div>
  </div>;
}
