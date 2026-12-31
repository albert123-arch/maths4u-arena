import {storyLabs} from "./public-fm-story";
import {centre,type Part,type Point} from "./public-fm-centre";
import {motionValue as f} from "./public-m1-motion";

function rod(name:string,a:Point,b:Point,density=1):Part{
  return {name,x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,path:[a,b],
    mass:density*Math.hypot(b[0]-a[0],b[1]-a[1])};
}
const bead=(name:string,x:number,mass:number):Part=>({name,x,y:0,mass,path:[[x,0]]});
const O:Point=[0,0];
function line(L:number,p:number,q:number){
  return centre([rod("Left",[-L,0],O,p),rod("Right",O,[4,0],q)],"Left length = "+f(L)+" m",
    "Two rods meet at the origin. The left rod extends to x = −"+f(L)+" m at "+p+" kg/m. The right extends to x = 4 m at "+q+" kg/m. Move the left endpoint to balance about the joint.",
    "The midpoints have opposite signs. A rod of length L contributes a first moment of magnitude equal to its density times half the square of L.");
}
function elbow(h:number,density:number){
  return centre([rod("Base",O,[4,0]),rod("Leg",O,[0,h],density)],"Leg endpoint y = "+f(h)+" m",
    "One arm extends 4 m right from the origin at 1 kg/m. A vertical arm ends at y = "+f(h)+" m and has density "+density+" kg/m. Where can the centre lie if there is no wire between the arms?",
    "Each arm acts as a particle at its midpoint. G lies on the segment between the midpoints. Reversing the vertical arm changes only the sign of the y coordinate.");
}
function triangle(b:number,h:number,density:number){
  const A:Point=[b,0],B:Point=[0,h];
  return centre([rod("Base",O,A),rod("Side",O,B),rod("Slope",A,B,density)],"Vertical side = "+f(h)+" m",
    "The legs from the origin are "+b+" m right and "+f(h)+" m up. Each leg has density 1 kg/m. The sloping wire has density "+density+" kg/m. Compare G with the mean of the three vertices.",
    "Weight the side midpoints by their masses. The sloping length is the hypotenuse. Increasing its density brings G closer to its midpoint.");
}
function curve(angle:number,r:number,closed:boolean){
  const a=angle*Math.PI/360;
  const path:Point[]=Array.from({length:65},(_,i)=>{
    const t=a*(i/32-1);
    return [r*Math.sin(t),r*Math.cos(t)];
  });
  const parts:Part[]=[{name:"Arc",mass:2*a*r,x:0,y:r*Math.sin(a)/a,path}];
  if(closed)parts.push(rod("Chord",path[0],path[64]));
  return centre(parts,"Arc angle = "+f(angle)+"°",
    "An arc of radius "+r+" m is centred at the origin and symmetric about the y axis. All wire has density 1 kg/m. Predict the movement of G as the angle opens or a chord is added.",
    "Use half the angle in radians for the arc centre. The chord is a straight wire with a different length and a lower midpoint. At 180° it is a diameter.");
}
function slider(x:number,m:number,right:number){
  return centre([rod("Rod",[-4,0],[4,0]),bead("Clip",x,m),bead("End",4,right)],"Clip position = "+f(x)+" m",
    "The rod from −4 to 4 m has density 1 kg/m. Its right end carries "+right+" kg. Slide a "+m+" kg clip to place G at the origin. Can every pair of masses balance?",
    "A balance needs opposite first moments. The rod itself contributes zero about the origin. Check that the required clip position is within the rod.");
}

export type FMWireCentresModel="fmWireCentresLine"|"fmWireCentresElbow"|"fmWireCentresFrame"|"fmWireCentresArc"|"fmWireCentresClip";
export function wireTrial(model:FMWireCentresModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmWireCentresLine")return line(2+values[0]/4,1+i,1+j);
  if(model==="fmWireCentresElbow")return elbow((i?-1:1)*(1+values[0]/4),1+j);
  if(model==="fmWireCentresFrame")return triangle(i?3:4,1+values[0]/4,1+j);
  if(model==="fmWireCentresArc")return curve(60+7.5*values[0],i?2:3,!!j);
  return slider(values[0]/2-4,i?2:4,j?4:2);
}

const lab=storyLabs(wireTrial,"Geometry step");
export const fmWireCentresLabs={
  fmWireCentresLine:lab("fmWireCentresLine","Balance a straight join","Double left density","Double right density"),
  fmWireCentresElbow:lab("fmWireCentresElbow","Fold the wire at a corner","Reverse the leg","Double leg density"),
  fmWireCentresFrame:lab("fmWireCentresFrame","Weigh a triangular frame","Shorten the base","Double slope density"),
  fmWireCentresArc:lab("fmWireCentresArc","Change a circular arc","Reduce radius to 2 m","Add a chord"),
  fmWireCentresClip:lab("fmWireCentresClip","Place a balancing clip","Halve the clip mass","Double the end mass")
};
export const isFMWireCentresModel=(key:string):key is FMWireCentresModel=>Object.hasOwn(fmWireCentresLabs,key);
