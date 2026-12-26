import type {Activity} from "./public-activities";
import {highestFactor} from "./public-equivalent-tools";
import {frac} from "./public-lines-tools";
import {polyText} from "./public-am-polynomial-roots-tools";
import type {Limit} from "./public-number-tools";

export type AmLineSystemsModel="amPairCircle"|"amPairParabola"|"amPairSideways"|"amPairChord"|"amPairMixed";
const field=(label:string,n:number):Limit=>[label,-n,n,1];
const line=[field("Multiplier m",4),field("Constant k",12)];
const parabola:Limit[]=[["Leading coefficient",1,3,1],field("Linear coefficient",6),field("Curve constant",12),...line,["Swap partners",0,1,1]];
const view:Limit=["View",0,2,1],size:Limit=["Radius squared",1,50,1];

// Keep both coordinates on the same branch of the radical.
export function signedSurd(p:number,q:number,D:number,den:number){
  const rt=Math.sqrt(D);
  if(!q||Number.isInteger(rt))return frac(p+q*rt,den);
  let d=D,t=q;
  for(let k=2;k*k<=d;k++)while(d%(k*k)===0){d/=k*k;t*=k;}
  const g=highestFactor(highestFactor(Math.abs(p),Math.abs(t)),den);
  const a=p/g,b=t/g,c=den/g;
  const numerator=(a?String(a):"")+(b<0?"-":a?"+":"")+(Math.abs(b)===1?"":Math.abs(b))+"\\sqrt{"+d+"}";
  return c===1?numerator:"\\frac{"+numerator+"}{"+c+"}";
}

function square(letter:string,h:number){
  return h?"("+letter+(h<0?"+":"-")+Math.abs(h)+")^2":letter+"^2";
}

export function lineSystem(model:AmLineSystemsModel,values:number[]){
  const chord=model==="amPairChord",mixed=model==="amPairMixed";
  const side=model==="amPairSideways"||chord&&!!values[5];
  const par=model==="amPairParabola"||model==="amPairSideways";
  const [a,b,c]=par?values:[1,0,0],h=chord?values[0]:0,j=chord?values[1]:0,t=mixed?values[0]:0;
  const offset=par||chord?3:mixed?2:1;
  const N=par?0:values[offset-1],m=values[offset],k=values[offset+1],view=values.at(-1)!;
  const independent=side?"y":"x",dependent=side?"x":"y";
  const curve=(z:number)=>(a*z+b)*z+c,line=(z:number)=>m*z+k;
  const [u,v]=side?[j,h]:[h,j];
  // z is the variable left after substitution. For the ellipse, h = j = 0.
  const A=par?a:1+m*m+t*m;
  const B=par?b-m:2*m*(k-v)-2*u+t*k;
  const C=par?c-k:u*u+(k-v)**2-N;
  const D=B*B-4*A*C;
  const signs=D<0?[]:D===0?[0]:[-1,1];
  const points=signs.map(sign=>{
    const z=(-B+sign*Math.sqrt(D))/(2*A),w=line(z);
    const first=signedSurd(-B,sign,D,2*A),second=signedSurd(2*A*k-m*B,m*sign,D,2*A);
    const [x,y,X,Y]=side?[w,z,second,first] as const:[z,w,first,second] as const;
    return {x,y,X,Y,z,w,tex:"("+X+",\\ "+Y+")"};
  });
  const swapped=par&&!!values[5]&&points.length===2;
  const trial=points.map(({z,w},i)=>{
    const partner=swapped?points[1-i].w:w;
    return {x:side?partner:z,y:side?z:partner,valid:!swapped||m===0};
  });
  const lineText=dependent+"="+polyText([m,k]).replaceAll("x",independent);
  const curveText=par?dependent+"="+polyText([a,b,c]).replaceAll("x",independent):
    square("x",h)+(t===1?"+xy":t===-1?"-xy":"")+"+"+square("y",j)+"="+N;
  const equation=polyText([A,B,C]).replaceAll("x",independent)+"=0";
  const length=chord&&D>0?signedSurd(0,1,A*D,A):null;
  const report="D = "+D+". "+(D<0?"No real pairs.":D===0?"One pair. Tangent.":"Two distinct pairs.")+
    (swapped?(m?" Swapped pairs fail.":" Equal partners stay valid."):"");
  return {chord,mixed,side,par,a,b,c,h,j,t,N,m,k,view,independent,dependent,curve,line,A,B,C,D,points,swapped,trial,lineText,curveText,equation,length,report};
}

export const amLineSystemsLabs:Record<AmLineSystemsModel,Activity>={
  amPairCircle:{
    title:"Read a line and a circle together",fields:[size,...line,view],
    guide:["Estimate both coordinates of each meeting point. Check that your estimates lie on the line.",
      "Substitute the line into the circle, then display the exact pairs. Change the sign of the gradient.",
      "Why do opposite signs need to stay paired when the line passes through the origin?"],
    result:v=>lineSystem("amPairCircle",v).report
  },
  amPairParabola:{
    title:"Match each x to its own y",fields:[...parabola,view],
    guide:["Find the quadratic in x and predict the two heights using the line.",
      "Reveal the points, then exchange their heights. Compare the new positions with both curves.",
      "When can exchanging heights leave both points unchanged?"],
    result:v=>lineSystem("amPairParabola",v).report
  },
  amPairSideways:{
    title:"Substitute for x first",fields:[...parabola,view],
    guide:["The equations give x in terms of y. Predict which variable the quadratic will contain.",
      "Find the y-values and use the line to reconstruct each x. Exchange the x-values to check your pairing.",
      "Why do we still write x first in each answer even when we find y first?"],
    result:v=>lineSystem("amPairSideways",v).report
  },
  amPairChord:{
    title:"Slide a line across a circle",fields:[field("Centre x",4),field("Centre y",4),size,...line,["Use x = my + k",0,1,1],view],
    guide:["Predict the number of pairs. Look for a chord, one point of contact or a gap.",
      "Change k by one unit at a time. At two intersections compare the chord length with the diameter.",
      "Which discriminant corresponds to contact? Set m to zero and switch variables to test a vertical line."],
    result:v=>lineSystem("amPairChord",v).report
  },
  amPairMixed:{
    title:"Follow the mixed term through substitution",fields:[field("Coefficient of xy",1),["Right side",1,50,1],...line,view],
    guide:["Substitute for y in both xy and y². Predict the coefficient of x².",
      "Switch the sign of the mixed term and compare the new quadratic and intersection points.",
      "What shape appears when the coefficient of xy is zero? How can substitution verify each point?"],
    result:v=>lineSystem("amPairMixed",v).report
  }
};
export const isAmLineSystemsModel=(key:string):key is AmLineSystemsModel=>Object.hasOwn(amLineSystemsLabs,key);
