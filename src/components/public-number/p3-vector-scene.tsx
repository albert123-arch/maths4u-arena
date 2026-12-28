import {camera} from "@/lib/public-solid-view";
import type {Scene,V} from "@/lib/public-p3-space";
import {RailPlot,jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Props={scene:Scene;turn:number;move:(n:number)=>void;title:string;desc:string;caption:string};
type XY=[number,number];

export function VectorScene({scene,turn,move,title,desc,caption}:Props){
  const rotate=camera(turn*30+15,28);
  const view=([x,y,z]:V)=>rotate([x,z,-y]);
  const all=[...scene.segments.flatMap(([a,b])=>[a,b]),...scene.points.map(p=>p[1]),...scene.faces?.flat()??[]];
  const centre=[0,1,2].map(n=>{
    const values=all.map(p=>p[n]);return (Math.min(...values)+Math.max(...values))/2;
  });
  const scale=115/Math.max(.1,...all.map(p=>Math.hypot(...p.map((v,i)=>v-centre[i]))));
  const project=(p:V):XY=>{
    const [x,y]=view([p[0]-centre[0],p[1]-centre[1],p[2]-centre[2]]);
    return [253+scale*x,175-scale*y];
  };
  const pins=scene.points.map(p=>project(p[1]));
  const used:XY[]=[];
  const lines=scene.segments.map(([a,b])=>[project(a),project(b)]);
  function label(p:XY){
    let best:XY=p,score=Infinity;
    for(const r of [17,27,40,56,72])for(let i=0;i<12;i++){
      const a=i*Math.PI/6,q:XY=[p[0]+r*Math.cos(a),p[1]+r*Math.sin(a)];
      if(q[0]<117||q[0]>416||q[1]<48||q[1]>311)continue;
      let cost=r;
      if(used.some(([x,y])=>Math.abs(x-q[0])<27&&Math.abs(y-q[1])<26))cost+=10000;
      if(pins.some(([x,y])=>Math.hypot(x-q[0],y-q[1])<15))cost+=500;
      for(const [[x,y],[u,v]] of lines){
        const k=Math.max(0,Math.min(1,((q[0]-x)*(u-x)+(q[1]-y)*(v-y))/((u-x)**2+(v-y)**2||1)));
        if(Math.hypot(x+k*(u-x)-q[0],y+k*(v-y)-q[1])<11)cost+=24;
      }
      if(cost<score){score=cost;best=q}
    }
    used.push(best);return best;
  }
  const basis:V[]=[[1,0,0],[0,1,0],[0,0,1]];
  return <RailPlot title={title} desc={desc+" Rotation "+turn*30+" degrees."} caption={caption}
    lo={0} hi={12} probe={turn} move={move} formatTick={n=>n*30+"°"}>
    {basis.map((b,n)=>{
      const [x,y]=view(b),d=Math.hypot(x,y),u=x/d,v=-y/d;
      return <g key={n}>
        <path className={s.axis} d={"M55 98l"+u*29+" "+v*29}/>
        <circle cx={55+u*29} cy={98+v*29} fill="currentColor" r="2.5"/>
        <text x={55+u*43} y={104+v*43}>{"xyz"[n]}</text>
      </g>;
    })}
    {scene.faces?.map((f,i)=><polygon key={i} points={f.map(p=>project(p).join(",")).join(" ")} fill={jade} opacity=".13"/>)}
    {scene.segments.map(([, ,kind],i)=>{
      const [[x,y],[u,v]]=lines[i],d=Math.hypot(u-x,v-y);
      if(d<.01)return null;
      const arrow=kind==="arrow"||kind==="second",h=arrow?Math.min(d*.5,14):0;
      const colour=kind==="second"?copper:kind==="arrow"||kind==="line"?jade:"currentColor";
      return <g key={i} transform={"translate("+x+" "+y+") rotate("+Math.atan2(v-y,u-x)*180/Math.PI+")"}>
        <path stroke={colour} d={"M0 0H"+(d-h*.8)} strokeWidth={arrow?4:kind==="line"?3:1.8}
          opacity={kind==="edge"?.58:1} strokeDasharray={kind==="guide"?"5 4":undefined}/>
        {arrow&&<path fill={colour} d={"M"+d+" 0l-"+h+" "+h*.44+"v-"+h*.88+"Z"}/>}
      </g>;
    })}
    {scene.points.map(([name],i)=>{
      const [x,y]=pins[i],[u,v]=label(pins[i]);
      return <g key={name} data-vertex={name}>
        {Math.hypot(x-u,y-v)>22&&<path className={s.grid} d={"M"+x+" "+y+"L"+u+" "+v}/>}
        <circle cx={x} cy={y} r="3" fill="currentColor"/>
        <text x={u} y={v+6} stroke={paper} strokeWidth="4" paintOrder="stroke">{name}</text>
      </g>;
    })}
  </RailPlot>;
}

export function TurnButtons({turn,change}:{turn:number;change:(n:number)=>void}){
  return <div>
    <button type="button" onClick={()=>change(turn?turn-1:11)}>Turn left</button>
    <span> Drag to turn </span>
    <button type="button" onClick={()=>change(turn===12?1:turn+1)}>Turn right</button>
  </div>;
}
