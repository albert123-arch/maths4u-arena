import type { ReactNode } from "react";
import {DiagramZoom} from "./diagram-zoom";

function drawing(label: string, content: ReactNode) {
  return <div style={{maxWidth:480,margin:"auto"}}><DiagramZoom controlsAfter><svg role="img" aria-label={label} viewBox="0 0 320 170" style={{display:"block",width:"100%"}} textAnchor="middle" fontSize={14} fill="currentColor">
    {content}
  </svg></DiagramZoom></div>;
}

export default function ApplicationFigure({name, checked}: {name:string; checked:boolean}) {
  switch (name) {
    case "paint": return drawing("A 3 m high rectangle split into widths x metres and 4 metres.", <>
      <path d="M46 42H276V138H46Z" fill="#d7eaff" stroke="#142544"/>
      <path d="M186 42H276V138H186Z" fill="#ffdf9b" stroke="#142544"/>
      <text x="116" y="33">x m</text><text x="231" y="33">4 m</text><text x="22" y="96">3 m</text>
    </>);
    case "ribbon": return drawing("Three identical pieces and one 7 cm piece, together 67 cm. Sketch only.", <>
      <path d="M20 59H300V105H20Z M100 59V105M180 59V105M260 59V105" fill="#d7eaff" stroke="#142544"/>
      <text x="160" y="44">67 cm</text><g fill="#142544">{[60,140,220].map(x=><text x={x} key={x} y="87">x</text>)}<text x="280" y="87">7 cm</text></g>
      <text x="160" y="131">Not to scale</text>
    </>);
    case "match": return drawing("Right angle at A with AB 3, AC 4. Right angle at P with PR 3, PQ 4.", <>
      <path d="M33 120V45L133 120Z M33 110h10v10 M284 132H209L284 32Z M274 132v-10h10" stroke="currentColor" fill="none" strokeWidth="2"/>
      {["A","B","C","P","R","Q","3","4","3","4"].map((v,i)=>
        <text key={i} x={[22,31,146,295,198,284,20,83,247,299][i]} y={[136,35,126,148,137,23,86,140,152,86][i]}>{v}</text>)}
    </>);
    case "circle": return drawing("AB passes through O. CD is above O. The road UV meets the bottom of the wheel at T.", <>
      <circle cx="160" cy="77" r="62" fill="none" stroke="currentColor" strokeWidth="2"/>
      <path d="M98 77h124 M160 77v62 M110.4 39.8h99.2 M31 139h258" stroke="currentColor" strokeWidth="2"/>
      <circle cx="160" cy="77" r="3"/>
      {["A","B","C","D","O","T","U","V"].map((v,i)=>
        <text key={i} x={[86,234,99,221,150,160,31,289][i]} y={[82,82,35,35,69,157,157,157][i]}>{v}</text>)}
    </>);
    case "reasons": return drawing("Two parallel lines with a transversal. a is above right at the upper crossing, b below left there. c is above right at the lower crossing.", <>
      <path d="M32 48H288 M32 120H288 M105 158L205 8 M61 41l9 7-9 7 M61 113l9 7-9 7" fill="none" stroke="currentColor" strokeWidth="2"/>
      <text x="211" y="37">a</text><text x="150" y="69">b</text><text x="164" y="108">c</text>
      <text x="245" y="154">Not to scale</text>
    </>);
    case "field": return drawing("A rectangle 6 m wide and 4 m high under a triangular roof 2 m high.", <>
      <path d="M94 133V45L160 1L226 45V133Z M94 45H226" fill="#d7eaff" stroke="#142544"/>
      <path d="M160 1V45h8v-8h-8" fill="none" stroke="#142544" strokeDasharray="3 2"/>
      <text x="160" y="153">6 m</text><text x="249" y="93">4 m</text><text x="222" y="23">2 m</text>
    </>);
    case "mugs": return drawing("Four groups of two mugs and a single loose mug.", <>
      {Array.from({length:9},(_,i)=><g key={i} transform={"translate("+(19+Math.floor(i/2)*62)+" "+(i===8?64:35+i%2*54)+")"}>
        <path d="M33 6h5a9 9 0 0 1 0 18h-5 M0 1h33v29q0 6-6 6H6q-6 0-6-6Z" fill="#cde4ff" stroke="#184481" strokeWidth="2"/>
      </g>)}
    </>);
    case "spin": return drawing("Red is the right half. The left half is split equally between blue and green.", <>
      <circle cx="160" cy="85" r="76" stroke="currentColor" fill="#fee2db"/>
      <path d="M160 9a76 76 0 0 0-76 76h76Z" fill="#cde4ff" stroke="currentColor"/>
      <path d="M84 85a76 76 0 0 0 76 76V85Z" fill="#cceeda" stroke="currentColor"/>
      <g fill="#142544"><text x="199" y="90">R</text><text x="130" y="59">B</text><text x="130" y="122">G</text></g>
    </>);
    case "tiles": return drawing("Patterns 1, 2 and 3 each have three white tiles with 1, 2 and 3 blue tiles added.", <>
      {[1,2,3].map(n=><g key={n} transform={"translate(0 "+(n*51-42)+")"}>
        <text x="32" y="23">{n}</text>
        {Array.from({length:n+3},(_,i)=><rect key={i} x={65+i*34} width="34" height="34" fill={i<3?"#fff":"#81b1ee"} stroke="#22304a"/>)}
      </g>)}
    </>);
    case "flat": return drawing("Time and reading pairs (0,0), (2,2), (4,2), (6,6).", <>
      <path d="M44 9V129H300" fill="none" stroke="currentColor"/>
      <path d="M44 129L124 93H204L284 21" fill="none" stroke="#2854cd" strokeWidth="3"/>
      {[0,2,4,6].map(n=><g key={n}><text x={44+40*n} y="145">{n}</text><text x="30" y={134-18*n}>{n}</text></g>)}
      <text x="166" y="164">Time (min)</text><text x="84" y="18">Reading</text>
    </>);
    case "turn": return drawing("Triangle A (2,0), B (2,3), C (4,1). Pivot P (1,1).", <>
      <path d="M60 8V150 M37 125H294" fill="none" stroke="currentColor"/>
      <path d="M126 125V26L192 92Z" stroke="#2854cd" fill="#dceaff" strokeWidth="2"/>
      <circle cx="93" cy="92" r="4"/><text x="91" y="80">P</text><text x="49" y="143">0</text>
      <text x="126" y="145">A (2, 0)</text><text x="126" y="19">B (2, 3)</text><text x="224" y="98">C (4, 1)</text>
    </>);
    case "towers": return drawing("Stack heights from left to right. Back row 3, 0, 1. Front row 1, 1, 2. Look up the page for front, left for right.", <>
      {[3,0,1,1,1,2].map((n,i) => <g key={i} transform={"translate("+(66+i%3*48)+" "+(16+Math.floor(i/3)*48)+")"}>
        <rect width="48" height="48" stroke="currentColor" fill={n?"#deebff":"white"}/><text x="24" y="30" fill="#142544">{n}</text>
      </g>)}
      <path d="M138 139v-22m-6 7 6-7 6 7 M251 64h-34m7-6-7 6 7 6" fill="none" stroke="currentColor" strokeWidth="2"/>
      <text x="138" y="156">Front</text><text x="278" y="69">Right</text>
    </>);
    case "wrap": return drawing("A, B, C and D form a strip. E is above A and F below A.", <>
      {[[34,67,72,36],[106,67,54,36],[160,67,72,36],[232,67,54,36],[34,13,72,54],[34,103,72,54]].map(([x,y,w,h],i) =>
        <g key={i}><rect x={x} y={y} width={w} height={h} fill="#e2eeff" stroke="currentColor"/><text x={x+w/2} y={y+h/2+5} fill="#142544">{"ABCDEF"[i]}</text></g>)}
    </>);
    case "shift": return checked ? drawing("A and B move two right and three down to C and D.", <>
      {Array.from({length:11},(_,i) => <path key={i} d={"M"+(35+25*i)+" 10v150"+(i<7?" M35 "+(10+25*i)+"h250":"")} stroke="#b3becb"/>)}
      <path d="M35 85H285 M160 10V160 M60 35H235L285 110H110Z" stroke="currentColor" fill="none" strokeWidth="2"/>
      {[[60,35],[235,35],[110,110],[285,110]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={5}/><text x={x+10} y={y-7}>{"ABCD"[i]}</text></g>)}
      <text x="151" y="99">0</text>
    </>) : null;
    default: return null;
  }
}
