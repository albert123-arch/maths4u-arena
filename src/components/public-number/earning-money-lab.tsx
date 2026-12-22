import type {ActivityProps} from "@/lib/public-activities";
import {bands,commissions,dollars,payroll,payslip,shifts,unitPay,weekly,type EarningModel} from "@/lib/public-earning-money-tools";
import s from "./earning-money-lab.module.css";

type Props=ActivityProps<EarningModel>;
type Entry=[string,number];
function Bars({entries,unit=""}:{entries:Entry[];unit?:string}){
  const max=Math.max(1,...entries.map(e=>e[1])),labels=entries.map(([name,val])=>name+" "+(unit?val+unit:dollars(val)));
  return <svg viewBox={"0 0 418 "+(entries.length*62+6)} role="img" aria-label={labels.join(". ")}>
    {entries.map(([,v],i)=><g transform={"translate(10 "+(i*62+2)+")"} key={i}>
      <text x="0" y="21">{labels[i]}</text>
      <rect x="0" y="30" width="396" height="17" rx="3" className={s.bg}/>
      <rect x="0" y="30" width={396*v/max} height="17" rx="3" className={i%2?s.warm:s.cool}/>
    </g>)}
  </svg>;
}
function Toggle({values:v,change,children}:Props&{children:string}){
  const i=v.length-1;
  return <button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{children}</button>;
}
function View(props:Props){
  const {model,values:v,change}=props;
  switch(model){
    case "eaUnit":{
      const p=unitPay(v);
      return <>
        <p>{v[0]} units × {dollars(v[1])} each</p>
        <Bars entries={[["Unit earnings",p.earned],["Fixed fee",p.base]]}/>
        <button type="button" disabled={v[0]===1000} onClick={()=>change(0,v[0]+1)}>One more unit</button>
        <Toggle {...props}>Show total</Toggle>
        {!!v[3]&&<p>Total {dollars(p.total)}</p>}
      </>;
    }
    case "eaClock":{
      const p=shifts(v);
      return <>
        <p>Limit {v[1]*60} min · overtime at {100+v[3]}%</p>
        <Bars entries={[["Regular",p.standard],["Extra",p.extra]]} unit=" min"/>
        <button type="button" onClick={()=>change(0,60*v[1])}>At limit</button>
        <button type="button" onClick={()=>change(0,60*v[1]+30)}>Half hour over</button>
        <Toggle {...props}>Show pay</Toggle>
        {!!v[4]&&<p>{dollars(p.regular)} + {dollars(p.overtime)} = {dollars(p.pay)}</p>}
      </>;
    }
    case "eaSales":{
      const p=commissions(v);
      return <>
        <p>Sales {dollars(100*(v[0]+v[1]))} · base {dollars(p.fixed)}</p>
        <Bars entries={[["A commission",p.one],["B commission",p.two]]}/>
        <button type="button" onClick={()=>change(3,v[2])}>Match rates</button>
      </>;
    }
    case "eaPayroll":{
      const p=payroll(v);
      return <>
        <p>{v[1]} hours × {dollars(v[0])} · {v[2]} paid weeks</p>
        <Bars entries={[["Hourly job per year",p.year],["Salary per year",p.salary]]}/>
        <button type="button" onClick={()=>change(2,52)}>All 52 weeks</button>
        <Toggle {...props}>Compare offers</Toggle>
        {!!v[4]&&<p>{p.margin===0?"Same annual pay":(p.margin>0?"Hourly job":"Salary")+" pays "+dollars(Math.abs(p.margin))+" more per year"}</p>}
      </>;
    }
    case "eaSlip":{
      const p=payslip(v);
      return <>
        <p>Gross {dollars(p.gross)} · deduction rate {v[1]}%</p>
        <Bars entries={[["Percentage deduction",p.deduction],["Fixed deduction",p.fixed],["All deductions",p.total]]}/>
        <button type="button" onClick={()=>change(2,0)}>Remove fixed fee</button>
        <Toggle {...props}>Show net</Toggle>
        {!!v[3]&&<p>{p.net<0?"Shortfall "+dollars(-p.net):"Take home "+dollars(p.net)}</p>}
      </>;
    }
    case "eaWeekly":{
      const p=weekly(v);
      return <>
        <Bars entries={(v[4]?p.a:v.slice(0,4)).map((x,i)=>[(v[4]?"Rank ":"Week ")+(i+1),100*x])}/>
        <Toggle {...props}>Sort weeks</Toggle>
        <p>Total {dollars(100*p.total)}</p>
      </>;
    }
    case "eaBands":{
      const p=bands(v),cap=v[1]+v[2];
      return <>
        <p>Illustrative bands · tax-free to {dollars(100*v[1])}</p>
        <Bars entries={[["At 0%",100*p.first],["At "+v[3]+"%",100*p.second],["At "+v[4]+"%",100*p.last]]}/>
        <button type="button" onClick={()=>change(0,v[1])}>First threshold</button>
        <button type="button" onClick={()=>change(0,cap)}>Second threshold</button>
        <button type="button" onClick={()=>change(0,cap+1)}>$1 above</button>
        <Toggle {...props}>Show tax</Toggle>
        {!!v[5]&&<table><caption>Tax on each part</caption>
          <thead><tr><th scope="col">Rate</th><th scope="col">Income</th><th scope="col">Tax</th></tr></thead>
          <tbody>{[[0,p.first,0],[v[3],p.second,p.lower],[v[4],p.last,p.upper]].map(([rate,amount,tax],i)=>
            <tr key={i}><th scope="row">{rate}%</th><td>{dollars(100*amount)}</td><td>{dollars(tax)}</td></tr>)}</tbody>
          <tfoot><tr><th scope="row" colSpan={2}>Total tax</th><td>{dollars(p.tax)}</td></tr></tfoot>
        </table>}
      </>;
    }
  }
}
export default function EarningLab(props:Props){
  return <div className={s.lab}><View {...props}/></div>;
}
