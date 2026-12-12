import {useState,type ReactNode} from "react";
import {Button} from "./controls";
import {DiagramZoom} from "./diagram-zoom";
import styles from "./stage-eight-studio.module.css";

const ink="#153654",blue="#1561a5",orange="#a13e0c",sky="#c3e4fc",sand="#ffe098";
type Lab={
  name:string; question:string; choices:string[]; answer:number; why:string;
  control:string; min:number; max:number; start:number; step?:number;
  next:string; state:(n:number)=>[string,ReactNode];
};
function bar(y:number,text:string,fraction:number,fill=sky){
  return <g>
    <text x="160" y={y-9}>{text}</text>
    <rect x="20" y={y} width="280" height="25" fill="white" stroke={ink}/>
    <rect x="20" y={y} width={280*fraction} height="25" fill={fill} stroke={ink}/>
  </g>;
}
const list=(count:number,f:(j:number)=>ReactNode)=>Array.from({length:count},(_,j)=><g key={j}>{f(j)}</g>);
function grid(systems:boolean,n:number){
  const x=(a:number)=>systems?43+28*a:160+28*a;
  const y=(a:number)=>systems?184-16*a:184-9*a;
  const left=systems?0:-5,right=systems?9:5,top=systems?10:18;
  return <g>
    {list(right-left+1,j=><>
      <path d={"M"+x(left+j)+" "+y(0)+"V"+y(top)} stroke="#c8d9ec"/>
      <text x={x(left+j)} y="202">{left+j}</text>
    </>)}
    {list(top/2+1,j=><>
      <path d={"M"+x(left)+" "+y(2*j)+"H"+x(right)} stroke="#c8d9ec"/>
      {j>0&&<text x={x(left)-13} y={y(2*j)+4}>{2*j}</text>}
    </>)}
    <path data-fixed-axes="" d={"M"+x(left)+" 184H"+x(right)+"M"+x(0)+" 184V"+y(top)} stroke={ink} strokeWidth="2"/>
    <text x={x(0)+10} y="14">y</text><text x={x(right)+10} y="179">x</text>
    {systems?<g>
      <path d={"M"+x(0)+" "+y(1)+"L"+x(9)+" "+y(10)} stroke={blue} strokeWidth="3"/>
      <path d={"M"+x(0)+" "+y(n)+"L"+x(n)+" "+y(0)} stroke={orange} strokeWidth="3" strokeDasharray="6 3"/>
      <circle cx={x((n-1)/2)} cy={y((n+1)/2)} r="5" fill={ink}/>
    </g>:<g>
      <path d={"M"+x(-4)+" "+y(16)+" Q"+x(0)+" "+y(-16)+" "+x(4)+" "+y(16)} fill="none" stroke={blue} strokeWidth="3"/>
      <path d={"M"+x(-5)+" "+y(n*n)+"H"+x(5)} stroke={orange} strokeDasharray="5 3"/>
      <circle cx={x(-n)} cy={y(n*n)} r="5" fill={ink}/>
      <circle cx={x(n)} cy={y(n*n)} r="5" fill={orange}/>
    </g>}
  </g>;
}
const labs:Record<string,Lab>={
  expressions:{
    name:"Expand a rectangle",question:"A rectangle has sides x + 3 and x + 2. Which term accounts for both narrow strips?",
    choices:["6x","5x","5"],answer:1,why:"The strips have areas 3x and 2x. The corner is always 6.",
    control:"Value of x",min:1,max:6,start:3,next:"Try two values of x. Which part changes fastest?",
    state:n=>{
      const a=n*18;
      return ["Area = "+n*n+" + "+3*n+" + "+2*n+" + 6 = "+(n+3)*(n+2)+" square units.",
        <g key="model" transform={"translate("+(160-(a+54)/2)+" "+(116-(a+36)/2)+")"}>
          <rect width={a} height={a} fill={sky} stroke={ink}/><rect x={a} width="54" height={a} fill={sand} stroke={ink}/>
          <rect y={a} width={a} height="36" fill={sand} stroke={ink}/><rect x={a} y={a} width="54" height="36" fill="white" stroke={ink}/>
          <text x={a/2} y="-9">x</text><text x={a+27} y="-9">3</text>
          <text x="-14" y={a/2+4}>x</text><text x="-14" y={a+22}>2</text>
          <text x={a/2} y={a/2+4}>{n*n}</text><text x={a+27} y={a/2+4}>{3*n}</text>
          <text x={a/2} y={a+22}>{2*n}</text><text x={a+27} y={a+22}>6</text>
        </g>];
    },
  },
  formulae:{
    name:"Undo the machine",question:"The machine squares a positive number, then triples it. Which operation comes first on the way back?",
    choices:["Square root","Divide by 3","Subtract 3"],answer:1,why:"The last operation going forward is the first one to undo.",
    control:"Original input",min:1,max:10,start:4,next:"Hide the input and explain how to recover it from the bottom row.",
    state:n=>["The inverse takes "+3*n*n+" back to "+n+".",
      <g key="model"><text x="160" y="36">Square, then multiply by 3</text>
        <text x="160" y="78" fontSize="22" fill={blue}>{n} → {n*n} → {3*n*n}</text>
        <path d="M20 104H300" stroke={ink}/>
        <text x="160" y="136">Divide by 3, then take the square root</text>
        <text x="160" y="176" fontSize="22" fill={orange}>{3*n*n} → {n*n} → {n}</text></g>],
  },
  "equations-limits":{
    name:"On the rounding boundary",question:"A reading rounds to 12 to the nearest whole unit. Halfway values round up. Does 12.5 qualify?",
    choices:["Yes","No"],answer:1,why:"The interval includes 11.5 and excludes 12.5.",
    control:"Actual reading",min:11,max:13,step:0.1,start:12.5,next:"Compare 11.5 with 12.5. What do the dots mean?",
    state:n=>[n+" rounds to "+Math.round(n)+". "+(Math.round(n)===12?"Inside.":"Outside."),
      <g key="model"><path d="M20 112H300" stroke={ink} strokeWidth="2"/><path d="M90 112H230" stroke={blue} strokeWidth="6"/>
        {list(21,j=><path d={"M"+(20+14*j)+" 112v"+(j%5?6:12)} stroke={ink}/>)}
        {list(5,j=><text x={20+70*j} y="146">{11+j/2}</text>)}
        <circle cx="90" cy="112" r="7" fill={blue}/><circle cx="230" cy="112" r="7" stroke={blue} strokeWidth="3" fill="white"/>
        <g transform={"translate("+(20+140*(n-11))+" 0)"}><text y="63">{n}</text><path d="M-7 76H7L0 94Z" fill={orange}/></g></g>],
  },
  "linear-systems":{
    name:"Where do the lines meet?",question:"The solid line is y = x + 1. The dashed line is y = b − x. If b increases by 2, how far right does their crossing move?",
    choices:["1 unit","2 units","It stays still"],answer:0,why:"At the crossing 2x = b − 1. Increasing b by 2 increases x by 1.",
    control:"Intercept b",min:1,max:9,start:5,next:"Set b to 8. Check the crossing in both equations.",
    state:n=>["Crossing at ("+(n-1)/2+", "+(n+1)/2+").",grid(true,n)],
  },
  "draw-and-read-lines":{
    name:"Two points at one height",question:"On y = x², how many points have height 9?",
    choices:["One","Two","Three"],answer:1,why:"Both 3 and −3 have square 9.",
    control:"Distance from the y-axis",min:0,max:4,start:3,next:"Bring the two points together. Which height occurs just once?",
    state:n=>[n?"At height "+n*n+", x is −"+n+" or "+n+".":"One point at the origin.",grid(false,n)],
  },
  "inputs-and-rules":{
    name:"Reverse a square",question:"A machine squares its input. Can you always tell which real input it received?",
    choices:["Yes","No"],answer:1,why:"Opposite inputs give the same square.",
    control:"Distance from zero",min:0,max:4,start:2,next:"Which output has exactly one possible input?",
    state:n=>[n?"Both inputs give "+n*n+".":"Only 0 gives 0.",grid(false,n)],
  },
  sequencing:{
    name:"Build a growing border",question:"Join n square frames in a row. Neighbours share one side. How many new sticks does each extra frame need?",
    choices:["2","3","4"],answer:1,why:"The first uses four sticks. Each extra square shares one stick.",
    control:"Number of squares",min:1,max:8,start:3,next:"Write a rule for 100 squares. Check it on 8 first.",
    state:n=>[n+" squares need "+(3*n+1)+" sticks.",
      <g key="model" transform={"translate("+(160-17*n)+" 85)"}><path d="M0 0v34" stroke={orange} strokeWidth="4"/>
        {list(n,j=><path d={"M"+34*j+" 0h34v34H"+34*j} stroke={blue} strokeWidth="3" fill="none"/>)}
        {list(n+1,j=><><circle cx={34*j} cy="0" r="3"/><circle cx={34*j} cy="34" r="3"/></>)}</g>],
  },
  "compound-percentages":{
    name:"Does a rise cancel a fall?",question:"A £100 price rises by 20%, then falls by 20%. Where does it finish?",
    choices:["Below £100","At £100","Above £100"],answer:0,why:"The reduction uses the higher price as its base.",
    control:"Equal rise and fall (%)",min:0,max:50,step:5,start:20,next:"Try doubling the rate. Does the loss double?",
    state:n=>{
      const final=(100+n)*(1-n/100);
      return ["Overall loss £"+(100-final).toFixed(2)+".",<g key="model">{bar(31,"Start £100",100/150)}{bar(99,"After rise £"+(100+n),(100+n)/150,sand)}{bar(167,"After fall £"+final.toFixed(2),final/150)}</g>];
    },
  },
  "scale-and-area":{
    name:"Count the image squares",question:"The side of a square triples. What happens to its area?",
    choices:["×3","×6","×9"],answer:2,why:"Three times as many rows each contain three times as many squares.",
    control:"Length factor",min:1,max:6,start:3,next:"Can a whole-number length factor give an area factor of 20?",
    state:n=>["Perimeter factor "+n+". Area factor "+n*n+".",<g key="model">
      <rect x="42" y="91" width="28" height="28" fill={sand} stroke={ink}/>
      {list(n*n,j=><rect x={120+28*(j%n)} y={189-28*(1+Math.floor(j/n))} width="28" height="28" fill={sky} stroke={ink}/>)}</g>],
  },
  outcomes:{
    name:"Replace the first disc?",question:"A bag has 2 red and 4 blue discs. The first draw is red. Without replacement, what is the chance of another red?",
    choices:["2 out of 6","1 out of 5","1 out of 6"],answer:1,why:"Remove one red disc from both the red count and the total.",
    control:"Red discs before drawing",min:1,max:5,start:2,next:"Try one red disc. Which second draw is impossible without replacement?",
    state:n=>["Chance of red next: "+n+" out of 6 with replacement, "+(n-1)+" out of 5 without.",
      <g key="model">{list(2,j=><><text x="160" y={30+j*95}>{j?"First red kept out":"First red returned"}</text>
        {list(6-j,k=><g transform={"translate("+(45+46*k+j*23)+" "+(65+95*j)+")"}>
          <circle r="18" fill={k<n-j?"#ffe0d8":sky} stroke={ink}/><text y="4">{k<n-j?"R":"B"}</text></g>)}</>)}</g>],
  },
  "compare-and-question":{
    name:"Change only the scale",question:"Scores rise from 46 to 49. A chart starts at 43. Is the second score double the first?",
    choices:["Yes","No"],answer:1,why:"The bars double in height at this scale. The scores differ by only three points.",
    control:"Axis starts at",min:0,max:45,start:43,next:"Set the start to zero. What changed and what stayed fixed?",
    state:n=>["Score increase 3. Bar height ratio "+((49-n)/(46-n)).toFixed(2)+".",
      <g key="model"><path d="M48 22V178H290" stroke={ink} strokeWidth="2"/><text x="27" y="183">{n}</text><text x="27" y="33">50</text>
        {list(2,j=>{const h=150*(46+j*3-n)/(50-n);return <><rect x={86+102*j} y={178-h} width="70" height={h} fill={j?sand:sky} stroke={ink}/>
          <text x={121+102*j} y={171-h}>{46+3*j}</text><text x={121+102*j} y="198">{j?"After":"Before"}</text></>;})}</g>],
  },
  "test-a-claim":{
    name:"Which mean gets more weight?",question:"Group A has a mean score of 4. Group B has a mean of 10. If B is larger, where is the combined mean?",
    choices:["Below 7","Exactly 7","Above 7"],answer:2,why:"Each person counts once, so the larger group pulls the result closer to its mean.",
    control:"People in group B",min:1,max:18,start:12,next:"Find the group size that gives exactly 7. Explain why.",
    state:n=>["Combined mean "+((24+10*n)/(6+n)).toFixed(2)+" to two decimal places.",
      <g key="model">{bar(67,"A · 6 people · 4 each",6/(6+n))}{bar(149,"B · "+n+" people · 10 each",n/(6+n),sand)}</g>],
  },
};
function Investigation({lab}:{lab:Lab}){
  const [n,set]=useState(lab.start),[choice,choose]=useState(""),[shown,reveal]=useState(false);
  const [result,diagram]=lab.state(n);
  return <section className={styles.panel} aria-label={lab.name} data-investigation="">
    <h3>{lab.name}</h3><p>{lab.question}</p>
    <label>Your prediction
      <select value={choice} onChange={e=>choose(e.target.value)} disabled={shown}>
        <option value="">Choose one</option>
        {lab.choices.map((text,index)=><option key={text} value={index}>{text}</option>)}
      </select>
    </label>
    {!shown?<Button type="button" disabled={!choice} variant="primary" onClick={()=>reveal(true)}>Test prediction</Button>:<>
      <p>{Number(choice)===lab.answer?"Your prediction fits. ":"Check your prediction. "}{lab.why}</p>
      <DiagramZoom controlsAfter>
        <svg viewBox="0 0 320 212" role="img" aria-label={lab.name+". "+result} fill={ink} fontSize="13" textAnchor="middle">
          <rect width="320" height="212" fill="#f6faff" rx="9"/>{diagram}
        </svg>
      </DiagramZoom>
      <label>{lab.control} · {n}
        <input type="range" min={lab.min} max={lab.max} step={lab.step??1} value={n}
          onChange={e=>set(e.currentTarget.valueAsNumber)} aria-valuetext={String(n)}/>
      </label>
      <p role="status">{result}</p><p>{lab.next}</p>
      <Button type="button" onClick={()=>{set(lab.start);choose("");reveal(false);}}>Reset investigation</Button>
    </>}
  </section>;
}
export default function StageNineStudio({id}:{id:string}){
  const lab=labs[id.slice(14)];
  return lab?<Investigation key={id} lab={lab}/>:null;
}
