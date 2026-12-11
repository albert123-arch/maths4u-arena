import { commonDivisor } from "./igcse-answer-format";
import type { IndicesIIControl } from "./igcse-indices-ii-model";

export type AlgebraProportionLab = "prop-direct" | "prop-inverse" | "prop-power" | "prop-invpower" | "prop-sqrt" | "prop-cbrt";
type Power = { power:number; root:number; inverse:boolean };
type Model = {
  exponent:number; k:number; scale:number; rule:string; invariant:string; scaleRule:string;
  samples:{ x:number; y:number; exact:string }[]; maxX:number; maxY:number;
};

const slider=(key:string,label:string,min:number,max:number,value:number)=>({key,label,min,max,step:1,value});
const select=(key:string,label:string,values:string[])=>({key,label,values,value:values[0]});
const base=[slider("k","Constant k",1,12,4),slider("x","Input x",1,10,3),slider("s","Input scale factor",2,4,2)];
const powers=select("p","Power",["2","3"]);
const directions=select("direction","Direction",["Direct","Inverse"]);
export const algebraProportionControls:Record<AlgebraProportionLab,IndicesIIControl[]> = {
  "prop-direct":base,
  "prop-inverse":base,
  "prop-power":[...base,powers],
  "prop-invpower":[...base,powers],
  "prop-sqrt":[...base,directions],
  "prop-cbrt":[...base,directions],
};

function fraction(a:number,b:number) {
  const divisor=Number(commonDivisor(BigInt(a),BigInt(b)));
  const numerator=a/divisor, denominator=b/divisor;
  return denominator===1?String(numerator):`\\frac{${numerator}}{${denominator}}`;
}

function positivePower(value:string,model:Power) {
  if(model.root===2)return `\\sqrt{${value}}`;
  if(model.root===3)return `\\sqrt[3]{${value}}`;
  return model.power===1?value:`${value}^{${model.power}}`;
}

function scaledValue(k:number,x:number,model:Power) {
  const root=Math.round(x**(1/model.root));
  if(root**model.root!==x){
    const radical=positivePower(String(x),model);
    return model.inverse?`\\frac{${k}}{${radical}}`:`${k===1?"":k}${radical}`;
  }
  const value=root**model.power;
  return model.inverse?fraction(k,value):String(k*value);
}

export function compareProportionRows(x: number) {
  const rate = 3, product = 24;
  return {
    direct: { y: scaledValue(rate, x, { power: 1, root: 1, inverse: false }), quotient: String(rate), product: String(rate * x * x) },
    inverse: { y: scaledValue(product, x, { power: 1, root: 1, inverse: true }), quotient: fraction(product, x * x), product: String(product) },
  };
}

export function algebraProportionModel(lab:AlgebraProportionLab,state:Record<string,string|number>):Model {
  const k=Number(state.k), x=Number(state.x), scale=Number(state.s);
  const model={
    power:lab==="prop-power" || lab==="prop-invpower"?Number(state.p):1,
    root:lab==="prop-sqrt"?2:lab==="prop-cbrt"?3:1,
    inverse:lab==="prop-inverse" || lab==="prop-invpower" || state.direction==="Inverse",
  };
  const exponent=(model.inverse?-1:1)*model.power/model.root;
  const baseTerm=positivePower("x",model);
  const rule=model.inverse?`y=\\frac{${k}}{${baseTerm}}`:`y=${k===1?"":k}${baseTerm}`;
  const invariant=model.inverse?`y${baseTerm}=${k}`:`\\frac{y}{${baseTerm}}=${k}`;
  const samples=[x,x*scale].map(input=>({x:input,y:k*input**exponent,exact:scaledValue(k,input,model)}));
  const maxX=Math.max(12,x*scale+1);
  const maxY=Math.ceil((model.inverse?Math.max(k,...samples.map(sample=>sample.y)):k*maxX**exponent)*1.1);
  return {exponent,k,scale,rule,invariant,samples,maxX,maxY,
    scaleRule:`\\frac{y(${scale}x)}{y(x)}=${scaledValue(1,scale,model)}`};
}

export function proportionCurve(model:Model) {
  const start=model.exponent>0?0:(model.maxY/model.k)**(1/model.exponent);
  return Array.from({length:121},(_,i)=>{
    const x=start+(model.maxX-start)*i/120;
    return [x,model.k*x**model.exponent] as const;
  });
}
