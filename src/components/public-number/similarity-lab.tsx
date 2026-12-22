import type {ActivityProps} from "@/lib/public-activities";
import type {SimilarityModel} from "@/lib/public-similarity-tools";
import {boxMesh,projectSolid,type Point3} from "@/lib/public-solid-view";
import {surfaceMesh} from "@/lib/public-solid-mesh";
import {TurnStage} from "@/components/public-number/solid-turn";
import s from "./similarity-lab.module.css";

type Props=ActivityProps<SimilarityModel>;

function frame(x:number,degrees:number,size:number,turn:number){
  const angle=degrees*Math.PI/180,r=turn*Math.PI/180;
  const a=Math.cos(angle),h=Math.sin(angle);
  return [[-1-a,h],[1-a,h],[1+a,-h],[a-1,-h]].map(([u,v])=>[
    x+size*(u*Math.cos(r)-v*Math.sin(r)),127+size*(u*Math.sin(r)+v*Math.cos(r))
  ]);
}

function Plane({model,values:[a,b,c,d],change}:Props){
  if(model==="shapeHinge")return <>
    <svg role="img" viewBox="0 0 520 264" aria-label={"Two rhombi with marked angles "+a+" and "+b+" degrees"}>
      {[frame(126,a,39,0),frame(394,b,39*c/100,d)].map((p,i)=><g key={i}>
        <polygon points={p.join(" ")} className={i?s.b:s.a}/>
        <circle cx={p[0][0]} cy={p[0][1]} r="6" className={s.dot}/>
        <circle cx={p[1][0]} cy={p[1][1]} r="6" fill="var(--page)" stroke="currentColor" strokeWidth="2"/>
        <text x={i?394:126} y="258">{i?"P = "+b:"A = "+a}°</text>
      </g>)}
    </svg>
    <p>Solid dot A or P · hollow dot B or Q</p>
    <button type="button" onClick={()=>change(1,a)}>Match angles</button>
    <button type="button" onClick={()=>change(3,(d+90)%360)}>Turn 90°</button>
  </>;
  if(model==="shapeLength"){
    const sizes=[a,b,c,c*b/a],unit=400/Math.max(...sizes);
    return <>
      <svg role="img" viewBox="0 0 520 244" aria-label={"A and B have corresponding lengths "+a+" and "+b+". The other length of A is "+c}>
        {sizes.map((n,i)=><g key={i} transform={"translate(68 "+(10+i*51+(i>1?24:0))+")"}>
          <text x="-36" y="26">{i%2?"B":"A"}</text>
          <rect width={unit*n} height="34" className={i%2?s.b:s.a}/>
          <text x={unit*n+24} y="26">{i===3?"?":n}</text>
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(1,a)}>Match A</button>
      <button type="button" onClick={()=>change(1,b===12?1:b+1)}>Change B</button>
    </>;
  }
  if(model==="shapeTiles"){
    const k=208/Math.max(a,b);
    return <>
      <svg role="img" viewBox="0 0 520 266" aria-label={"Squares on a common grid with sides "+a+" and "+b}>
        {[a,b].map((n,i)=><g key={i} transform={"translate("+(130+i*260-n*k/2)+" "+(222-n*k)+")"}>
          <rect width={n*k} height={n*k} className={i?s.b:s.a}/>
          {!!c&&Array.from({length:n-1},(_,j)=><path key={j} className={s.line} d={"M"+(j+1)*k+" 0v"+n*k+" M0 "+(j+1)*k+"h"+n*k}/>)}
          <text x={n*k/2} y={n*k+33}>{i?"B":"A"} · {n} units</text>
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide grid":"Show grid"}</button>
    </>;
  }
  const r=117*a/(a+b);
  return <>
    <svg role="img" viewBox="0 0 520 260" aria-label={"Inner radius "+a+", border width "+b}>
      <circle r="117" cx="260" cy="130" className={s.b}/>
      <circle r={r} cx="260" cy="130" fill="var(--page)"/>
      <circle r={r} cx="260" cy="130" className={s.a}/>
      <path className={s.line} d={"M260 130H377 M260 124v12 M"+(260+r)+" 124v12"}/>
      <circle cx="260" cy="130" r="4" fill="currentColor"/>
    </svg>
    <p>Inner radius {a} · border {b} · outer radius {a+b}</p>
    <button type="button" onClick={()=>change(1,a)}>Match radius and width</button>
  </>;
}

function Parcels({model,values:[a,b,c,d],change}:Props){
  const back=model==="shapeRecover",turn=back?d:c,stretch=back?1:1+d;
  const dimensions=[[4*a,2*a,3*a],[4*b,2*b*stretch,3*b]];
  const diagonal=dimensions.map(v=>Math.hypot(...v));
  const caption=back?(c===2?"Surface area":"Volume")+" A : B = "+a**c+" : "+b**c:"Base lengths A : B = "+a+" : "+b;
  return <>
    <p>{caption}</p>
    <TurnStage turn={turn} rotate={v=>change(back?3:2,v)} label={caption+(stretch===2?" · second parcel stretched vertically":" · similar parcels")}>
      {dimensions.map(([w,h,l],i)=>{
        const view=projectSolid(boxMesh(w,h,l),turn,27);
        const scale=.91*diagonal[i]/Math.max(...diagonal);
        return <g key={i}>
          <g transform={"translate("+(130+i*260)+" 119) scale("+scale+") translate(-260 -131)"}>
            {view.visible.map(f=><polygon key={f.index} points={f.path} stroke="currentColor" strokeWidth="1.8" vectorEffect="non-scaling-stroke"
              fill={f.index===0?"var(--copper)":"var(--jade)"} fillOpacity={.2+.55*f.facing}/>)}
          </g>
          <text x={130+i*260} y="255">{i?"B":"A"}</text>
        </g>;
      })}
    </TurnStage>
    {back?<button type="button" onClick={()=>change(2,5-c)}>{c===2?"Give volume ratio":"Give area ratio"}</button>:
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Restore similarity":"Double B height only"}</button>}
  </>;
}

function Stack({values:[n,removed,turn],change}:Props){
  const rows=Math.max(n-removed,0);
  const view=projectSolid(boxMesh(n,n,n),turn,27);
  // Keep the original cube as the camera frame when a layer is taken away.
  const mesh=boxMesh(n,rows||1,n);
  const visible=projectSolid(mesh,turn,27).visible;
  const point=(p:Point3)=>view.point([p[0],p[1]-(n-rows)/2,p[2]]);
  return <>
    <p>{rows} of {n} layers · {n} units across</p>
    <TurnStage turn={turn} rotate={v=>change(2,v)} label={rows+" square layers of side "+n}>
      {rows?visible.map(({index,facing})=>{
        const face=mesh.faces[index].map(i=>mesh.points[i]);
        return <g key={index}>
          <polygon points={face.map(point).join(" ")} fill={index===0?"var(--copper)":"var(--jade)"} fillOpacity={.27+.5*facing} stroke="currentColor" strokeWidth="2"/>
          {[0,1].map(j=>{
            const p=face[j],q=face[j+1],r=face[(j+3)%4];
            const count=Math.hypot(...q.map((v,k)=>v-p[k]));
            return Array.from({length:count-1},(_,i)=>{
              const u=p.map((v,k)=>v+(i+1)*(q[k]-v)/count) as Point3;
              const v=r.map((w,k)=>w+u[k]-p[k]) as Point3;
              return <path key={i} className={s.line} d={"M"+point(u)+"L"+point(v)}/>;
            });
          })}
        </g>;
      }):<text x="260" y="140">No cubes left</text>}
    </TurnStage>
    <button type="button" onClick={()=>change(1,0)}>Rebuild cube</button>
    <button type="button" onClick={()=>change(1,n-1)}>Keep one layer</button>
  </>;
}

function Tip({values:[top,lower,turn,show],change}:Props){
  const mesh=surfaceMesh("svCone",[3,6]);
  const view=projectSolid(mesh,turn,19);
  const rim=mesh.seams[0],apex=mesh.points.at(-1)!;
  const cut=rim.map(i=>mesh.points[i].map((v,j)=>apex[j]+(v-apex[j])*top/(top+lower)) as Point3);
  const tip=view.point(apex),project=(i:number)=>view.point(mesh.points[i]);
  return <>
    <p>Tip height {top} · full height {top+lower}</p>
    <TurnStage turn={turn} rotate={v=>change(2,v)} label={"Cone cut at "+top+" of "+(top+lower)+" from the vertex"+(show?", tip in place":", tip removed")}>
      <polygon points={rim.map(project).join(" ")} className={s.a}/>
      {view.visible.filter(f=>f.index<rim.length).map(({index:i,facing})=>{
        const j=(i+1)%rim.length;
        const u=view.point(cut[i]),v=view.point(cut[j]);
        return <g key={i} fillOpacity={.45+.5*facing}>
          <polygon points={[project(rim[i]),project(rim[j]),v,u].join(" ")} fill="var(--jade)" stroke="var(--jade)" strokeWidth=".5"/>
          {!!show&&<polygon points={[u,v,tip].join(" ")} fill="var(--copper)" stroke="var(--copper)" strokeWidth=".5"/>}
          {i%9===0&&<path className={s.line} d={"M"+project(rim[i])+"L"+u+(show?"L"+tip:"")}/>}
        </g>;
      })}
      <polygon points={cut.map(view.point).join(" ")} fill={show?"none":"var(--page)"} stroke="currentColor" strokeWidth="2" strokeDasharray={show?"5 3":undefined}/>
    </TurnStage>
    <button type="button" onClick={()=>change(3,1-show)}>{show?"Remove tip":"Replace tip"}</button>
    <button type="button" onClick={()=>change(1,top)}>Cut halfway</button>
  </>;
}

export default function SimilarityLab(props:Props){
  const {model}=props;
  return <div className={s.lab}>
    <p>Experiment with these values. Use the measurements in the question for your answer.</p>
    {model==="shapeTip"?<Tip {...props}/>:model==="shapeStack"?<Stack {...props}/>:
      model==="shapeBoxes"||model==="shapeRecover"?<Parcels {...props}/>:<Plane {...props}/>}
  </div>;
}
