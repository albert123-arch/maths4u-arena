import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function contact(N:number,F:number,mu:number,H:number,Y:number,wall:number,control:string,guide:string,tip:string,formula:string){
  const cap=mu*N,upper=wall*H;
  const reserve=Math.min(cap-Math.abs(F),wall?upper-Math.abs(Y):Infinity);
  const status=N<0||H<0?"Contact lost":reserve< -1e-8?"Cannot balance":reserve<1e-8?"Limiting":"Within limits";
  const report="Normal = "+f(N)+" N. Required friction = "+f(F)+" N. "+
    (H?"Wall normal = "+f(H)+" N. ":"")+status+".";
  const rows=[["Base",f(N),f(F),N>=0?f(cap):"None"]];
  if(H)rows.push(["Wall",f(H),f(Y),f(upper)]);
  return {N,F,mu,H,Y,wall,cap,upper,status,control,guide,tip,formula,report,rows,
    columns:["Site","Normal","Signed F","Limit"],caption:"Forces needed for rest (N)"};
}

function level(P:number,B:number,mu:number){
  return contact(60,B-P,mu,0,0,0,"Right force = "+P+" N",
    "A 60 N slider has a "+B+" N pull left. Right is positive. Change the opposing pull and watch the signed friction needed at the base. The coefficient is "+mu+".",
    "The band shows allowed friction. Find the setting where the two applied forces balance without friction.",
    "F="+B+"-P,\\quad \\lvert F\\rvert\\le "+mu+"(60)");
}

function rope(T:number,sign:number,mu:number){
  return contact(60-sign*4*T/5,-3*T/5,mu,0,0,0,"Applied force = "+T+" N",
    "A force on a 60 N slider points right and "+(sign>0?"up":"down")+". Horizontal and vertical components have magnitudes in the ratio 3 to 4. Right is positive. The coefficient is "+f(mu)+ (mu===.5?".":" (one third)."),
    "Resolve vertically first. A negative normal means the floor would have to pull on the slider.",
    "N=60"+(sign>0?"-":"+")+"\\tfrac45 T,\\quad F=-\\tfrac35 T");
}

function slope(P:number,W:number,mu:number){
  return contact(4*W/5,3*W/5-P,mu,0,0,0,"Uphill pull = "+P+" N",
    "A "+W+" N slider rests on a slope rising 3 in a horizontal run of 4. Uphill is positive. The coefficient is "+mu+". Try to find both limiting pulls.",
    "Sliding down is threatened at the smaller pull. The required friction then points uphill.",
    "F=\\tfrac35("+W+")-P,\\quad N=\\tfrac45("+W+")");
}

function ladder(k:number,W:number,mu:number){
  const H=(1.5*W+120*k)/4;
  return contact(W+40,H,mu,H,0,0,"Load at "+f(100*k)+"% of length",
    "A uniform "+W+" N ladder spans 3 m across and 4 m up to a smooth wall. Move a 40 N load from foot to top. Floor friction is positive towards the wall. The floor coefficient is "+mu+".",
    "Take moments about the foot. If the load is fraction k of the way up, its horizontal arm is 3k metres.",
    "4H=1.5("+W+")+120k,\\quad F=H");
}

function rough(Y:number,mu:number,wall:number){
  const H=(150-3*Y)/4;
  return contact(100-Y,H,mu,H,Y,wall,"Wall friction = "+Y+" N",
    "A uniform 100 N ladder reaches 4 m up a wall from a foot 3 m away. Try upward friction at the wall. Positive friction at the foot is towards the wall. Coefficients are "+mu+" at the floor and "+wall+" at the wall.",
    "The wall friction changes both normals. Each dot must be inside its own band. The rail samples possible values. Use inequalities for the full interval.",
    "4H+3Y=150,\\quad N=100-Y");
}

export type FMContactsModel="fmContactsLevel"|"fmContactsTilt"|"fmContactsSlope"|"fmContactsLadder"|"fmContactsWall";
export function frictionTrial(model:FMContactsModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmContactsLevel")return level(3*values[0],i?30:20,j?.5:.25);
  if(model==="fmContactsTilt")return rope(5*values[0],i?-1:1,j?.5:1/3);
  if(model==="fmContactsSlope")return slope(5*values[0],i?75:50,j?.5:.25);
  if(model==="fmContactsLadder")return ladder(values[0]/16,i?80:40,j?.5:.4);
  return rough(2*values[0],i?.45:.35,j?.5:.25);
}

const lab=storyLabs(frictionTrial,"Load step");
export const fmContactsLabs={
  fmContactsLevel:lab("fmContactsLevel","Reverse the required friction","Pull left with 30 N","Raise floor coefficient to 0.5"),
  fmContactsTilt:lab("fmContactsTilt","Change the normal load","Push downwards","Raise coefficient to 0.5"),
  fmContactsSlope:lab("fmContactsSlope","Find both slip limits","Increase weight to 75 N","Set coefficient to 0.5"),
  fmContactsLadder:lab("fmContactsLadder","Move a load along a ladder","Use an 80 N ladder","Raise floor coefficient to 0.5"),
  fmContactsWall:lab("fmContactsWall","Share the support","Set floor coefficient to 0.45","Set wall coefficient to 0.5")
};
export const isFMContactsModel=(key:string):key is FMContactsModel=>Object.hasOwn(fmContactsLabs,key);
