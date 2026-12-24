import type {Activity} from "./public-activities";

export type AngleReview8Model="s8TwoRails";
export const angleReview8Labs:Record<AngleReview8Model,Activity>={
  s8TwoRails:{
    title:"Follow both transversals",
    fields:[["Angle BAO (°)",32,75,1],["Angle ABO (°)",32,75,1],["Distance from AB to O",50,115,1],["Show both triangles",0,1,1]],
    guide:["AB and CD are parallel. Trace the line AD through O, then BC through O. Predict the angle at each lower corner.",
      "Slide the crossing between the parallels. Compare the sizes and angles of the two triangles. Change only one slope.",
      "Which matches come from the parallel lines, and which one would survive if you removed both lines?"],
    result:([a,b])=>"OCD = "+b+"° · CDO = "+a+"° · AOB = COD = "+(180-a-b)+"° · BOD = "+(a+b)+"°"
  }
};
export const isAngleReview8Model=(m:string):m is AngleReview8Model=>Object.hasOwn(angleReview8Labs,m);
