import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {compareCards,followCards,powerCards,type AlgebraChainsModel} from "@/lib/public-s8-algebra-chains-tools";

const add=(n:number)=>n<0?"− "+(-n):"+ "+n;
function card(x:number,y:number,label:string|number){
  return <g transform={"translate("+x+" "+y+")"}>
    <rect x="-42" y="-18" width="84" height="36" rx="6" stroke="currentColor" fill="var(--jade)" fillOpacity=".13"/>
    <text textAnchor="middle" y="6">{label}</text>
  </g>;
}
function arrow(x:number,y:number,op:string){
  return <g transform={"translate("+x+" "+y+")"}>
    <path d="M0 0v36m-7 -8l7 8l7 -8" className={s.span}/>
    <text x="13" y="24">{op}</text>
  </g>;
}
export default function AlgebraChainsLab({model,values:v,change}:ActivityProps<AlgebraChainsModel>){
  const [x,m,b,d,mask]=v;
  if(model==="s8Chain"){
    const {first,second,out}=followCards(v);
    const cards=[mask===3?"?":x,mask===1||mask===2?"?":first,mask===1||mask===3?"?":second,mask===2?"?":out];
    const ops=["× "+m,add(b),"÷ "+d];
    return <div className={s.lab}>
      <svg viewBox="0 0 330 286" role="img" aria-label={cards.map((c,i)=>(c==="?"?"missing":c)+" "+(ops[i]??"")).join(", ")}>
        {cards.map((n,i)=><g key={i}>{card(150,26+i*78,n)}{i<3&&arrow(150,47+i*78,ops[i])}</g>)}
      </svg>
      <button type="button" onClick={()=>change(4,mask?0:1)}>{mask?"Reveal cards":"Hide middle cards"}</button>
      <button type="button" onClick={()=>change(4,mask%3+1)}>Change gaps</button>
    </div>;
  }
  const exp=model==="s8ChainPower",show=exp?d:mask,index=exp?3:4;
  const result=exp?powerCards(v):compareCards(v);
  const first=exp?add(m):add(b),second=exp?(b===2?"Square":"Cube"):"× "+m,final=exp?first:add(d);
  const mid=[x+(exp?m:b),exp?x**b:x*m];
  return <div className={s.lab}>
    <svg viewBox="0 0 350 246" role="img" aria-label={"Start at "+x+". First chain "+first+" then "+second+". Second chain "+second+" then "+final+(show?". Outputs "+result.left+" and "+result.right:"")}>
      {[80,255].map((pos,i)=><g key={i}>
        {card(pos,26,x)}{arrow(pos,47,i?second:first)}
        {card(pos,105,mid[i])}{arrow(pos,126,i?final:second)}
        {card(pos,184,show?(i?result.right:result.left):"?")}
      </g>)}
      <text x="175" y="232" textAnchor="middle">{show?"First minus second = "+result.gap:"Predict both outputs"}</text>
    </svg>
    <button type="button" onClick={()=>change(index,1-show)}>{show?"Cover outputs":"Compare outputs"}</button>
    <button type="button" onClick={()=>change(0,-x)} disabled={x===0}>Opposite input</button>
  </div>;
}
