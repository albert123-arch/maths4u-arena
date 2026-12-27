import type {Activity} from "./public-activities";
import {binomialRow} from "./public-am-binomial-tools";

export type P1BinomialParametersModel="p1ParameterFit"|"p1SignPair"|"p1KeepZero"|"p1IntegerPower"|"p1PairAudit";
// Compare the coefficient at degree d in (1+h x)(a+k x)^n with a target.
// Each row gives n, a, d, target and h. The optional outside factor is 1 when h is zero.
const direct=[[4,2,1,-96,0],[5,1,3,80,0],[3,3,1,18,0],[6,1,1,16,-2],[3,2,1,-4,1],[5,1,3,-270,0]];
const even=[[6,1,2,60,0],[5,2,2,720,0],[5,1,4,80,0],[3,3,2,0,0],[4,1,2,-24,0]];
// Compare the coefficient at degree two with a multiple of the one at degree one.
const compare=[[5,1,4],[4,2,-3],[3,1,3],[7,1,-3],[5,1,0],[5,1,3]];
const exponents=[[1,36],[2,60],[-3,90],[1,26],[-2,0],[3,252]];
// Exponent, constant and linear coefficient of (a+b x)^n.
const systems=[[4,16,96],[4,1,-8],[3,-8,36],[6,1,0],[2,9,-24],[5,32,-80]];
const raised=(n:number)=>n===1?"":String(n).split("").map(c=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]).join("");
const bracket=(n:number,a:number,b:number)=>"("+a+(b<0?" − ":" + ")+(Math.abs(b)===1?"":Math.abs(b))+"x)"+raised(n);
const signed=(v:number)=>v<0?"("+v+")":String(v);
const values=Array.from({length:9},(_,i)=>i-4);

export function parameterTrial(model:P1BinomialParametersModel,[step,k,control,view]:number[]){
  const fit=model==="p1ParameterFit",sign=model==="p1SignPair",zero=model==="p1KeepZero";
  const integer=model==="p1IntegerPower",pair=model==="p1PairAudit";
  const [power,base,d,goal,h]=(fit?direct:even)[k-1]??[];
  const [exponent,initial,multiple]=compare[k-1]??[];
  const [weight,quadratic]=exponents[k-1]??[];
  const [fixed,constant,linear]=systems[k-1]??[];
  const n=integer?step:pair?fixed:zero?exponent:power;
  const a=pair?step:integer?1:zero?initial:base,b=pair?control:integer?control?-weight:weight:step;
  const shift=fit?h:0,degree=integer||zero?2:pair?1:d;
  function trial(v:number,w:number){
    const row=binomialRow(integer?v:n,pair?v:a,pair?w:integer?b:v).map(x=>x||0);
    const left=row[0],first=row[1],second=row[2]??0;
    const actual=(row[degree]??0)+shift*(row[degree-1]??0);
    const expected=pair?linear:integer?quadratic:zero?multiple*first||0:fit&&control?-goal:goal;
    const allowed=zero?!control||v!==0:!sign||!control||(control===1?v>0:v<0);
    const equal=actual===expected&&(!pair||left===constant);
    return {v,w,row,left,first,second,actual,expected,allowed,equal,match:allowed&&equal};
  }
  const selected=trial(step,control);
  const {first,second,left,actual,expected,allowed,equal,match}=selected;
  const choices=integer?Array.from({length:12},(_,i)=>i+1):values;
  const table=pair?values.flatMap(v=>values.map(w=>trial(v,w))):choices.map(v=>trial(v,control));
  const matches=table.filter(t=>t.match);
  const rule=sign?["All real k","Positive k","Negative k"][control]:zero?control?"Non-zero k":"All real k":
    integer?"Positive integer n":pair?"Both coefficients must match":"Match the signed target";
  const label=(shift?bracket(1,1,shift):"")+bracket(n,a,b);
  const title=fit?"Test a proposed multiplier":sign?"Keep both sign choices":zero?"Check the zero case":
    integer?"Test whole exponents":"Reconstruct a pair";
  const caption=integer?"Exponent n = "+step:pair?"a = "+step+" · b = "+control:"Multiplier k = "+step;
  const target=zero?"Quadratic = "+multiple+" × linear":pair?"Constant "+constant+" · linear "+linear:"Power "+degree+" · target "+expected;
  const status=!allowed?"Excluded by condition":match?"Match":"No match";
  const formula=pair?signed(a)+"^{"+n+"}="+left+",\\quad "+n+"("+a+")^{"+(n-1)+"}("+b+")="+first:
    zero?"c_2-"+signed(multiple)+"c_1="+(actual-expected):
    integer&&n===1?"c_2=0":shift?"c_1="+first+"+("+shift+")("+left+")="+actual:
      "c_{"+degree+"}=\\binom{"+n+"}{"+degree+"}("+a+")^{"+(n-degree)+"}("+b+")^{"+degree+"}="+actual;
  const report=(pair?"Constant "+left+". Linear "+first+". Quadratic "+second+".":
    "Coefficient "+actual+". Target "+expected+". Linear "+first+".")+" "+status+". Grid matches "+matches.length+".";
  const hint=fit?"Compare the complete coefficient with the dashed target. The plotted integers are trials. Solve the equation for other real values too.":
    sign?"An even power cannot distinguish opposite signs. A sign condition can remove either branch.":
    zero?"Read both bars before dividing by k. The candidate zero may make both sides zero.":
    integer?"Only the marked positive integers can be exponents here. Check both neighbours when the target falls between their outputs.":
    "Each dot tests a pair. A ring marks the selected pair. Check the constant and the linear coefficient for that same pair.";
  return {fit,sign,zero,integer,pair,step,k,control,view,n,a,b,degree,shift,multiple,constant,linear,table,choices,matches,
    first,second,left,actual,expected,allowed,equal,match,rule,label,title,caption,target,status,formula,report,hint};
}

function lab(title:string,model:P1BinomialParametersModel,probe:Activity["fields"][number],count:number,
  option:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[probe,["Case",1,count,1],option,["View",0,2,1]],guide,result:v=>parameterTrial(model,v).report};
}
const probe:Activity["fields"][number]=["Trial k",-4,4,1];
export const p1BinomialParametersLabs:Record<P1BinomialParametersModel,Activity>={
  p1ParameterFit:lab("Fit a coefficient","p1ParameterFit",probe,direct.length,["Negate target",0,1,1],[
    "Read the target degree and signed value.","Try both signs of the multiplier.","Check whether an exact solution can lie between the plotted integers."
  ]),
  p1SignPair:lab("Compare opposite signs","p1SignPair",probe,even.length,["Sign rule",0,2,1],[
    "Test equal magnitudes with opposite signs.","Compare the linear term with the requested even power.","Switch the rule from all real values to positive or negative values."
  ]),
  p1KeepZero:lab("Preserve a zero branch","p1KeepZero",probe,compare.length,["Exclude zero",0,1,1],[
    "Compare the quadratic coefficient with a multiple of the linear one.","Set the multiplier to zero before cancelling it.","Exclude zero only if the condition requires it."
  ]),
  p1IntegerPower:lab("Check the exponent restriction","p1IntegerPower",["Trial n",1,12,1],exponents.length,["Reverse x sign",0,1,1],[
    "Move through the positive integers.","Find a match or bracket the target between consecutive points.","Reverse the inner sign and observe both coefficients."
  ]),
  p1PairAudit:lab("Keep the parameters paired","p1PairAudit",["Trial a",-4,4,1],systems.length,["Trial b",-4,4,1],[
    "Fit the constant before selecting the second parameter.","Check the linear coefficient at the same point.","Reverse both signs and test whether the two conditions are preserved."
  ])
};
export const isP1BinomialParametersModel=(key:string):key is P1BinomialParametersModel=>Object.hasOwn(p1BinomialParametersLabs,key);
