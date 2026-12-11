export type FunctionGraphsLab = "straight-lines" | "quadratic-plots" | "reciprocal-plots" | "graphical-equations" | "cubic-plots" | "fractional-power-plots" | "exponential-plots";
export type Coordinate = readonly [number,number];
export type GraphControl = { key:string; label:string; value:number } & (
  { min:number; max:number; nonzero?:true } | { options:readonly [number,string][] }
);
type Window = readonly [number,number,number,number];
type Model = {
  rule:string; window:Window; inputs:number[]; valueAt:(x:number)=>number|null;
  straight?:true; separate?:true; comparison?:(x:number)=>number; intersections?:number[]; readout?:string;
};

const slider=(key:string,label:string,min:number,max:number,value:number,nonzero?:true):GraphControl=>({key,label,min,max,value,nonzero});
const select=(key:string,label:string,options:readonly [number,string][]):GraphControl=>({key,label,options,value:options[0][0]});
const constant=slider("c","Constant term",-5,5,0);
const signedInputs=[-3,-2,-1,0,1,2,3];

export const functionGraphsControls:Record<FunctionGraphsLab,GraphControl[]>={
  "straight-lines":[slider("a","Gradient",-4,4,2),slider("c","Intercept",-5,5,1)],
  "quadratic-plots":[select("a","Squared coefficient",[[1,"1"],[-1,"−1"]]),slider("b","Linear coefficient",-4,4,-2),slider("c","Constant term",-5,5,-3)],
  "reciprocal-plots":[slider("a","Numerator",-12,12,6,true)],
  "graphical-equations":[slider("a","Horizontal shift",-2,2,1),slider("b","Vertical shift",-4,4,-3),
    slider("m","Comparison gradient",-3,3,0),slider("level","Comparison intercept",-10,12,2)],
  "cubic-plots":[slider("a","Cubic coefficient",-2,2,1,true),slider("b","Linear coefficient",-5,5,-4),constant],
  "fractional-power-plots":[select("kind","Power rule",[[0,"Square root"],[1,"Reciprocal square root"],[2,"Inverse square"],[3,"Mixed power sum"]]),
    slider("a","Scale",1,10,4),slider("c","Constant term",-4,4,0)],
  "exponential-plots":[select("kind","Model",[[0,"Growth"],[1,"Decay"]]),slider("a","Initial coefficient",1,5,2),
    slider("c","Vertical shift",-3,5,0),slider("b","Base",2,3,2),slider("level","Threshold",-3,100,8)],
};

export const graphCoordinateText=(n:number)=>String(Number(n.toFixed(5))).replace(/^-/,'−');
const shift=(constant:number)=>constant<0?`-${-constant}`:constant>0?`+${constant}`:"";
const term=(coefficient:number,basis:string)=>coefficient===1?basis:coefficient===-1?"-"+basis:coefficient===0?"0":`${coefficient}${basis}`;
const linear=(coefficient:number,intercept:number)=>coefficient?term(coefficient,"x")+shift(intercept):String(intercept);
const polynomial=(a:number,power:number,b:number,c:number)=>term(a,`x^{${power}}`)+(b>0?`+${term(b,"x")}`:b<0?term(b,"x"):"")+shift(c);

export function functionGraphsModel(lab:FunctionGraphsLab,state:Record<string,number>):Model {
  const {a,b,c,m,level,kind}=state;
  switch(lab){
    case "straight-lines":return {rule:linear(a,c),window:[-4,4,-22,22],inputs:signedInputs,valueAt:x=>a*x+c,straight:true};
    case "quadratic-plots":return {rule:polynomial(a,2,b,c),window:[-4,4,-40,40],inputs:signedInputs,valueAt:x=>a*x*x+b*x+c};
    case "reciprocal-plots":return {rule:`\\frac{${a}}{x}`,window:[-4,4,-14,14],inputs:[-4,-2,-1,0,1,2,4],valueAt:x=>x===0?null:a/x,separate:true};
    case "graphical-equations":{
      const B=-2*a-m,C=a*a+b-level,discriminant=B*B-4*C;
      const roots=discriminant<0?[]:discriminant===0?[-B/2]:[(-B-Math.sqrt(discriminant))/2,(-B+Math.sqrt(discriminant))/2];
      return {rule:`(x${shift(-a)})^{2}${shift(b)}`,window:[-5,5,-25,55],inputs:[-4,-3,-2,-1,0,1,2,3,4],
        valueAt:x=>(x-a)**2+b,comparison:x=>m*x+level,intersections:roots.filter(x=>x>=-5&&x<=5)};
    }
    case "cubic-plots":return {rule:polynomial(a,3,b,c),window:[-3,3,-75,75],inputs:signedInputs,valueAt:x=>a*x*x*x+b*x+c};
    case "fractional-power-plots":{
      const rules=[`${a===1?"":a}\\sqrt{x}`,`\\frac{${a}}{\\sqrt{x}}`,`\\frac{${a}}{x^{2}}`,`x+\\frac{${a}}{x^{2}}`];
      const cases=[(x:number)=>x<0?null:a*Math.sqrt(x)+c,(x:number)=>x<=0?null:a/Math.sqrt(x)+c,
        (x:number)=>x===0?null:a/(x*x)+c,(x:number)=>x===0?null:x+a/(x*x)+c];
      return {rule:rules[kind]+shift(c),window:[-4,9,-10,36],inputs:[-4,-2,-1,0,1,2,4,9],
        valueAt:cases[kind],...(kind>=2&&{separate:true})};
    }
    case "exponential-plots":{
      const direction=kind===1?-1:1,valueAt=(x:number)=>a*b**(direction*x)+c;
      const limit=(level-c)/a, crossing=limit>0?direction*Math.log(limit)/Math.log(b):NaN;
      const intersections=crossing>=0&&crossing<=4?[crossing]:[];
      const alreadyReached=kind===1?valueAt(0)<=level:valueAt(0)>=level;
      const whole=alreadyReached?0:intersections.length?Math.ceil(crossing-1e-10):null;
      return {rule:`${a===1?"":a+"\\cdot "}${b}^{${kind===1?"-":""}x}${shift(c)}`,inputs:[0,1,2,3,4],valueAt,
        window:[0,4,Math.min(-4,level-1,Math.floor(valueAt(4)-1)),Math.max(8,level+2,Math.ceil(valueAt(4)*1.1),valueAt(0)+2)],
        comparison:()=>level,intersections,
        readout:`Initial value ${graphCoordinateText(valueAt(0))}.${whole!==null?` First whole period meeting the threshold: ${whole}.`:""}`};
    }
  }
}

export function functionGraphPaths(model:Model):Coordinate[][] {
  const [lo,hi,min,max]=model.window;
  if(model.straight)return [[[lo,model.valueAt(lo)!],[hi,model.valueAt(hi)!]]];
  const paths:Coordinate[][]=[];
  let points:Coordinate[]=[];
  for(let i=0;i<=520;i++){
    const x=lo+(hi-lo)*i/520,y=model.valueAt(x);
    const previous=points.at(-1);
    if(y===null||model.separate&&x>0&&previous&&previous[0]<0){
      if(points.length>1)paths.push(points);
      points=[];
    }
    if(y!==null&&Number.isFinite(y))points.push([x,y]);
  }
  if(points.length>1)paths.push(points);
  return paths.flatMap(path=>{
    const visible:Coordinate[][]=[];
    let active:Coordinate[]=[];
    for(let i=1;i<path.length;i++){
      const [x,y]=path[i-1],[nextX,nextY]=path[i],rise=nextY-y;
      const cuts=rise?[(min-y)/rise,(max-y)/rise]:y>=min&&y<=max?[0,1]:[2,2];
      const from=Math.max(0,Math.min(...cuts)), to=Math.min(1,Math.max(...cuts));
      if(from<to){
        const at=(t:number):Coordinate=>[x+(nextX-x)*t,Math.max(min,Math.min(max,y+rise*t))];
        if(!active.length)active.push(at(from));
        active.push(at(to));
      }
      if((from>=to||to<1)&&active.length){visible.push(active);active=[];}
    }
    if(active.length)visible.push(active);
    return visible;
  });
}

export function graphTicks(lower:number,upper:number):number[] {
  const target=(upper-lower)/7;
  const power=10**Math.floor(Math.log10(target));
  const step=[1,2,2.5,5,10].map(n=>n*power).find(n=>n>=target)!;
  return Array.from({length:Math.floor(upper/step)-Math.ceil(lower/step)+1},(_,i)=>(Math.ceil(lower/step)+i)*step);
}
