import { cutoff, parabola, spread } from "@/lib/lesson-pilot-models";

const ink = "#132f54", accent = "#007469", gold = "#ac4306", blue = "#1c51ac";
type Side = "left" | "right" | "";

export function TailDiagram({ mean, side }: { mean: number; side: Side }) {
  const x = (v: number) => 28 + (v-36)*6.4;
  const y = (v: number) => 182 - 133*Math.exp(-.5*((v-mean)/spread)**2);
  const line = (a: number, b: number) => Array.from({length:(b-a)*4+1}, (_,i)=>{
    const t = a+i/4;
    return x(t).toFixed(2)+","+y(t).toFixed(2);
  }).join(" ");
  const [a,b] = side==="right" ? [cutoff,96] : [36,cutoff];
  return <svg viewBox="0 0 442 234" role="img" aria-label={`Normal curve with mean ${mean} and standard deviation 6 minutes. ${side ? "The area to the "+side+" of 66 is shaded." : "The boundary is at 66 minutes."}`}>
    <g fontSize="15" fontWeight="600" fill={ink}>
      <text x="16" y="22" fill={blue}>Mean {mean}</text>
      <text x="426" y="22" fill={gold} textAnchor="end">Cutoff 66</text>
      {side && <path d={`M${x(a)} 182 L${line(a,b)} L${x(b)} 182 Z`} fill="#89d2c0" />}
      <path d={"M"+line(36,96)} stroke={ink} strokeWidth="3" fill="none"/>
      <path d={`M${x(cutoff)} 31V182`} stroke={gold} strokeWidth="3"/>
      <path d={`M${x(mean)} 42V182`} stroke={blue} strokeWidth="2.5" strokeDasharray="5 4"/>
      <circle cx={x(mean)} cy={y(mean)} r="4" fill={blue}/>
      <path d="M20 182H422" stroke={ink} strokeWidth="1.5"/>
      {[42,48,54,60,66,72,78,84,90].map(t=><g key={t} transform={`translate(${x(t)} 182)`}>
        <path d="M0 0v6" stroke={ink}/><text textAnchor="middle" y="22" fill={t===cutoff?gold:ink}>{t}</text>
      </g>)}
      <text x="221" y="227" textAnchor="middle">Journey time (minutes)</text>
    </g>
  </svg>;
}

export function RootsDiagram({ k, labels = true }: { k: number; labels?: boolean }) {
  const model = parabola(k);
  const x = (v: number) => 74 + v*46, y = (v: number) => 170 - 17*v;
  const w = Math.sqrt(8-k);
  const description = labels ? model.roots.length===1 ? "One repeated root at 2." :
    model.roots.length===2 ? "Two distinct roots, one on each side of 2." : "No real roots." : "Count the intersections with the horizontal axis.";
  return <svg viewBox="0 0 420 282" role="img" aria-label={`Upward parabola with vertex (2, ${k}). ${description}`}>
    <g stroke="#dce4ee" strokeWidth="1">
      {[-4,-2,2,4,6,8].map(v=><path key={v} d={`M16 ${y(v)}H390`}/>)}
      {[-1,1,3,4,5,6].map(v=><path key={v} d={`M${x(v)} 28V248`}/>)}
    </g>
    <g fontSize="15" fontWeight="600" fill={ink}>
      <path d="M13 170H397m-7 -4 7 4 -7 4 M74 249V16m-4 7 4 -7 4 7" fill="none" stroke={ink} strokeWidth="1.7"/>
      <text x="398" y="190">x</text><text x="57" y="19">y</text>
      <path d={`M${x(2)} 26V249`} stroke={blue} strokeWidth="2" strokeDasharray="5 4"/>
      <path d={`M${x(2-w)} ${y(8)} Q${x(2)} ${y(2*k-8)} ${x(2+w)} ${y(8)}`}
        fill="none" stroke={accent} strokeWidth="3.5"/>
      <circle cx={x(2)} cy={y(k)} fill={blue} r="4.5"/>
      {labels && model.roots.map(t=><circle key={t} cx={x(t)} cy={y(0)} r="5.5" fill={gold} stroke="white" strokeWidth="1.5"/>)}
      <g stroke="white" strokeWidth="4" paintOrder="stroke">
        {[-1,0,1,2,3,4,5,6].map(t=><text key={t} x={x(t)} y={(t-2)**2+k<0?158:191} textAnchor="middle">{t}</text>)}
        {[-4,4,8].map(t=><text key={t} x="62" y={y(t)+5} textAnchor="end">{t}</text>)}
      </g>
      <text x="18" y="272" fill={blue}>Vertex (2, {k})</text>
      <text x="398" y="272" fill={gold} textAnchor="end">{labels ? "Distinct real roots: "+model.roots.length : "Where is y = 0?"}</text>
    </g>
  </svg>;
}
