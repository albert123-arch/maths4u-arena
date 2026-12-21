import type {ActivityProps} from "@/lib/public-activities";
import {combine,factor,reduceNumbers,termKinds,unitTerm,type SimplifyingModel} from "@/lib/public-simplifying-tools";
import s from "./simplifying-lab.module.css";

const teal="var(--jade)",warm="var(--copper)",ink="currentColor";
const range=(n:number)=>Array.from({length:n},(_,i)=>i);
const tone=(n:number)=>n<0?warm:teal;
const signed=(n:number)=>n<0?"(−"+(-n)+")":n;
function box(x:number,y:number,width:number,height:number,color:string){
  return <rect x={x} y={y} width={width} height={height} rx={5} fill={color} fillOpacity=".09" stroke={color} strokeWidth={2}/>;
}
function diagram(model:SimplifyingModel,[a,b,c,d]:number[]){
  switch(model){
    case "termMatch":
      return [a,b].map((n,i)=>{
        const part=termKinds[n-1],letters=part.replace(/(.)²/g,"$1$1");
        return <g key={i} transform={"translate("+(i*248+18)+" 16)"}>
          {box(0,0,232,220,i?warm:teal)}
          <text x="116" y="53" fontSize="36">{part}</text>
          {["x","y"].map((letter,j)=><g key={letter} transform={"translate(0 "+(100+j*60)+")"}>
            <text x="40" y="8">{letter}</text>
            {[0,1].map(k=><circle key={k} cx={110+k*52} r="18" fill={letters.split(letter).length-1>k?teal:"none"} stroke={ink} strokeWidth="1.5"/>)}
          </g>)}
        </g>;
      });
    case "zeroPairs":
      return [a,b,c].map((v,i)=><g key={i} transform={"translate(0 "+(i*76+16)+")"}>
        <text x="42" y="37">{unitTerm(v,"x")}</text>
        {range(Math.abs(v)).map(k=><g key={k} transform={"translate("+(83+35*k)+" 0)"}>
          {box(0,0,30,58,tone(v))}<text x="15" y="36">{v>0?"+":"−"}</text>
        </g>)}
      </g>);
    case "termLanes":
      return [[a,c],[b,d]].map((vs,i)=><g key={i} transform={"translate("+(18+i*249)+" 8)"}>
        {box(0,0,233,230,i?warm:teal)}<text x="116" y="39">{i?"y":"x"} terms</text>
        <path d="M116 62v150" stroke={ink}/>
        {vs.map((v,j)=><g key={j}>
          <text x="116" y={87+j*78}>{unitTerm(v,i?"y":"x")}</text>
          <rect x={116+8*Math.min(0,v)} y={99+j*78} width={Math.abs(v)*8} height="25" fill={tone(v)}/>
        </g>)}
      </g>);
    case "squareLane":
      return <><text x="260" y="33">Compare the pieces at x = {d}</text>
        {[a,b,c].map((n,i)=>{
          const side=23*d,w=i<2?side:23,h=i?23:side,cx=94+166*i;
          return <g key={i}>{box(cx-w/2,130-h/2,w,h,tone(n))}
            <text x={cx} y="238">{n} × {i===0?"x²":i===1?"x":"1"}</text>
          </g>;
        })}</>;
    case "edgeSum":case "letterBox":case "multiplyTiles":{
      const frame=model==="edgeSum",area=model==="letterBox";
      const w=Math.abs(a)*(frame?d:area?c:1),h=Math.abs(b)*(frame?d:area?d:1)+(frame?c:0);
      const scale=Math.min(315/Math.max(1,w),158/Math.max(1,h)),x=275-w*scale/2,y=125-h*scale/2;
      const label=frame?unitTerm(a,"x"):area?unitTerm(a,"x"):signed(a)+" × "+signed(b);
      const right=frame?combine([b,c],["x",""]):area?unitTerm(b,"y"):"";
      return <><text x="275" y="30">{label}</text>
        {w*h?<g>
          {box(x,y,w*scale,h*scale,frame||area?teal:tone(a*b))}
          {frame?<rect x={x} y={y+b*d*scale} width={w*scale} height={c*scale} fill={warm} fillOpacity=".55"/>:
            <g stroke={ink} opacity=".65">
              {range(Math.abs(a)-1).map(i=><path key={i} d={"M"+(x+w*scale*(i+1)/Math.abs(a))+" "+y+"v"+h*scale}/>)}
              {range(Math.abs(b)-1).map(i=><path key={i} d={"M"+x+" "+(y+h*scale*(i+1)/Math.abs(b))+"h"+w*scale}/>)}
            </g>}
          <text x="59" y="131">{right}</text>
        </g>:<text x="260" y="130">No cells</text>}
        <text x="260" y="244">{frame?"Extra width in copper · "+c:area?"One cell · "+c+" × "+d:"Each cell represents "+(a*b<0?"−xy":"xy")}</text></>;
    }
    case "factorStack":
      return [[a,b],[c,d]].map(([x,y],i)=><g key={i} transform={"translate(0 "+(29+i*110)+")"}>
        <text x="64" y="43">{factor(x)+factor(y,"y")||1}</text>
        {range(x+y).map(j=><g key={j} transform={"translate("+(132+61*j)+" 0)"}>
          {box(0,0,52,70,j<x?teal:warm)}<text x="26" y="43">{j<x?"x":"y"}</text>
        </g>)}
      </g>);
    case "reduceTerm":{
      const g=reduceNumbers(a,b)[2];
      return <><path d="M55 124h410" stroke={ink} strokeWidth="3"/>
        {[[a,c],[b,d]].map(([v,n],i)=><g key={i} transform={"translate(0 "+(i?148:28)+")"}>
          <text x="112" y="44">{g>1&&b?g+" × "+signed(v/g):v}</text>
          {range(n).map(j=><g key={j} transform={"translate("+(224+70*j)+" 0)"}>
            {box(0,0,52,70,teal)}<text x="26" y="43">x</text>
            {b!==0&&j<Math.min(c,d)&&<path d="M0 66L52 4" stroke={warm} strokeWidth="4"/>}
          </g>)}
        </g>)}</>;
    }
    case "splitTerms":
      return <><text x="260" y="36">{combine([a*c,b*c],["x²","x"])}</text>
        <path d="M100 48h320" stroke={ink} strokeWidth="2"/><text x="260" y="76">{unitTerm(c,"x")}</text>
        {[a,b].map((v,i)=><g key={i} transform={"translate("+(20+252*i)+" 113)"}>
          {box(0,0,227,126,i?warm:teal)}
          <text x="113" y="42">{unitTerm(v*c,i?"x":"x²")}</text><path d="M48 61h130" stroke={ink} strokeWidth="2"/>
          <text x="113" y="97">{unitTerm(c,"x")}</text>
        </g>)}<text x="259" y="181">+</text></>;
    case "missingPoint":{
      const input=(x:number)=>260+x*35;
      return <><text x="260" y="28">{signed(a)} × (x − {signed(b)}) / (x − {signed(b)})</text>
        <path d="M34 113H486" stroke={teal} strokeWidth="4"/>
        <circle cx={input(b)} cy="113" r="10" stroke={warm} strokeWidth="4" fill="var(--page)"/>
        <path d={"M"+input(c)+" 58v37l-6 -7m6 7l6 -7"} fill="none" stroke={ink} strokeWidth="3"/>
        {range(13).map(i=><text key={i} x={input(i-6)} y="163" fontSize="19">{i-6}</text>)}
        <text x="260" y="222">At x = {c}, the denominator is {c-b}</text></>;
    }
  }
}
export default function SimplifyingLab({model,values,change}:ActivityProps<SimplifyingModel>){
  const [a,b,c]=values;
  return <div className={s.lab}>
    <svg role="img" aria-label={descriptions[model]} viewBox="0 0 520 260">{diagram(model,values)}</svg>
    {model==="termMatch"&&<div role="group" aria-label="Choose the right card" className={s.palette}>
      {termKinds.map((v,i)=><button key={v} aria-pressed={b===i+1} onClick={()=>change(1,i+1)}>{v}</button>)}
    </div>}
    {model==="zeroPairs"&&<button onClick={()=>change(2,-a-b)} disabled={Math.abs(a+b)>12||c===-a-b}>Balance with group three</button>}
    {model==="missingPoint"&&<button onClick={()=>change(2,b)}>Try the missing input</button>}
    {model==="reduceTerm"&&<span className={s.detail}>A crossed pair represents x ÷ x. Only cancel it for non-zero x.</span>}
  </div>;
}
const descriptions:Record<SimplifyingModel,string>={
  termMatch:"Compare the x and y counts on the two cards",zeroPairs:"Each signed tile stands for positive or negative x",
  termLanes:"Bars point left for negative and right for positive coefficients",squareLane:"Square, rectangle and unit at the selected x",
  edgeSum:"Rectangle with a fixed addition to its width",multiplyTiles:"Each row repeats the same number of signed xy cells",
  letterBox:"Columns of width x and rows of height y",factorStack:"Each copy of x or y has its own tile",
  reduceTerm:"Common factors of x are paired across the fraction bar",splitTerms:"Split one numerator into two fractions with the same denominator",
  missingPoint:"Number line with a ring for the excluded input and an arrow for the test value"
};
