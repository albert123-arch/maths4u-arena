import {LessonFormula} from "../lesson-formula";
import type {PrimeModel} from "@/lib/public-lesson";
import {built,crossedBy,digitRule,isPrime,matches,powerText,primeList,product,sievePrimes,splits,tree,trials,type Branch} from "@/lib/public-prime-tools";
import s from "./prime-lab.module.css";

const range=(n:number)=>Array.from({length:n},(_,i)=>i);
const jade="var(--jade)",copper="var(--copper)";
type Props={model:PrimeModel;values:number[];change:(field:number,value:number)=>void};

function TreeDiagram({root}:{root:Branch}){
  // Each leaf has its own column. The parent is centred over its children's span.
  const nodes:{n:number;x:number;y:number}[]=[],lines:string[]=[];
  let column=0;
  function layout(branch:Branch,level:number):number{
    const y=level*66+26;
    let x:number;
    if(branch.children){
      const [left,right]=branch.children.map(c=>layout(c,level+1));
      x=(left+right)/2;
      lines.push("M"+left+" "+(y+66)+"L"+x+" "+y+"L"+right+" "+(y+66));
    }else x=column++*64+32;
    nodes.push({n:branch.n,x,y});
    return x;
  }
  layout(root,0);
  const width=520,height=Math.max(...nodes.map(node=>node.y))+27;
  return <svg className={s.diagram} role="img" aria-label={"Factor tree for "+root.n+". Values "+nodes.map(v=>v.n).reverse().join(", ")}
    viewBox={"0 0 "+width+" "+height}>
    <g transform={"translate("+((width-column*64)/2)+" 0)"} textAnchor="middle" fontSize="20" fontWeight="bold">
      {lines.map(line=><path key={line} d={line} fill="none" stroke="var(--muted)" strokeWidth="2"/>)}
      {nodes.map(({n,x,y},i)=><g key={i} transform={"translate("+x+" "+y+")"}>
        {isPrime(n)?<circle r="22" fill="var(--tint)" stroke={jade} strokeWidth="3"/>:
          <rect x="-25" y="-18" width="50" height="36" rx="5" stroke={copper} strokeWidth="2" fill="var(--page)"/>}
        <text y="7" fill={isPrime(n)?jade:copper}>{n}</text>
      </g>)}
    </g>
  </svg>;
}

export function PrimeLab({model,values,change}:Props){
  const [n,k,depth]=values;
  switch(model){
    case "trial":{
      const possible=trials.filter(p=>p*p<=n);
      return <div className={s.tool}>
        <strong>{n===1?"Only one factor":possible.length?"Remainders for "+n:"The first possible pair, 2 × 2, is too large."}</strong>
        <div className={s.buttons}>{possible.map(p=>
          <button key={p} aria-pressed={p<=k} onClick={()=>change(1,p)}>
            ÷ {p}<b data-exact={p<=k&&n%p===0}>{p<=k?n%p:"?"}</b>
          </button>)}</div>
        <span>{n===1?"1 × 1 repeats the same factor.":n%k===0&&k<n?n+" = "+k+" × "+n/k:
          "Test up to "+k+" · "+k+"² "+(k*k<n?"<":k*k===n?"=":">")+" "+n}</span>
      </div>;
    }
    case "sieve":{
      const p=crossedBy(k,n);
      return <div className={s.tool+" "+s.sieve}>
        <div className={s.buttons}>{["Start","2","3","5","7"].map((v,i)=>
          <button key={v} aria-label={i?"Sieve through "+v:"Start sieve"} aria-pressed={n===i} onClick={()=>change(0,i)}>{v}</button>)}</div>
        <div className={s.grid}>{range(100).map(i=>{
          const num=i+1,by=crossedBy(num,n);
          return <button key={num} aria-label={"Inspect "+num} aria-pressed={num===k} onClick={()=>change(1,num)}
            data-state={num===1?"excluded":by?by===sievePrimes[n-1]?"new":"out":n===4||sievePrimes.slice(0,n).includes(num)?"prime":"pending"}>{num}</button>;
        })}</div>
        <strong>{k===1?"1 is excluded":p?k+" = "+p+" × "+k/p:k+" remains"} · {99-range(99).filter(i=>crossedBy(i+2,n)).length} left</strong>
      </div>;
    }
    case "twoSquares":
      return <div className={s.tool}>
        <svg className={s.diagram} viewBox="0 0 520 216" role="img" aria-label={"Squares of side "+n+" and "+k}>
          {values.map((side,i)=>{
            const size=15;
            return <g key={i} transform={"translate("+(130+260*i-size*side/2)+" "+(185-size*side)+")"} fill={i?copper:jade}>
              {range(side*side).map(j=><rect key={j} x={j%side*size} y={Math.floor(j/side)*size} width="14" height="14" rx="2"/>)}
              <text x={size*side/2} y={size*side+25} fontSize="23" textAnchor="middle">{side} × {side}</text>
            </g>;
          })}
          <text x="260" y="136" fontSize="38" fill="currentColor" textAnchor="middle">+</text>
        </svg>
        <LessonFormula tex={n+"^2+"+k+"^2="+(n*n+k*k)}/>
      </div>;
    case "tree":{
      const choices=splits(n);
      return <div className={s.tool}>
        <div className={s.buttons}>{choices.map(i=>
          <button key={i} aria-pressed={k===i||k===n/i} onClick={()=>change(1,i)}>{i} × {n/i}</button>)}</div>
        <TreeDiagram root={tree(n,depth,k)}/>
        <span>{!choices.length?"Prime leaf · no split":n%k||k>=n?"Choose an exact pair above.":"Circle · prime leaf   /   Box · composite"}</span>
      </div>;
    }
    case "ladder":{
      const list=primeList(n),step=Math.min(k,list.length);
      return <div className={s.tool}>
        <div className={s.ladder}>{list.slice(0,step).map((p,i)=>
          <div key={i}><b>÷ {p}</b><span>{product(list.slice(i))}</span></div>)}
          <div><b>{step===list.length?"✓":"?"}</b><span>{product(list.slice(step))}</span></div>
        </div>
        <div className={s.buttons}>
          <button disabled={!step} onClick={()=>change(1,step-1)}>Back one</button>
          <button disabled={step===list.length} onClick={()=>change(1,step+1)}>Divide once</button>
        </div>
        <LessonFormula tex={n+"="+powerText(list.slice(0,step))+(step<list.length?"\\times "+product(list.slice(step)):"")}/>
      </div>;
    }
    case "powers":{
      const size=values[3];
      return <div className={s.tool}>
        <strong>{size===2?"Pairs for a square":"Triples for a cube"}</strong>
        {values.slice(0,3).map((v,i)=><div className={s.pairs} key={i}>
          <button aria-label={"Remove a "+[2,3,5][i]} disabled={!v} onClick={()=>change(i,v-1)}>−</button>
          <div>{range(Math.ceil(v/size)).map(j=><b data-single={(j+1)*size>v} key={j}>
            {Array(Math.min(size,v-j*size)).fill([2,3,5][i]).join(" × ")}</b>)}{!v&&<small>No copies of {[2,3,5][i]}</small>}</div>
          <button aria-label={"Add a "+[2,3,5][i]} disabled={v===[6,4,3][i]} onClick={()=>change(i,v+1)}>+</button>
        </div>)}
        <LessonFormula tex={powerText(primeList(built(values)))+"="+built(values)}/>
      </div>;
    }
    case "overlap":
      return <div className={s.tool}>
        <div className={s.columns}>{matches(n,k).map((list,i)=><div key={i}>
          <strong>{["A only","Shared","B only"][i]}</strong>
          <div>{list.map((p,j)=><b key={j}>{p}</b>)}{!list.length&&<span>—</span>}</div>
        </div>)}</div>
        <span>Shared copies once for HCF · All copies for LCM</span>
      </div>;
    case "divisibility":{
      const digits=String(n);
      return <div className={s.tool}>
        <div className={s.digits}>{[...digits].map((digit,i)=>{
          const pos=digits.length-i;
          const active=[3,6,9,11,12].includes(k)||pos<=(k===4?2:k===8?3:1);
          return <b key={i} data-active={active} data-alt={k===11&&i%2===1}>{k===11?(i%2?"−":"+"):""}{digit}</b>;
        })}</div>
        <span>{digitRule(n,k)}</span>
        <div className={s.buttons}>{range(11).map(i=>
          <button key={i} aria-label={"Divide by "+(i+2)} aria-pressed={k===i+2} onClick={()=>change(1,i+2)}>{i+2}</button>)}</div>
      </div>;
    }
  }
}
