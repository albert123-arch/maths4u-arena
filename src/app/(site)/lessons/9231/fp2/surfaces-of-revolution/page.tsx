import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2SurfacesOfRevolutionDeck} from "@/lib/public-fp2-surfaces-of-revolution-deck";

export const metadata:Metadata={
  title:fp2SurfacesOfRevolutionDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Rotate five three-dimensional surfaces, follow a circular band and calculate curved areas from Cartesian or parametric profiles.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2SurfacesOfRevolutionDeck}/>;
}
