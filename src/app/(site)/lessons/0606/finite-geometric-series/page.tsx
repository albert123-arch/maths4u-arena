import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amGeometricSumsDeck} from "@/lib/public-am-geometric-sums-deck";

export const metadata:Metadata={
  title:amGeometricSumsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Derive the finite geometric sum, find a missing count and recover all possible progressions from a term and a sum.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amGeometricSumsDeck}/>;
}
