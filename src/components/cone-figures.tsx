import { useId } from "react";
import { coneDevelopment } from "@/lib/cone-lesson";

const ink = "#153659", blue = "#2159bc", orange = "#ac4205", teal = "#047269";

export function ConeSection({ r, h, line }: { r: number; h: number; line?: string }) {
  const scale = Math.min(124 / r, 158 / h);
  const w = r * scale, y = 188 - h * scale;
  return <svg viewBox="0 0 352 240" role="img" aria-label={"Central section. A is the apex. O is the centre of the base and B is on its rim. AO is " + h + " cm and OB is " + r + " cm."}>
    <path d={`M${176-w},188 L176,${y} ${176+w},188 Z`} fill="#eef5fb" stroke={ink} strokeWidth="2" />
    <path d={`M176,${y} V188 H${176+w} Z`} fill="#d4f0ea" />
    <path d="M176 175h13v13" stroke={ink} strokeWidth="1.8" fill="none" />
    <path d={`M176,${y} V188`} stroke={blue} strokeWidth={line==="AO"?6:3} />
    <path d={`M176,188 H${176+w}`} stroke={teal} strokeWidth={line==="OB"?6:3} />
    <path d={`M176,${y} L${176+w},188`} stroke={orange} strokeWidth={line==="AB"?6:3} />
    <g fontSize="16" fontWeight="650" fill={ink}>
      <text x="176" y={y-10} textAnchor="middle">A</text>
      <text x="169" y="207" textAnchor="end">O</text><text x={184+w} y="193">B</text>
      <text x="165" y={(188+y)/2+8} textAnchor="end" fill={blue}>h = {h}</text>
      <text x={185+w/2} y="211" fill={teal} textAnchor="middle">r = {r}</text>
      <text x={190+w/2} y={(188+y)/2-4} fill={orange}>ℓ = {Math.hypot(r,h)}</text>
    </g>
    <text x="176" y="233" textAnchor="middle" fontSize="13" fill={ink}>Axial section · lengths in cm</text>
  </svg>;
}

// Orthographic view from above. The two silhouette edges touch the projected
// rim at its tangents. The highlighted axial plane rotates around the axis.
export function ConePour({ height, turns, pours, front = false }: { height: number; turns: number; pours: number; front?: boolean }) {
  const id = useId().replaceAll(":", "");
  const tilt = front ? 0 : Math.PI/12, a = Math.PI*turns/180;
  const k = Math.min(13, 167/height), r = 6*k, b = r*Math.sin(tilt), h = height*k*Math.cos(tilt);
  const tip = 202-h, dx = r*Math.sqrt(1-(b/h)**2), dy = b*b/h;
  const x = r*Math.cos(a), y = b*Math.sin(a);
  const water = 202-h*pours/3;
  return <svg viewBox="0 0 460 262" role="img" aria-label={`${front ? "Front" : "Angled"} view. Cone and cylinder of radius 6 cm and height ${height} cm. ${pours} full cone measures poured. The section is turned ${turns} degrees.`}>
    <defs>
      <linearGradient id={id+"shell"}>
        <stop stopColor="#91bdca"/><stop offset=".38" stopColor="#edf8fa"/><stop offset="1" stopColor="#a2d4d7"/>
      </linearGradient>
      <linearGradient id={id+"liquid"}>
        <stop stopColor="#65afd9"/><stop offset=".4" stopColor="#c9effc"/><stop offset="1" stopColor="#7dbfe1"/>
      </linearGradient>
    </defs>
    <g stroke={ink} strokeWidth="1.8" strokeLinejoin="round">
      <path d={`M110 ${tip} L${110-dx} ${202-dy} A${r} ${b} 0 1 0 ${110+dx} ${202-dy} Z`} fill={"url(#"+id+"shell)"} />
      <ellipse cx="110" cy="202" rx={r} ry={b} fill="none" strokeDasharray="5 4"/>
      <path d={`M${110-x} ${202-y} L110 ${tip} L${110+x} ${202+y} Z`} fill="#77cfbd" fillOpacity=".6" stroke={teal} />
      <path d={`M110 ${tip} V202`} stroke={blue} strokeWidth="3" strokeDasharray="6 3"/>
      <path d={`M110 ${tip} L${110+x} ${202+y}`} stroke={orange} strokeWidth="3"/>
      <path d={`M${350-r} ${tip} V202 a${r} ${b} 0 0 0 ${2*r} 0 V${tip}`} fill={"url(#"+id+"shell)"} />
      {pours > 0 && <g stroke={blue} data-fill-level={pours}>
        <path d={`M${350-r} ${water} V202 a${r} ${b} 0 0 0 ${2*r} 0 V${water}`} fill={"url(#"+id+"liquid)"}/>
        <ellipse cx="350" cy={water} rx={r} ry={b} fill="#a6def5"/>
      </g>}
      <ellipse cx="350" cy={tip} rx={r} ry={b} fill={pours === 3 ? "none" : "#fff"} fillOpacity=".6"/>
      {front && <path d={`M${350-r} ${tip} h${2*r} M${350-r} ${water} h${2*r}`} stroke={pours ? blue : ink}/>}
      {pours > 0 && [1,2].map(n=><path key={n} d={`M${350-r} ${202-h*n/3} a${r} ${b} 0 0 0 ${2*r} 0`}
        strokeDasharray="4 4" fill="none" stroke={blue} />)}
      <path d={`M225 ${tip} h10 M230 ${tip} V202 M225 202 h10`} stroke={blue} />
    </g>
    <g textAnchor="middle" fill={ink} fontSize="16" fontWeight="650">
      <rect x="196" y={(tip+202)/2-14} width="68" height="28" fill="white" />
      <text x="230" y={(tip+202)/2+5} fill={blue}>{height} cm</text>
      <text x="110" y="247">Cone</text><text x="350" y="247">Cylinder</text>
    </g>
  </svg>;
}

export function ConeNet({ opening, base }: { opening: number; base: boolean }) {
  const rim = coneDevelopment(6, 8, opening/100);
  const floor = Math.min(0,...rim.map(p=>p.screenY)), top = Math.max(...rim.map(p=>p.screenY));
  const flat = opening === 100;
  const scale = Math.min(14, 206 / (top - floor + (base && flat ? 12 : 0)));
  const origin = 24 - floor*scale;
  // Split at the apparent tangents. A single closed projected path cancels
  // the two overlapping sides of the rolled sheet under SVG's winding rule.
  const angles = rim.map(p=>Math.atan2(p.x, p.screenY));
  const start = angles.indexOf(Math.min(...angles)), edge = angles.indexOf(Math.max(...angles));
  const behind = start > 0 || edge < rim.length-1;
  const points = rim.map(p=>`${172+p.x*scale} ${origin+p.screenY*scale}`);
  const front = points.slice(start, edge+1).join(" ");
  return <svg viewBox="0 0 344 258" role="img" aria-label={flat
    ? "A 216 degree sector of radius 10 cm. The arc is the 12π cm rim." + (base ? " A circular base of radius 6 cm is attached." : "")
    : "A cone cut from apex to rim. The curved sheet opens along this cut. Its rim keeps the same length."}>
    <path d={`M172 ${origin} L${front} Z`} stroke={ink} strokeWidth="2" fill="#d7edfd" />
    {behind && <>
      <path d={`M${points.slice(0,start+1).join(" ")} M${points.slice(edge).join(" ")}`}
        fill="none" stroke={teal} strokeWidth="2" strokeDasharray="5 4"/>
      {[.25,.75].map(t=><path key={t} d={`M172 ${origin} L${points[Math.round(start+(edge-start)*t)]}`}
        stroke="#9bc9e5" strokeWidth="1.3"/>)}
    </>}
    <path d={`M172 ${origin} L${points[0]}`} stroke={orange} strokeWidth="2.8" strokeDasharray={start ? "6 3" : undefined} />
    {opening > 0 && <path d={`M172 ${origin} L${points.at(-1)}`} stroke={orange} strokeWidth="2.8"
      strokeDasharray={edge < rim.length-1 ? "6 3" : undefined} />}
    <path d={"M"+front} stroke={teal} strokeWidth="3" fill="none" />
    {flat && base && <g>
      <circle cx="172" cy={origin+16*scale} r={6*scale} fill="#d9f3eb" stroke={teal} strokeWidth="2"/>
      <path d={`M172 ${origin+16*scale} h${6*scale}`} stroke={teal} strokeWidth="2"/>
      <text x="179" y={origin+16*scale-6} fontSize="14" fill={teal}>r</text>
    </g>}
    <circle cx="172" cy={origin} r="3.6" fill={orange}/>
    <g textAnchor="middle" fontSize="15" fontWeight="650" fill={ink}>
      <text x="172" y={origin-8}>A</text>
      {flat && <text x="172" y={origin+scale*4}>216°</text>}
      {flat && <text x={172-4.7*scale} y={origin-1.5*scale-8} fill={orange}>ℓ = 10</text>}
      <text x="172" y="250" fill={teal}>{flat && base ? "Base radius 6 cm" : "Rim length 12π cm"}</text>
    </g>
  </svg>;
}
