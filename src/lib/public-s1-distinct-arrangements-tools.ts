import type {Activity} from "./public-activities";

export type S1DistinctArrangementsModel="s1TwoBranches"|"s1OrderedPlaces"|"s1OuterDigits"|"s1NamedDistance"|"s1RelativeOrder";
export function arrangements(n:number,r=n){
  if(r<0||r>n)return 0;
  let v=1;
  for(let i=0;i<r;i++)v*=n-i;
  return v;
}
export const choose=(n:number,r:number)=>r<0||r>n?0:arrangements(n,r)/arrangements(r);
export const abcOrders=["ABC","ACB","BAC","BCA","CAB","CBA"];

export function distinctArrangementsTrial(model:S1DistinctArrangementsModel,[step,k,c,view]:number[]){
  const branches=model==="s1TwoBranches",slots=model==="s1OrderedPlaces",digits=model==="s1OuterDigits",
    distance=model==="s1NamedDistance",relative=model==="s1RelativeOrder";
  const n=branches?5:k,items=Array.from({length:n},(_,i)=>i);
  const r=slots||digits?step:2;
  const west=k*step,east=2*c;
  const factors=Array.from({length:r},(_,i)=>c===1?n:Math.max(0,n-i));
  const ordered=arrangements(n,r),slotCount=c===0?ordered:c===1?n**r:choose(n,r);
  const slotMode=["Order matters","Allow repeats in order","Ignore order"][c%3];
  const allowEnd=(b:number)=>!c||b%2===(c===2?1:0);
  const allowed=(a:number,b:number)=>a>=(c===3?3:1)&&a!==b&&allowEnd(b);
  const middle=arrangements(n-2,r-2),zero=items.filter(a=>allowed(a,0)).length,
    others=items.reduce((s,a)=>s+items.filter(b=>b>0&&allowed(a,b)).length,0);
  const digitCount=(zero+others)*middle;
  const gap=distance?step:0,starts=Math.max(0,n-1-gap);
  const positions=items.flatMap(i=>items.filter(j=>j>i&&(c>=2?j-i>gap:j-i===gap+1)).map(j=>[i,j]));
  const orders=c%2?1:2,fill=arrangements(n-2),pairCount=orders*positions.length*fill;
  const matches=(word:string)=>c===6?word[0]==="A":c%3===0?word.indexOf("A")<word.indexOf("B"):c%3===1?word[0]==="A":word==="ABC";
  const valid=abcOrders.filter(matches),word=abcOrders[relative?step:0];
  const block=relative&&c>=3&&c<6,perOrder=c===6?arrangements(n-1)/2:block?arrangements(n-2):arrangements(n)/6,relativeCount=perOrder*valid.length;
  const condition=c===6?"A before the pair":["A before B","A first among A, B, C","A before B before C"][c%3];
  const title=branches?"Two disjoint routes":slots?"Fill the places":digits?"Choose the end digits":
    distance?"Two named positions":"Order within a row";
  const caption=branches?"Options per west route · "+step:slots?"Places · "+step:digits?"Number of digits · "+step:
    distance?(c>=2?"Minimum between · ":"Exactly between · ")+step:"Test order · "+word;
  const report=branches?"West "+west+". East "+east+". Total "+(west+east)+".":slots?slotMode+". Count "+slotCount+".":
    digits?"Ends in zero "+(zero*middle)+". Other endings "+(others*middle)+". Total "+digitCount+".":
    distance?"Position pairs "+positions.length+". Orders per pair "+orders+". Total "+pairCount+".":
    word+(matches(word)?" fits.":" fails.")+" Valid orders "+valid.length+". Total "+relativeCount+".";
  const formula=branches?k+"\\times "+step+"+"+c+"\\times 2="+(west+east):
    slots?(c===1?n+"^{"+r+"}":r>n?"0":c===2?"\\binom{"+n+"}{"+r+"}":"{}^{"+n+"}P_{"+r+"}")+"="+slotCount:
    digits?"("+zero+"+"+others+")\\times "+middle+"="+digitCount:
    distance?positions.length+"\\times "+orders+"\\times "+(n-2)+"!="+pairCount:
    valid.length+"\\times "+(c===6?"\\frac{"+(n-1)+"!}{2}":block?(n-2)+"!":"\\frac{"+n+"!}{3!}")+"="+relativeCount;
  const hint=branches?"Each route ends in a choice of options. Multiply along one branch. Add the totals because a ticket uses exactly one route.":
    slots?c===1?"Every place can take any of the original items.":r>n?"There are too few distinct items to fill all places without repeats.":
      c===2?"Every group of r distinct items has r factorial possible orders. Divide out those orders.":"Each choice removes one item. The empty arrangement counts once.":
    digits?"Each dot fixes the first and last digits. Exclude zero at the start and equal end digits. Fill the middle in order from the remaining digits.":
    distance?"Each dot marks an earlier and a later place. A gap of g people needs a position difference of g + 1. Count the permitted orders and fill the other places.":
    c===6?"Join B and C. For each order inside the pair, half of the arrangements of the units put A earlier.":
    block?"Treat the named trio as a single unit, then restore just the allowed internal orders.":
    "Each of the six orders of A, B and C occurs equally often. The other people can sit anywhere, even between the named three.";
  return {branches,slots,digits,distance,relative,step,k,c,view,n,items,r,west,east,factors,ordered,slotCount,slotMode,
    allowEnd,allowed,middle,zero,others,digitCount,gap,starts,positions,orders,fill,pairCount,matches,valid,word,block,perOrder,relativeCount,condition,title,caption,report,formula,hint};
}
function lab(title:string,model:S1DistinctArrangementsModel,inputs:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...inputs,["View",0,2,1]],guide,result:v=>distinctArrangementsTrial(model,v).report};
}
export const s1DistinctArrangementsLabs:Record<S1DistinctArrangementsModel,Activity>={
  s1TwoBranches:lab("Build a ticket","s1TwoBranches",[["West options",1,8,1],["West routes",1,4,1],["East routes",1,5,1]],[
    "Follow one west route to its possible endings.","Add the ways to travel east.","Change just one branch and predict the change in the overall count."
  ]),
  s1OrderedPlaces:lab("Compare ordered and unordered choices","s1OrderedPlaces",[["Places",0,7,1],["Items",5,7,1],["Rule",0,2,1]],[
    "Compare two places with three.","Allow repeats, then ignore order without repeats.","Test an empty row and a row with more places than objects."
  ]),
  s1OuterDigits:lab("Build a number from its ends","s1OuterDigits",[["Length",2,5,1],["Digits available",5,7,1],["End rule",0,3,1]],[
    "Read the possible final digits.","Compare the zero column with a non-zero column.","Change the length while holding the end rule fixed."
  ]),
  s1NamedDistance:lab("Set the distance in a line","s1NamedDistance",[["People between",0,6,1],["People",5,7,1],["Order rule",0,3,1]],[
    "Start with neighbours.","Increase the number of people between them.","Fix the order or count all pairs at least this far apart."
  ]),
  s1RelativeOrder:lab("Test the six orders","s1RelativeOrder",[["Order index",0,5,1],["People",4,8,1],["Restriction",0,6,1]],[
    "Try all orders under the same rule.","Require A to come before both others.","Compare a free row with a consecutive block."
  ])
};
export const isS1DistinctArrangementsModel=(key:string):key is S1DistinctArrangementsModel=>Object.hasOwn(s1DistinctArrangementsLabs,key);
