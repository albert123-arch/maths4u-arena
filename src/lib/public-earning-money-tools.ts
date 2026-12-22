import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type EarningModel="eaUnit"|"eaClock"|"eaSales"|"eaPayroll"|"eaSlip"|"eaWeekly"|"eaBands";
export const dollars=(n:number)=>"$"+(Math.round(n)/100).toFixed(2);
export function unitPay([units,cents,fixed]:number[]){
  const earned=units*cents;
  return {earned,base:fixed*100,total:fixed*100+earned};
}
export function shifts([minutes,hours,cents,premium]:number[]){
  const standard=Math.min(minutes,60*hours),extra=minutes-standard;
  const regular=Math.round(standard*cents/60),overtime=Math.round(extra*cents*(100+premium)/6000);
  return {standard,extra,regular,overtime,pay:regular+overtime};
}
export function commissions([a,b,first,second,fixed]:number[]){
  const one=Math.round(a*first),two=Math.round(b*second);
  return {one,two,fixed:100*fixed,total:one+two+100*fixed};
}
export function payroll([rate,hours,weeks,annual]:number[]){
  const weekly=Math.round(rate*hours),year=weekly*weeks,salary=100*annual;
  return {weekly,year,salary,margin:year-salary};
}
export function payslip([gross,percent,fixed]:number[]){
  const deduction=Math.round(gross*percent),total=deduction+fixed;
  return {gross:gross*100,deduction,fixed,total,net:gross*100-total};
}
export function weekly(v:number[]){
  const a=[...v.slice(0,4)].sort((x,y)=>x-y),total=a.reduce((s,x)=>s+x,0);
  return {a,total,mean:total/4,median:(a[1]+a[2])/2,range:a[3]-a[0]};
}
export function bands([income,free,span,rate,high]:number[]){
  const first=Math.min(income,free),second=Math.min(income-first,span),last=income-first-second;
  const lower=second*rate,upper=last*high,tax=lower+upper;
  return {first,second,last,lower,upper,tax,net:income*100-tax};
}
const money=(label:string):Limit=>[label,0,10000,1];
const rate:Limit=["Rate in cents",1,100000,1],pct=(label:string):Limit=>[label,0,50,0.5];
const flag=(label:string):Limit=>[label,0,1,1];
export const earningLabs:Record<EarningModel,Activity>={
  eaUnit:{
    title:"Combine a fixed fee and unit pay",fields:[["Paid units",0,1000,1],rate,money("Fixed fee ($)"),flag("Show total")],
    guide:["Decide what one unit means in this job. Enter the rate in cents and the fixed amount in dollars.","Increase the count by one. Compare the change in pay with the rate. Now set the count to zero.","Which part of the payment stays the same if the number of units doubles?"],
    result:v=>{const p=unitPay(v);return "Units "+dollars(p.earned)+" · total "+dollars(p.total);}
  },
  eaClock:{
    title:"Separate regular and extra minutes",fields:[["Minutes worked",0,3600,1],["Regular hours",0,50,1],rate,["Extra premium (%)",0,150,5],flag("Show pay")],
    guide:["Only the minutes beyond the regular limit earn the premium. A 50% premium means time and a half.","Move across the threshold by one minute. Compare the parts of the time bar and reveal their values.","Why divide minutes by 60 before using an hourly rate? Round each pay line once to the nearest cent."],
    result:v=>{const p=shifts(v);return "Regular "+dollars(p.regular)+" · extra "+dollars(p.overtime)+" · gross "+dollars(p.pay);}
  },
  eaSales:{
    title:"Compare two commissions",fields:[money("Sales A ($)"),money("Sales B ($)"),pct("A rate (%)"),pct("B rate (%)"),money("Base pay ($)")],
    guide:["Each sales figure has its own rate. Calculate the commissions separately.","Move sales from one category to another. Keep their combined value unchanged and compare your earnings.","When would the same total sales give the same commission regardless of the split?"],
    result:v=>{const p=commissions(v);return "Commission "+dollars(p.one+p.two)+" · total "+dollars(p.total);}
  },
  eaPayroll:{
    title:"Compare offers over the same year",fields:[rate,["Hours per week",1,60,0.5],["Paid weeks",1,52,1],["Annual salary ($)",0,150000,1],flag("Compare offers")],
    guide:["The hourly job pays for the weeks entered, with weekly pay rounded to cents. The alternative has a fixed annual salary.","Keep the hours and rate fixed. Change the paid weeks until the annual comparison changes direction.","What is the smallest whole number of paid weeks needed to beat the salary?"],
    result:v=>{const p=payroll(v);return "Weekly "+dollars(p.weekly)+" · annual "+dollars(p.year)+" · "+(p.margin===0?"level":(p.margin>0?"hourly job":"salary")+" ahead by "+dollars(Math.abs(p.margin)));}
  },
  eaSlip:{
    title:"Reconcile a pay slip",fields:[money("Gross pay ($)"),pct("Deduction (%)"),["Fixed cents",0,50000,1],flag("Show net")],
    guide:["These are fictional terms. Apply the percentage to gross pay, then add the fixed deduction once.","Compare two slips before and after changing gross pay. Follow the percentage line and the fixed amount separately.","Check the slip by adding take-home pay and all deductions. What if deductions exceed gross pay?"],
    result:v=>{const p=payslip(v);return "Deductions "+dollars(p.total)+(p.net<0?" · shortfall "+dollars(-p.net):" · net "+dollars(p.net));}
  },
  eaWeekly:{
    title:"Compare four weeks of earnings",fields:[money("Week 1 ($)"),money("Week 2 ($)"),money("Week 3 ($)"),money("Week 4 ($)"),flag("Sort weeks")],
    guide:["Compare the four weekly amounts before choosing a typical value.","Sort the values. Then raise the largest value by $40 and compare the mean with the median.","Which summary changes least if one unusually large payment arrives?"],
    result:v=>{const p=weekly(v);return "Mean "+dollars(100*p.mean)+" · median "+dollars(100*p.median)+" · range "+dollars(100*p.range);}
  },
  eaBands:{
    title:"Fill the bands in order",fields:[["Income ($)",0,150000,1],["Free band ($)",0,50000,1],["Next band width ($)",100,50000,100],["Middle rate (%)",0,25,1],["Top rate (%)",25,60,1],flag("Show tax")],
    guide:["This is a fictional tax table. The first band is free. Only the excess over both lower bands reaches the top rate.","Step across each boundary. Watch the income in each band and the tax charged on just that part.","How much extra tax is due on one more dollar at each stage?"],
    result:v=>{const p=bands(v);return "Middle "+dollars(p.lower)+" · top "+dollars(p.upper)+" · net "+dollars(p.net);}
  }
};
export const isEarningModel=(m:string):m is EarningModel=>Object.hasOwn(earningLabs,m);
