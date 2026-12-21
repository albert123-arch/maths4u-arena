import type {ActivityProps} from "@/lib/public-activities";
import {align,area,bracket,cancelAcross,measure,type FractionsModel} from "@/lib/public-fractions-tools";
import s from "./fractions-lab.module.css";
type Props=ActivityProps<FractionsModel>;
const ink="currentColor",jade="var(--jade)",copper="var(--copper)",page="var(--page)",tint="var(--tint)";
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
const signed=(x:number)=>String(x).replace("-","−");
function Choices({items,index,first=0,props:{values,change}}:{items:string[];index:number;first?:number;props:Props}){
  return <div className={s.buttons}>{items.map((name,i)=><button key={name} aria-pressed={values[index]===i+first} onClick={()=>change(index,i+first)}>{name}</button>)}</div>;
}
function Grid({values,model}:Props){
  const {a,b,c,d}=area(values),two=model==="frStages",w=412/b,h=206/d;
  const label=two?a+" of "+b+" columns used first, then "+c+" of "+d+" rows of the remainder":a+" of "+b+" columns and "+c+" of "+d+" rows selected";
  return <>
    <svg role="img" aria-label={label} viewBox="0 0 520 309">
      <text x="260" y="26">{two?"First":"Columns"} · {a}/{b}</text>
      <g transform="translate(54 51)">
        {seq(b*d).map(i=>{
          const x=i%b,y=Math.floor(i/b),left=x<a,top=y<c,both=left&&top;
          const colour=two?(left?jade:top?copper:tint):both?ink:left?jade:top?copper:tint;
          return <g key={i} transform={"translate("+x*w+" "+y*h+")"}>
            <rect width={w} height={h} fill={colour} stroke={page} strokeWidth="1.4"/>
            {!two&&both&&<circle cx={w/2} cy={h/2} r={Math.min(w,h)*.19} fill={page}/>}
            {two&&!left&&!top&&<circle cx={w/2} cy={h/2} r={Math.min(w,h)*.19} fill={ink}/>}
          </g>;
        })}
        <rect width="412" height="206" stroke={ink} fill="none"/>
        <path d={"M0 -5v-7h"+(w*a)+"v7M417 0h8v"+c*h+"h-8"} fill="none" stroke={ink} strokeWidth="3"/>
      </g>
      <text x="260" y="291">{two?"Next share of the remainder":"Rows"} · {c}/{d}</text>
    </svg>
    <p>{two?"The dots mark what remains after both steps.":"The dotted cells belong to both selections."} The whole has {b} columns and {d} rows.</p>
  </>;
}
function Pieces({model,values:[a,b,c],change}:Props){
  const recover=model==="frRecover",unit=recover?a+b:b,count=Math.max(unit,a),w=444/count;
  return <>
    <svg role="img" aria-label={recover?a+" of "+unit+" parts contain "+c:"One whole is "+c+". Take "+a+" parts of size 1/"+b} viewBox="0 0 520 245">
      <text x="260" y="32">{recover?"Marked amount · "+c:"One whole · "+c}</text>
      <g transform="translate(38 85)">
        <path d={"M0 -10v-20h"+w*(recover?a:b)+"v20"} fill="none" stroke={ink} strokeWidth="3"/>
        {seq(count).map(i=><g key={i}>
          <rect x={i*w} width={w} height="66" fill={i<a?jade:tint} stroke={page} strokeWidth="2"/>
          {i>0&&i%unit===0&&<path d={"M"+i*w+" -5v76"} stroke={ink} strokeWidth="3"/>}
        </g>)}
        <rect width="444" height="66" stroke={ink} fill="none"/>
        <path d={"M0 76v20h"+w*(recover?unit:a)+"v-20"} fill="none" stroke={copper} strokeWidth="3"/>
      </g>
      <text x="260" y="226">{recover?"Whole · "+unit+" equal parts":"Take "+a+(a===1?" part":" parts")+" of size 1/"+b}</text>
    </svg>
    <div className={s.buttons}>{[-1,1].map(i=><button key={i} disabled={a+i<1||a+i>12} onClick={()=>change(0,a+i)}>{i<0?"One fewer":"One more"}</button>)}</div>
    <p>{recover?"Marked amount "+c+" across "+a+(a===1?" part.":" parts."):"Each part has value "+c+" ÷ "+b+"."}</p>
  </>;
}
function Term({n,d,x,y,colour=ink}:{n:number;d:number;x:number;y:number;colour?:string}){
  return <g transform={"translate("+x+" "+y+")"} fill={colour}>
    <text y="-11">{signed(n)}</text>
    <path d="M-32 0h64" stroke={colour} strokeWidth="2"/>
    <text y="27">{d}</text>
  </g>;
}
function Product({values}:Props){
  const [a,b,c,d]=values,{x,y,top,bottom}=cancelAcross(values);
  return <>
    <svg role="img" aria-label={"Multiply "+a+"/"+b+" by "+c+"/"+d+". Opposite common factors "+x+" and "+y} viewBox="0 0 520 258">
      <Term n={a} d={b} x={95} y={55}/><Term n={c} d={d} x={425} y={55}/>
      <path d="M135 78L385 33" stroke={copper} strokeWidth="3" strokeDasharray="9 5"/>
      <path d="M135 33L385 78" stroke={jade} strokeWidth="3" strokeDasharray="9 5"/>
      <circle cx="260" cy="55" r="20" fill={page}/><text x="260" y="62">×</text>
      <text x="260" y="130">Cancel diagonally</text>
      <text x="98" y="130" fill={jade}>÷{x}</text><text x="422" y="130" fill={copper}>÷{y}</text>
      <Term n={top[0]} d={bottom[0]} x={95} y={204}/><Term n={top[1]} d={bottom[1]} x={425} y={204}/>
      <text x="260" y="212">×</text>
    </svg>
    <p>Divide {signed(a)} and {d} by {x}. Divide {signed(c)} and {b} by {y}. Simplify the final product if necessary.</p>
  </>;
}
function Common(props:Props){
  const {left,right,den}=align(props.values),op=props.values[4],end=left+(op?-right:right);
  const min=Math.min(0,left,end),max=Math.max(0,left,end),scale=432/Math.max(1,max-min);
  const pos=(n:number)=>44+(n-min)*scale;
  const arrow=(from:number,to:number,y:number,colour:string)=>{
    const l=pos(from),r=pos(to),k=Math.sign(l-r)*Math.min(12,Math.abs(l-r)*.5);
    return <g fill="none" strokeWidth="4" stroke={colour}>
      <path d={"M"+l+" "+y+"H"+r}/>
      {l!==r&&<path d={"M"+(r+k)+" "+(y-9)+"L"+r+" "+y+"l"+k+" 9"}/>}
      <circle cx={l} cy={y} r="4" fill={colour}/>
    </g>;
  };
  return <>
    <Choices props={props} items={["Add","Subtract"]} index={4}/>
    <svg role="img" aria-label={"Start at zero, move "+left+" then "+(op?-right:right)+" units of 1/"+den} viewBox="0 0 520 238">
      <text x="260" y="27">Unit · 1/{den}</text>
      <text x="260" y="61" fill={jade}>First move · {signed(left)} units</text>
      {arrow(0,left,89,jade)}
      <path d={"M"+pos(left)+" 89v66"} stroke={ink} strokeDasharray="4 4" strokeWidth="2"/>
      <path d={"M44 122H476M"+pos(0)+" 108v28"} stroke={ink} strokeWidth="2" fill="none"/>
      {max-min<=48&&seq(max-min+1).map(i=><path key={i} d={"M"+pos(min+i)+" 117v10"} stroke={ink}/>)}
      {arrow(left,end,155,copper)}
      <text x="260" y="199" fill={copper}>Second move · {signed(op?-right:right)} units</text>
      <text x="260" y="232">Start at zero</text>
    </svg>
    <p>A = {signed(left)}/{den} · B = {signed(right)}/{den}. Follow the top arrow first.</p>
  </>;
}
function Brackets(props:Props){
  const [a,b,c,d,order]=props.values,inside=order===1,{first}=bracket(props.values);
  return <>
    <Choices props={props} items={["A × (B + C)","A × B + C"]} index={4} first={1}/>
    <svg role="img" aria-label={"A is "+a+"/"+d+", B is "+b+"/"+d+", C is "+c+"/"+d+". "+(inside?"Add B and C first":"Multiply A and B first")} viewBox="0 0 520 229">
      <rect x={inside?195:25} y="15" width="300" height="95" rx="14" stroke={jade} strokeWidth="3" fill={tint}/>
      {[a,b,c].map((n,i)=><Term key={i} n={n} d={d} x={90+170*i} y={65}/>)}
      <text x="175" y="72">×</text><text x="345" y="72">+</text>
      <text x="260" y="152">Do the boxed calculation first</text>
      <text x="260" y="206" fontWeight="700">{inside?a+"/"+d+" × "+first:first+" + "+c+"/"+d}</text>
    </svg>
  </>;
}
function Division({values,change}:Props){
  const {available,size,den,groups,rest}=measure(values),w=444/Math.max(available,size);
  return <>
    <svg role="img" aria-label={available+" units available. Group size "+size+". "+rest+" units remain."} viewBox="0 0 520 308">
      <text x="260" y="28">Available · {available} small units</text>
      <g transform="translate(38 43)">
        <rect width={available*w} height="46" fill={jade}/>
        {groups<=42&&seq(groups).map(i=><path key={i} d={"M"+(i*size*w)+" 0v46"} stroke={page} strokeWidth="2"/>)}
        {rest>0&&<rect x={groups*size*w} width={rest*w} height="46" fill={copper}/>}
        <rect y="68" width={w*size} height="37" fill="none" stroke={ink} strokeWidth="2"/>
        {size<=40&&seq(size).map(i=><path key={i} d={"M"+w*i+" 68v37"} stroke={ink}/>)}
      </g>
      <text x="260" y="178">One group · {size} small units</text>
      <rect x="38" y="205" width="444" height="43" fill={tint} stroke={ink} strokeWidth="2"/>
      <rect x="38" y="205" width={444*rest/size} height="43" fill={copper}/>
      {size<=40&&seq(size-1).map(i=><path key={i} d={"M"+(38+(i+1)*444/size)+" 205v43"} stroke={ink}/>)}
      <text x="260" y="284">Left over · {rest} of {size} units in a group</text>
    </svg>
    <p>One small unit is 1/{den}. The bottom strip always represents one group.{groups>42?" Individual full groups are too small to mark.":""}</p>
    <button onClick={()=>change(2,1)}>Try a unit fraction divisor</button>
  </>;
}
const labs={frArea:Grid,frStages:Grid,frScale:Pieces,frRecover:Pieces,frProduct:Product,frCommon:Common,frBrackets:Brackets,frDivide:Division};
export default function FractionsLab(props:Props){
  const Diagram=labs[props.model];
  return <div className={s.lab}><Diagram {...props}/></div>;
}
