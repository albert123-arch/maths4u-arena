import type {PointerEvent,ReactNode} from "react";
import type {FactorModel} from "@/lib/public-lesson";
import {commonDivisors,divisors,factorLabs} from "@/lib/public-factor-tools";
import s from "./show.module.css";

const indices=(n:number)=>Array.from({length:n},(_,i)=>i);
const jade="var(--jade)", copper="var(--copper)", ink="currentColor";

type Props={model:FactorModel;values:number[];seed:number[];change:(i:number,n:number)=>void};
export function FactorLab({model,values,seed,change}:Props){
  const [a,b,k]=values;
  function diagram(pick:(x:number,y:number)=>void,children:ReactNode){
    function move(e:PointerEvent<SVGSVGElement>){
      const svg=e.currentTarget,matrix=svg.getScreenCTM();
      if(!matrix)return;
      const pt=svg.createSVGPoint();
      pt.x=e.clientX;pt.y=e.clientY;
      const {x,y}=pt.matrixTransform(matrix.inverse());
      pick(x,y);
    }
    return <svg className={s.model} role="img" aria-label={factorLabs[model].title+" · "+values.join(", ")}
      viewBox="0 0 520 200" textAnchor="middle" fontSize="18" fill={ink}
      onPointerDown={e=>{if(e.isPrimary){e.currentTarget.setPointerCapture(e.pointerId);move(e);}}}
      onPointerMove={e=>{if(e.isPrimary&&e.currentTarget.hasPointerCapture(e.pointerId))move(e);}}>
      {children}
    </svg>;
  }
  switch(model){
    case "track":{
      const offset=b<0?-15:0,at=(i:number)=>35+30*(i-offset);
      return diagram(x=>change(1,offset+(x-35)/30),<>
        <text x="260" y="28" fontSize="21" fontWeight="bold">{b} × {a} = {b*a}</text>
        <path d="M20 106H500" stroke={ink} strokeWidth="2"/>
        {indices(16).map(j=>{
          const i=j+offset,x=at(i),selected=i===b;
          return <g key={i}>
            {j>0&&i<=Math.max(0,b)&&i>Math.min(0,b)&&<path d={"M"+(x-30)+" 106q15 -75 30 0"} stroke={jade} fill="none" strokeWidth="3"/>}
            <circle cx={x} cy="106" r={selected?9:4} fill={selected?copper:jade}/>
            <text x={x} y={j%2?158:134} fontWeight={selected?"bold":"normal"} fill={selected?copper:ink}>{a*i}</text>
          </g>;
        })}
        <text x="260" y="191" fill="var(--muted)">Tap a landing or move the jumps slider</text>
      </>);
    }
    case "cycles":{
      const start=Math.max(0,Math.floor((k-1)/60)*60),at=(time:number)=>62+(time-start)*7;
      return diagram(x=>change(2,start+Math.max(0,Math.min(60,(x-62)/7))),<>
        <text x="260" y="24" fontSize="20" fontWeight="bold">Time {k} · {k%a===0?k%b===0?"Both signals":"A only":k%b===0?"B only":"Between signals"}</text>
        {indices(61).map(i=>{
          const time=start+i;
          return <g key={i}>
            {time%a===0&&time%b===0&&<path d={"M"+at(time)+" 65v56"} stroke="var(--stripe)" strokeWidth="6"/>}
            {i%10===0&&<text x={at(time)} y="168">{time}</text>}
          </g>;
        })}
        {[a,b].map((period,row)=>{
          const y=65+56*row,color=row?copper:jade;
          return <g key={row} fill={color}>
            <text x="25" y={y+6} fontSize="23" fontWeight="bold">{"AB"[row]}</text>
            <path d={"M62 "+y+"h420"} stroke={ink}/>
            {indices(61).filter(i=>(i+start)%period===0).map(i=>
              <circle key={i} cx={at(start+i)} cy={y} r={period===1?3:6}/>)}
          </g>;
        })}
        <rect x={at(k)-9} y="40" width="18" height="104" rx="9" fill="none" stroke={ink} strokeWidth="2"/>
        <text x="260" y="194" fill="var(--muted)">Shared beats are joined · Slide Time for more</text>
      </>);
    }
    case "array":{
      const rows=Math.ceil(a/b),w=Math.min(30,454/b),h=Math.min(w,134/rows),left=260-w*b/2;
      return diagram(x=>change(1,1+Math.floor((x-left)/w)),<>
        <text x="260" y="23" fontSize="21" fontWeight="bold">{a} tiles · {b} per row</text>
        {indices(rows*b).map(i=><rect key={i} x={left+i%b*w} y={35+Math.floor(i/b)*h}
          width={w-2} height={h*.88} rx={Math.min(3,h/6)}
          fill={i>=a?"var(--edge)":i>=a-a%b?copper:jade}/>)}
        <text x="260" y="193">{Math.floor(a/b)} complete rows · {a%b} left over</text>
      </>);
    }
    case "common":
      return <div className={s.factorRows}>{[a,b].map((n,i)=><div key={i}>
        <strong>{"AB"[i]} · Factors of {n}</strong>
        <div>{divisors(n).map(d=><button key={d} aria-label={"Test "+d+" in row "+"AB"[i]}
          aria-pressed={k===d} onClick={()=>change(2,d)}>{d}</button>)}</div>
      </div>)}<strong>{k} divides {a%k===0?b%k===0?"both numbers":"A only":b%k===0?"B only":"neither number"}</strong></div>;
    case "cuts":{
      const unit=446/Math.max(a,b,k,40);
      return diagram(x=>change(2,(x-37)/unit),<>
        {[a,b].map((length,row)=>{
          const y=43+row*81,r=length%k;
          return <g key={row}>
            <text x="37" y={y-14} textAnchor="start" fontWeight="bold">{"AB"[row]} · {length}</text>
            <text x="483" y={y-14} textAnchor="end">{Math.floor(length/k)} whole · {r} left</text>
            {indices(Math.floor(length/k)).map(i=><rect key={i} x={37+i*k*unit} y={y} width={k*unit-1.5} height="34" fill={jade} rx="1"/>)}
            {!!r&&<rect x={37+(length-r)*unit} y={y} width={r*unit} height="34" fill={copper}/>}
          </g>;
        })}
        <g transform={"translate("+(37+k*unit)+" 0)"}><path d="M0 34V169" stroke={ink} strokeWidth="2" strokeDasharray="5 3"/><path d="M-8 176L0 162L8 176Z"/></g>
        <text x="260" y="196">Drag the marker · Cut length {k}</text>
      </>);
    }
    case "kits":{
      const shown=Math.min(k,30),columns=Math.min(6,shown),w=480/columns;
      return diagram((x,y)=>{
        const box=Math.floor((y-33)/29)*columns+Math.floor((x-20)/w);
        if(x>=20&&x<500&&box>=0&&box<shown)change(2,box+1);
      },<>
        <text x="260" y="23" fontWeight="bold">{k>shown?"First 30 of "+k+" groups":"Each group"} · <tspan fill={jade}>A</tspan> + <tspan fill={copper}>B</tspan></text>
        {indices(shown).map(i=><g key={i} transform={"translate("+(20+w*(i%columns))+" "+(33+29*Math.floor(i/columns))+")"}>
          <rect width={w-5} height="25" rx="5" stroke="var(--edge)" fill="var(--tint)"/>
          <text x={(w-5)/2} y="19" fontWeight="bold"><tspan fill={jade}>{Math.floor(a/k)}</tspan> + <tspan fill={copper}>{Math.floor(b/k)}</tspan></text>
        </g>)}
        <text x="260" y="196">Left over · {a%k} of A and {b%k} of B</text>
      </>);
    }
    case "mystery":{
      const h=commonDivisors(a,b).at(-1)!;
      return <table className={s.targets}><caption>Test {a} and {b}</caption>
        <thead><tr><th>Measure</th><th>Target</th><th>Your pair</th></tr></thead>
        <tbody>{[h,a*b/h].map((v,i)=><tr key={i}><th scope="row">{i?"LCM":"HCF"}</th>
          <td>{seed[i+2]}</td><td data-match={v===seed[i+2]}>{v} {v===seed[i+2]?"✓":v>seed[i+2]?"(high)":"(low)"}</td></tr>)}</tbody>
      </table>;
    }
  }
}
