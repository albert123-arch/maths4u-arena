import type {Activity} from "./public-activities";
export type P2TrigonometricIntegralsModel="p2BalanceSquares"|"p2TanSquare"|"p2ProductArea";
const read=(v:number)=>Number(v.toFixed(4));

export function trigAreaTrial(model:P2TrigonometricIntegralsModel,values:number[]){
  const [probe,i,j,view]=values,x=probe/8,pi=Math.PI;
  const balance=model==="p2BalanceSquares",square=model==="p2TanSquare";
  const k=i+1,a=i?0.5:1,absolute=!balance&&!square&&j===1,primitive=!absolute&&(balance||square)&&j===1;
  const product=(z:number)=>Math.sin(k*pi*z)*Math.cos(k*pi*z);
  const f=(z:number)=>balance?1+k*Math.sin(pi*z/2)**2:square?Math.tan(a*z)**2:
    absolute?Math.abs(product(z)):product(z);
  function F(z:number){
    if(balance)return (1+k/2)*z-k*Math.sin(pi*z)/(2*pi);
    if(square)return Math.tan(a*z)/a-z;
    const net=Math.sin(k*pi*z)**2/(2*k*pi);
    if(!absolute)return net;
    // A complete lobe contributes 1/(2kπ). A falling half-wave reverses the residual.
    const lobes=Math.floor(2*k*Math.abs(z)),unit=1/(2*k*pi);
    return Math.sign(z)*(lobes*unit+(lobes%2?unit-net:net));
  }
  const angle=(k===1?"":"2")+"\\pi x",wave="\\sin("+angle+")\\cos("+angle+")";
  const expression=balance?(k+1)+"\\sin^2(\\pi x/2)+\\cos^2(\\pi x/2)":
    square?i?"\\tan^2(x/2)":"\\tan^2 x":absolute?"|"+wave+"|":wave;
  const rewrite=balance?"1+"+(k===1?"":"2")+"\\sin^2(\\pi x/2)":square?i?"\\sec^2(x/2)-1":"\\sec^2 x-1":
    absolute?"\\tfrac12 |\\sin("+2*k+"\\pi x)|":"\\tfrac12\\sin("+2*k+"\\pi x)";
  const title=balance?"Collect the equal parts":square?"Subtract the constant term":"Compare areas across zeros";
  const hint=balance?"Both squares contain a constant half. Their cosine terms have opposite signs.":
    square?"The argument stays between −1 and 1 radians. Outside this window, check for poles before using a primitive.":
    "Find every zero inside the interval. For geometric area, reflect the negative lobes before adding.";
  const label=(absolute?"Area":balance||square?"Integral":"Signed change")+" = "+read(F(x));
  const caption="x = "+x+" · f(x) = "+read(f(x));
  const report=caption+". "+label+".";
  return {probe,i,j,view,x,f,F,primitive,absolute,extent:balance||square?3:1,expression,rewrite,title,hint,label,caption,report};
}

function lab(model:P2TrigonometricIntegralsModel,title:string,option:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Eighth steps",0,8,1],[option,0,1,1],
    [model==="p2ProductArea"?"Reflect negative parts":"Show primitive",0,1,1],["View",0,2,1]],
    guide,result:v=>trigAreaTrial(model,v).report};
}
export const p2TrigonometricIntegralsLabs:Record<P2TrigonometricIntegralsModel,Activity>={
  p2BalanceSquares:lab("p2BalanceSquares","Separate constant and oscillating parts","Extra sine square",[
    "Compare the two heights at zero.","Change the coefficient and trace the curve to 1.","Read the integral at 1. How much does it increase?"
  ]),
  p2TanSquare:lab("p2TanSquare","Integrate a squared tangent","Half angle",[
    "Locate the zero of the square.","Show the primitive and compare its tangent slope at zero.","Halve the inner angle. Which part of the primitive keeps its coefficient?"
  ]),
  p2ProductArea:lab("p2ProductArea","Compare signed change and total area","Double frequency",[
    "Move the boundary from zero to one half.","At 1, reflect the negative parts and compare the totals.","Double the frequency. Count the lobes before predicting the area."
  ])
};
export const isP2TrigonometricIntegralsModel=(key:string):key is P2TrigonometricIntegralsModel=>Object.hasOwn(p2TrigonometricIntegralsLabs,key);
