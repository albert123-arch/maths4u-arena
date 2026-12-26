import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amGeometricTermsDeck} from "@/lib/public-am-geometric-terms-deck";

export const metadata:Metadata={
  title:amGeometricTermsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Predict a geometric term, recover possible ratios from two clues and test algebraic progressions in five interactive models.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amGeometricTermsDeck}/>;
}
