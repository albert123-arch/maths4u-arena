import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type AmLinearisingModel="amPowerAxes"|"amExponentialAxes"|"amReciprocalAxes"|"amSquareAxes";
export type PlotRow={x:number;y:number|null;X:number;Y:number|null};
const row:Limit=["Selected row",1,4,1],factor:Limit=["Factor A",1,25,1];
const inverseA:Limit=["Use 1/A",0,1,1];
const outer:Limit=["Outer operation",0,2,1],view:Limit=["Axis view",0,2,1];
const constant:Limit=["Constant",-10,10,1];
const signed=(v:number)=>v===0?"":v>0?"+"+v:String(v);
const coeff=(v:number)=>v===1?"":v===-1?"-":String(v);
const fraction=(v:number,invert:number)=>invert&&v!==1?"\\frac{1}{"+v+"}":String(v);
const clean=(v:number)=>Math.abs(v)<1e-12?0:v;
export const displayAxis=(v:number)=>String(Number(clean(v).toPrecision(5)));
const samples=(a:number,b:number)=>Array.from({length:121},(_,i)=>a+(b-a)*i/120);

function logAxes(power:boolean,[a,n,mode,selected,flip,last]:number[]){
  const inv=power?flip:last;
  const A=inv?1/a:a,b=!power&&flip?1/n:n;
  const raw=mode===0,single=mode===4;
  const base=mode===2?Math.E:mode===3?2:10,log=(v:number)=>Math.log(v)/Math.log(base);
  const symbol=mode===2?"\\ln":mode===3?"\\log_2":"\\lg";
  const m=power?n:log(b),c=log(A);
  const formula="y="+(a===1?"":fraction(a,inv)+(power?"":"\\cdot "))+(power?"x^{"+n+"}":(!flip||n===1?String(n):"\\left("+fraction(n,flip)+"\\right)")+"^{x}");
  const variables=raw?"X=x,\\quad Y=y":"X="+(power&&!single?symbol+" x":"x")+",\\quad Y="+symbol+" y";
  const slope=coeff(n);
  const intercept=a===1?"":(inv?"-":"+")+symbol+" "+a;
  const term=(power?n===0:n===1)?"":power?slope+"X":(flip?"-":"")+"X\\,"+symbol+" "+n;
  const line="Y="+((term+intercept).replace(/^\+/,"")||"0");
  const at=(t:number):PlotRow=>{
    const x=power?2**t:t,y=power?A*x**n:A*b**x;
    return {x,y,X:raw||single||!power?x:log(x),Y:raw?y:log(y)};
  };
  const rows=[-1,0,1,2].map(at);
  const choices=["Original","lg","ln","Base 2"];
  if(power)choices.push("lg y only");
  return {formula,variables,rows,curves:[samples(-1,2).map(at)],mode,selected,m,c,line,choices,
    straight:!raw&&!single,guide:null,domain:power?"x > 0, y > 0":"All real x, y > 0",
    message:raw?"Select a log view and follow the highlighted point.":single?
      (n?"A logarithm of x is still needed.":"The constant function is already horizontal."):""};
}

function algebraicAxes(square:boolean,[m,c,p,mode,selected]:number[]){
  const term=square?coeff(m)+"x^2":"\\frac{"+m+"}{x}";
  const inside=m?term+signed(c):String(c);
  const formula="y="+(p===2?"\\sqrt{"+inside+"}":p===1?"("+inside+")^3":inside);
  const raw=mode===0,undo=mode===2;
  const variables="X="+(raw?"x":square?"x^2":"1/x")+",\\quad Y="+(!undo||!p?"y":p===1?"\\sqrt[3]{y}":"y^2");
  const line="Y="+(m?coeff(m)+"X"+signed(c):String(c));
  const at=(x:number):PlotRow=>{
    const z=square?x*x:1/x,r=clean(m*z+c);
    const y=p===2?(r<0?null:Math.sqrt(r)):p===1?r**3:r;
    return {x,y,X:raw?x:z,Y:undo&&y!==null?r:y};
  };
  const rows=(square?[-3,-2,-1,0,1,2,3]:[0.5,1,2,4]).map(at);
  // Restrict the input before sampling. A forbidden gap must never be joined across.
  let lo=square?0:0.25,hi=square?9:2;
  if(p===2){
    if(m>0)lo=Math.max(lo,-c/m);
    else if(m<0)hi=Math.min(hi,-c/m);
    else if(c<0)hi=-1;
  }
  const curves:PlotRow[][]=[];
  if(lo<=hi){
    const xs=square?samples(Math.sqrt(lo),Math.sqrt(hi)):samples(1/hi,1/lo);
    curves.push(xs.map(at));
    if(square&&raw)curves.push(xs.map(x=>at(-x)));
  }
  const straight=!raw&&(undo||!p);
  const guide=straight&&lo<=hi&&lo>0?{X:lo,Y:clean(m*lo+c)}:null;
  const domain=(square?"All real x":"Lab uses x > 0")+(p===2?" with non-negative radicand":"");
  const message=raw?"Change the horizontal variable.":!straight?"Undo the outer operation on y.":"";
  return {formula,variables,rows,curves,mode,selected,m,c,line,straight,guide,domain,message,
    choices:["Original",square?"Use x²":"Use 1/x","Both axes"]};
}

export function axisData(model:AmLinearisingModel,values:number[]){
  const data=model==="amPowerAxes"||model==="amExponentialAxes"?
    logAxes(model==="amPowerAxes",values):algebraicAxes(model==="amSquareAxes",values);
  const {rows,selected,m,c,straight,curves}=data;
  const point=rows[selected-1];
  const intro=!curves.length?"No real points in this window. ":straight?
    "Gradient "+displayAxis(m)+". Line intercept "+displayAxis(c)+". ":data.message+" ";
  const report=intro+(point.Y===null?"Selected x has no real y.":
    "Plotted point ("+displayAxis(point.X)+", "+displayAxis(point.Y)+").");
  return {...data,point,report};
}

export const amLinearisingLabs:Record<AmLinearisingModel,Activity>={
  amPowerAxes:{
    title:"Two log axes for a power law",
    fields:[factor,["Power n",-3,3,0.5],["Axis view",0,4,1],row,inverseA],
    guide:["Choose a row and follow its dot. What happens to the horizontal spacing when x doubles each time?",
      "Compare the original plot, lg y only and the two-log views. Change n and then replace A by its reciprocal.",
      "Why does taking both logs in the same base preserve the gradient when you switch bases? Find the point with X = 0."],
    result:v=>axisData("amPowerAxes",v).report
  },
  amExponentialAxes:{
    title:"Keep x and take a logarithm of y",
    fields:[factor,["Growth base b",1,10,1],["Axis view",0,3,1],row,["Use 1/b",0,1,1],inverseA],
    guide:["A unit increase in x multiplies y by a constant. What should it do to the logarithm of y?",
      "Choose a log view. Read the gradient, switch log bases, then replace the growth base by its reciprocal. Try b = 1.",
      "Why does the gradient change with the log base? What does the point at x = 0 tell you about A?"],
    result:v=>axisData("amExponentialAxes",v).report
  },
  amReciprocalAxes:{
    title:"Unwrap a reciprocal relation",
    fields:[["Reciprocal coefficient",-9,9,1],constant,outer,view,row],
    guide:["Choose a positive x. When x doubles, what happens to its reciprocal?",
      "Change the horizontal coordinate first. Add a cube or square root to the model and choose Both axes. Check the row you selected.",
      "Why must the outer operation also be undone? Can X = 0 represent an original input?"],
    result:v=>axisData("amReciprocalAxes",v).report
  },
  amSquareAxes:{
    title:"Merge two inputs on one line",
    fields:[["Square coefficient",-5,5,1],constant,outer,view,["Selected row",1,7,1]],
    guide:["Select a non-zero x and its negative. Predict which coordinates will match after squaring x.",
      "Compare the original graph with the changed axes. Add a square root, then move the constant until some rows have no real y.",
      "Which X values are possible? What extra restriction does a square root impose on the line?"],
    result:v=>axisData("amSquareAxes",v).report
  }
};
export const isAmLinearisingModel=(key:string):key is AmLinearisingModel=>Object.hasOwn(amLinearisingLabs,key);
