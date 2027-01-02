import type {Metadata} from "next";
import {lessonTutor} from "@/lib/tutor-entry";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1VectorBasicsDeck} from "@/lib/public-fp1-vector-fundamentals-deck";

export const metadata:Metadata={
  title:fp1VectorBasicsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Rotate points and vectors, test perpendicular directions and distinguish a signed scalar component from its projection in space.",
  robots:{index:false,follow:true}
};

export default async function PublicLesson(){
  return <LessonPage deck={fp1VectorBasicsDeck} tutor={await lessonTutor("fp1VectorBasics")}/>;
}
