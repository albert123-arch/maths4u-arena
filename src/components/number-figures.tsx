import { pack, positions, stackFaces, type Branch } from "@/lib/number-experiments";
import { project, projectedFaces } from "@/lib/measurement-geometry";

const ink="#153465", teal="#08716c", amber="#b24408", pale="#e0ecff";
const sequence=(length:number)=>Array.from({length},(_,i)=>i);

export function NumberLine({index}:{index:number}) {
  const {name,value}=positions[index], x=(value+3)*38+26;
  return <svg viewBox="0 0 394 164" role="img" aria-label={name+" on the number line from negative three to six"}
    fill={ink} fontSize="16" textAnchor="middle">
    <path d="M12 88H382" stroke={ink} strokeWidth="2"/>
    {sequence(10).map(i=><g key={i} transform={"translate("+(26+38*i)+" 88)"}>
      <path d="M0 -7V7" stroke={ink} strokeWidth={i===3?3:1.5}/>
      <text y="30">{i-3}</text>
    </g>)}
    <path d={"M"+x+" 54V88"} stroke={amber} strokeWidth="2"/>
    <circle cx={x} cy="88" r="6" fill={amber}/>
    <text x={x} y="45" fill={amber} fontSize="21" fontWeight="bold">{name}</text>
    <text x="83" y="149">Negative</text><text x="258" y="149">Positive</text>
  </svg>;
}

export function Rows({total,width}:{total:number;width:number}) {
  const {full,rows,left}=pack(total,width);
  const size=Math.min(34,348/width,202/rows);
  return <svg viewBox="0 0 390 256" role="img" aria-label={full+" full rows and "+left+" tiles left over"}>
    <g transform={"translate("+((390-size*width)/2)+" "+(113-size*rows/2)+")"}>
      {sequence(rows*width).map(i=><rect key={i} x={i%width*size} y={Math.floor(i/width)*size} width={size} height={size}
        stroke={i<total?"white":ink} strokeWidth="1" strokeDasharray={i<total?undefined:"3 3"}
        fill={i>=total?"none":i>=full*width?amber:teal}/>)}
    </g>
    <text x="195" y="242" fontSize="17" textAnchor="middle" fill={ink}>{full} full rows · {left} left over</text>
  </svg>;
}

export function TreeDiagram({root,count}:{root:Branch;count:number}) {
  const x=(b:Branch)=>b.x*380/count, y=(b:Branch)=>26+b.depth*50;
  function draw(b:Branch) {
    const color=b.prime?teal:ink;
    return <g key={b.x}>
      {b.children.map(c=><line key={c.x} x1={x(b)} x2={x(c)} y1={y(b)} y2={y(c)} stroke="#7d91b1" strokeWidth="2"/>)}
      <circle cx={x(b)} cy={y(b)} r="21" fill={b.prime?color:pale} stroke={color} strokeWidth="2"/>
      <text x={x(b)} y={y(b)+6} textAnchor="middle" fill={b.prime?"white":color} fontSize="18">{b.value}</text>
      {b.children.map(draw)}
    </g>;
  }
  return <svg viewBox="0 0 380 256" role="img" aria-label={"Factor tree for "+root.value+". Solid circles are prime leaves."}>{draw(root)}</svg>;
}

export function RepeatDiagram({a,b,hcf,lcm}:{a:number;b:number;hcf:number;lcm:number}) {
  const unit=320/Math.max(a,b),time=320/lcm;
  return <svg viewBox="0 0 394 260" role="img" fill={ink} fontSize="16"
    aria-label={"Pieces of "+hcf+" cm and first shared repeat after "+lcm+" seconds"}>
    <text x="14" y="22" fontWeight="bold">Equal cuts · cm</text>
    <text x="14" y="146" fontWeight="bold">Repeated flashes · seconds</text>
    {[a,b].map((v,i)=><g key={i}>
      <text x="14" y={56+i*40}>{v}</text>
      {sequence(v/hcf).map(j=><rect key={j} x={48+j*hcf*unit} y={36+i*40} width={hcf*unit-2} height="28" rx="3" fill={j%2?ink:teal}/>)}
      <text x="14" y={178+i*36}>{v}</text>
      <line x1="48" x2="368" y1={172+i*36} y2={172+i*36} stroke={ink}/>
      {sequence(lcm/v+1).map(j=><circle key={j} cx={48+time*j*v} cy={172+i*36} r="6" fill={j*v===lcm?amber:teal}/>)}
    </g>)}
    <rect x="357" y="156" width="22" height="68" rx="8" fill="none" stroke={amber} strokeWidth="2"/>
    <text x="48" y="246" textAnchor="middle">0</text>
    <text x="368" y="246" textAnchor="middle" fill={amber}>{lcm}</text>
  </svg>;
}

export function BlockStack({edge,height,angle}:{edge:number;height:number;angle:number}) {
  const visible=projectedFaces(stackFaces(edge,height),project("Rotate",angle),false);
  const scale=148/edge;
  return <svg viewBox="0 0 360 260" role="img" aria-label={height+" layers of "+edge+" by "+edge+" cubes"}>
    <g transform="translate(180 130)" stroke="white" strokeWidth="1.2" strokeLinejoin="round">
      {visible.map(({points,tone},i)=><polygon key={i} fill={["#a9d8ff","#147d76","#316db0","#09534f","#183d78"][tone]}
        points={points.map(([x,y])=>[x*scale,y*scale].join(",")).join(" ")}/>)}
    </g>
  </svg>;
}
