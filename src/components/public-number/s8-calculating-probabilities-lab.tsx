import type {ActivityProps} from "@/lib/public-activities";
import {coinDie8,countTo8,draws8,flips8,scores8,sums8,type CalculateProbabilities8Model} from "@/lib/public-s8-calculating-probabilities-tools";
import s from "./curve-plane.module.css";

function node(x:number,y:number,label:string,hit:boolean,w=54,h=32){
  return <g key={x+"-"+y} transform={"translate("+x+" "+y+")"}>
    <rect x={-w/2} y={-h/2} width={w} height={h} rx="4" stroke={hit?"var(--jade)":"currentColor"} strokeWidth={hit?2:1} fill="var(--jade)" fillOpacity={hit?.23:0}/>
    <text textAnchor="middle" y="6">{label}</text>
    {hit&&<circle cx={w/2-5} cy={-h/2+5} r="3" fill="currentColor"/>}
  </g>;
}
const polar=(r:number,a:number)=>[130+r*Math.sin(a),130-r*Math.cos(a)];

export default function CalculateProbabilities8Lab({model,values:v,change}:ActivityProps<CalculateProbabilities8Model>){
  const [a,b,c]=v;
  if(model==="s8EventWheel"){
    const total=a+b,offset=(c-1)%total,unit=2*Math.PI/total,tip=polar(87,unit*(offset+.5));
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 440 260" aria-label={a+" marked and "+b+" plain equal sectors. The pointer is on sector "+(offset+1)}>
        {countTo8(total).map(i=>{
          const start=polar(122,(i-1)*unit),end=polar(122,i*unit),mid=polar(105,(i-.5)*unit);
          return <g key={i}>
            <path d={"M130 130L"+start+"A122 122 0 0 1 "+end+"Z"} fill="var(--jade)" fillOpacity={i<=a?.25:0} stroke="currentColor"/>
            {i<=a&&<circle cx={mid[0]} cy={mid[1]} r="5" fill="currentColor"/>}
          </g>;
        })}
        <line x1="130" y1="130" x2={tip[0]} y2={tip[1]} className={s.span}/>
        <circle cx={tip[0]} cy={tip[1]} r="7" className={s.point}/><circle cx="130" cy="130" r="5" fill="currentColor"/>
        <text x="275" y="80">● Marked · {a}</text><text x="275" y="113">Plain · {b}</text>
        <text x="275" y="160">Sector {offset+1}</text><text x="275" y="190">{offset<a?"Marked":"Plain"}</text>
      </svg>
      <button type="button" onClick={()=>change(2,(offset+1)%total+1)}>Next sector</button>
    </div>;
  }
  if(model==="s8EventScale"){
    const len=a*.38,x=30+(b?380-len:len);
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 440 150" aria-label={"An event occupies "+a+" thousandths of the full scale."}>
        <text x="220" y="26" textAnchor="middle">Event · {a/1000}</text>
        <rect x="30" y="50" width="380" height="35" fill="var(--copper)" opacity=".3"/>
        <rect x={b?x:30} y="50" width={len} height="35" fill="var(--jade)"/>
        <path d="M30 85H410" className={s.axis}/>
        {[0,1,2,3,4].map(i=><g key={i}><path d={"M"+(30+95*i)+" 85v10"} className={s.axis}/>
          <text x={30+95*i} y="122" textAnchor="middle">{i/4}</text></g>)}
        <line x1={x} x2={x} y1="41" y2="94" className={s.guide}/>
      </svg>
      <button type="button" aria-pressed={!!b} onClick={()=>change(1,1-b)}>Exchange lengths</button>
      <button type="button" onClick={()=>change(0,1000-a)}>Use the complement</button>
    </div>;
  }
  if(model==="s8PairGrid"){
    const {cells,label}=scores8(v);
    return <div className={s.lab}>
      <p>Marked with a dot · {label}</p>
      <svg role="img" viewBox={"0 0 440 "+(72+a*39)} aria-label={"Pair grid, "+label+". Marked pairs "+(cells.flat().filter(t=>t.hit).map(t=>t.a+" with "+t.b).join(", ")||"none")}>
        <text x="240" y="17" textAnchor="middle">Second score</text>
        {countTo8(b).map(j=><text key={j} textAnchor="middle" x={235+(j-(b+1)/2)*62} y="45">{j}</text>)}
        {cells.map((row,i)=><g key={i}>
          <text x="34" y={81+39*i} textAnchor="middle">{i+1}</text>
          {row.map(cell=>node(235+(cell.b-(b+1)/2)*62,75+39*i,String(cell.n),cell.hit))}
        </g>)}
      </svg>
      {["Sum","Product","Gap","Maximum","First","Second"].map((name,i)=>
        <button key={i} type="button" aria-pressed={i===c} onClick={()=>change(2,i)}>{name}</button>)}
    </div>;
  }
  if(model==="s8SumBars"){
    const {counts}=sums8(v);
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 440 230" aria-label={"Ordered pairs by sum. "+counts.map(t=>t.n+" has "+t.count).join(", ")}>
        <text x="220" y="19" textAnchor="middle">Number of pairs</text>
        {counts.map(({n,count},i)=><g key={n} transform={"translate("+(220+36*(i-(counts.length-1)/2))+" 179)"}>
          <rect x="-13" width="26" y={-count*21} height={count*21} fill={n===c?"var(--copper)":"var(--jade)"}/>
          <text textAnchor="middle" y={-count*21-7}>{count}</text>
          <text textAnchor="middle" y="23">{n}</text>
          {c===n&&<path d="M-12 27h24" className={s.axis}/>}
        </g>)}
        <text x="220" y="227" textAnchor="middle">Sum</text>
      </svg>
    </div>;
  }
  if(model==="s8CoinDie"){
    const {cells}=coinDie8(v);
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 440 148" aria-label={"Coin and die. Marked pairs "+(cells.flat().filter(t=>t.hit).map(t=>t.code).join(", ")||"none")}>
        <text x="220" y="25" textAnchor="middle">{b>c?"Empty interval":"Faces "+b+" to "+c+" inclusive"}</text>
        {cells.map((row,i)=>row.map((t,j)=>node(45+j*70,64+i*49,t.code,t.hit,61,40)))}
      </svg>
      {["Either","Heads","Tails"].map((word,i)=><button key={i} type="button" aria-pressed={a===i} onClick={()=>change(0,i)}>{word}</button>)}
    </div>;
  }
  if(model==="s8FlipPaths"){
    const {paths}=flips8(v),height=paths.length*25,label=["Exactly "+b+" heads","At least "+b+" heads","Heads first","Matching ends","Alternating"][c];
    return <div className={s.lab}>
      <p>{label} · H above, T below</p>
      <svg role="img" viewBox={"0 0 440 "+height} aria-label={label+". Marked paths "+(paths.filter(t=>t.hit).map(t=>t.code).join(", ")||"none")}>
        {countTo8(a).map(i=>countTo8(2**i).map(j=>{
          const step=height/2**i;
          return <line key={j} x1={15+(i-1)*280/a} x2={15+i*280/a} y1={(2*Math.floor((j-1)/2)+1)*step} y2={(j-.5)*step} className={s.axis}/>;
        }))}
        {paths.map(({code,hit},i)=>node(361,12.5+i*25,code,hit,112,23))}
      </svg>
      <button type="button" onClick={()=>change(2,(c+1)%5)}>Next event</button>
    </div>;
  }
  const {draws}=draws8(v),label=["Even","Multiple of 3","Below "+c,"Above "+c,"Multiple of 4","Contains 1","Starts with 4"][b],cols=draws.length/4;
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 236" aria-label={"Cards 1, 3, 4, 8. "+label+". Marked numbers "+(draws.filter(t=>t.hit).map(t=>t.word).join(", ")||"none")}>
      <text x="220" y="25" textAnchor="middle">{label}</text>
      {draws.map(({word,hit},i)=>node(220+68*(i%cols-(cols-1)/2),64+48*Math.floor(i/cols),word,hit,62,39))}
    </svg>
    <button type="button" onClick={()=>change(1,(b+1)%7)}>Next property</button>
  </div>;
}
