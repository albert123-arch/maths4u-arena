import { useState } from "react";
import { Button } from "./controls";
import { bars,track } from "./stage-seven-models";
import styles from "./stage-seven-models.module.css";

function Sample() {
  const [size,setSize]=useState(6);
  const [club,setClub]=useState(false);
  // Fixed, nested samples from a fictional class. Changing the size never redraws the first six.
  const all=[true,false,true,false,false,false,true,true,false,true,true,false];
  const players=[true,true,true,false,true,true,false,true,true,true,true,true];
  const count=(club?players:all).slice(0,size).filter(Boolean).length;
  return <>
    <h3>Who likes board games?</h3>
    <p>Predict the effect of asking more pupils. Keep the school list and change the sample size. Then keep the size and change only the list. These are fictional replies.</p>
    <label>Pupils asked<select value={size} onChange={e=>setSize(Number(e.target.value))}><option>6</option><option>12</option></select></label>
    <label>Sampling list<select value={Number(club)} onChange={e=>setClub(e.target.value==="1")}><option value="0">Whole school</option><option value="1">Games club</option></select></label>
    {bars("Replies out of "+size,["Yes","No"],[count,size-count],size)}
    <p role="status">{count} of {size} said yes. Would asking more club members remove selection bias?</p>
    <Button type="button" onClick={()=>{setSize(6);setClub(false);}}>Reset sample</Button>
  </>;
}

export default function MiniLab({lesson}:{lesson?:string}){
  const [value,setValue]=useState(2);
  const [fee,setFee]=useState(0);
  if(!["4.2","4.4","8.1"].includes(lesson??""))return null;
  const temp=lesson==="4.2";
  const end=value/4;
  return <aside className={styles.lab} aria-label="Mini lab">{lesson==="8.1"?<Sample/>:<>
    <h3>{temp?"Where does the sign change?":"Does doubling always work?"}</h3>
    <p>{temp?"Start at −1.25 °C. Predict the rise needed to reach zero. Move the final reading to check.":"One ticket costs £3. Predict the bill for twice as many tickets. Try again with a single booking fee."}</p>
    {!temp&&<label>Booking fee<select value={fee} onChange={e=>setFee(+e.target.value)}><option value={0}>£0</option><option value={4}>£4</option></select></label>}
    <label>{temp?"Final reading (°C)":"Tickets"} · {temp?end:value}
      <input type="range" min={temp?-8:1} max={temp?12:6} value={value} onChange={e=>setValue(+e.target.value)}/></label>
    {temp?track(-1.25,end,-3,4,"Temperature (°C)"):bars("Bill including the fee (£)",[value+" seats",2*value+" seats"],[3*value+fee,6*value+fee],40)}
    <p role="status">{temp?"Change from −1.25 °C to "+end+" °C is "+(end+1.25)+" °C.":"Twice the first bill would be £"+(6*value+2*fee)+". The second bill is £"+(6*value+fee)+"."}</p>
    <Button type="button" onClick={()=>{setValue(2);setFee(0);}}>Reset model</Button>
  </>}</aside>;
}
