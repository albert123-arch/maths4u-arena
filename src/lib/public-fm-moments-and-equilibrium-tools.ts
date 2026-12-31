import {storyLabs} from "./public-fm-story";
import {balance,force} from "./public-fm-balance";
import {motionValue as f} from "./public-m1-motion";

export type FMMomentsModel="fmMomentsArm"|"fmMomentsIncline"|"fmMomentsCouple"|"fmMomentsPivot"|"fmMomentsTest";
export function momentsTrial(model:FMMomentsModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmMomentsArm")return balance([force("F",values[0]/2,i?8:-8)],j?2:4,"Force position = "+f(values[0]/2)+" m",
    "Slide F across O. Predict the sign on each side and find the setting that removes the turning effect.",
    "For a vertical force the signed moment is the horizontal offset from O times the signed vertical component. At zero offset the force still acts.");
  if(model==="fmMomentsIncline")return balance([force("F",1+3*values[0]/8,-8,i?-6:6,j)],4,"Force at x = "+f(1+3*values[0]/8)+" m",
    "The force acts at the end of a rigid bracket. Compare the perpendicular arm with the distance to the application point. Test whether the horizontal force component contributes.",
    "The dashed arm from O ends on the line of action. When the force acts above the beam the horizontal component also produces a moment.");
  if(model==="fmMomentsCouple")return balance([force("P",2,i?4:8),force("Q",3+values[0]/4,-8)],
    j?8:0,"Separation = "+f(1+values[0]/4)+" m",
    "For two opposite equal forces, change the separation and the pivot independently. Repeat after halving one force.",
    "With equal magnitudes the resultant vanishes but the pair still turns the beam. Its moment is independent of pivot. A nonzero resultant removes that invariance.");
  if(model==="fmMomentsPivot")return balance([force("A",0,6),force("W",j?3:5,-16),force("B",8,i?0:10)],values[0]/2,
    "Pivot position = "+f(values[0]/2)+" m",
    "Try taking moments about each force in turn. When can you make the moment vanish even though the forces fail to balance?",
    "Taking moments through a force removes that term. Check both force components independently before drawing a conclusion about equilibrium.");
  return balance([force("A",0,16-values[0]+2*j),force("W",i?2:5,-16),force("B",8,values[0])],0,
    "Upward force B = "+values[0]+" N",
    "Adjust B while A changes to match it. Find a setting with zero signed moment. Then add a force through O. Is the beam still in equilibrium?",
    "The moment about O determines B. A further force through O leaves this moment unchanged but alters the total vertical force.");
}

const lab=storyLabs(momentsTrial,"Diagram step");
export const fmMomentsLabs={
  fmMomentsArm:lab("fmMomentsArm","Move the line of action","Point the force upwards","Shift O to x = 2"),
  fmMomentsIncline:lab("fmMomentsIncline","Resolve an oblique force","Reverse the horizontal part","Raise the point by 1 m"),
  fmMomentsCouple:lab("fmMomentsCouple","Test a pair of forces","Halve the upward force","Move O to the far end"),
  fmMomentsPivot:lab("fmMomentsPivot","Choose a pivot","Remove force B","Shift W to x = 3"),
  fmMomentsTest:lab("fmMomentsTest","Balance both conditions","Move the load to x = 2","Add 2 N at A")
};
export const isFMMomentsModel=(key:string):key is FMMomentsModel=>Object.hasOwn(fmMomentsLabs,key);
