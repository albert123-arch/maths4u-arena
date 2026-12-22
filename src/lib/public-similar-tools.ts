import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";

export type SimilarModel="simMatch"|"simRatio"|"simNest"|"simCross"|"simShadow"|"simMirror";
const side=(name:string):Limit=>[name,1,40,1];
const count=(name:string):Limit=>[name,2,10,1];
const pair=(a:number,b:number)=>" × "+value(a,b);
export const similarLabs:Record<SimilarModel,Activity>={
  simMatch:{
    title:"Follow the angles",fields:[["Turn",0,359,1],["Reflect",0,1,1],["Size (%)",60,135,1],["Change shape",0,1,1]],
    guide:["Follow A, B and C by their angle marks.","Reflect and turn the second triangle, then alter just its height.","Why is a matching pair of angles more reliable than a matching position?"],
    result:([,,k,changed])=>changed?"Different shapes · the angle at Q changed":"A ↔ P, B ↔ Q, C ↔ R · scale factor "+value(k,100)
  },
  simRatio:{
    title:"Scale both legs",fields:[side("First base"),side("New base"),side("First height")],
    guide:["Compare new base to first base.","Double the new base when possible. Look for the change in the height.","What do you divide by to recover a length from the original triangle?"],
    result:([a,b,h])=>"Factor "+value(b,a)+" · new height "+value(h*b,a)
  },
  simNest:{
    title:"Parallel cut",fields:[count("AD"),count("DB"),["BC",1,40,.5]],
    guide:["D lies on AB. The cut DE stays parallel to BC.","Compare AD to the whole AB. Track the fraction of BC taken by DE.","Where should D be placed to make DE half as long as BC?"],
    result:([a,b,c])=>"AB = "+(a+b)+" · DE = "+c+pair(a,a+b)+" = "+value(c*a,a+b)
  },
  simCross:{
    title:"Across the intersection",fields:[count("AO"),count("OC"),side("AB")],
    guide:["Trace A through O to C and B through O to D.","Compare the vertical angles at O and the alternate angles at A and C.","Which way does the scale factor act when OC is the shorter length?"],
    result:([a,b,c])=>"AO to OC"+pair(b,a)+" · CD = "+value(c*b,a)
  },
  simShadow:{
    title:"Measure from shadows",fields:[side("Pole height"),side("Pole shadow"),side("Tree shadow")],
    guide:["Assume vertical objects, level ground and parallel sunlight.","Move the tip of the second shadow. Compare the two height-to-shadow ratios.","Why take both measurements at the same time?"],
    result:([h,s,t])=>"Height per shadow unit "+value(h,s)+" · tree height "+value(h*t,s)
  },
  simMirror:{
    title:"Mirror on level ground",fields:[["Eye height (cm)",100,200,1],["Observer distance (m)",1,10,1],["Wall distance (m)",1,30,1]],
    guide:["Measure each horizontal distance from the mirror.","Compare the two angles at the mirror and the two right angles at ground level.","What does the ratio of the distances tell you about the wall height?"],
    result:([h,s,t])=>"Wall height "+value(h*t,100*s)+" m"
  }
};
export const isSimilarModel=(m:string):m is SimilarModel=>Object.hasOwn(similarLabs,m);
