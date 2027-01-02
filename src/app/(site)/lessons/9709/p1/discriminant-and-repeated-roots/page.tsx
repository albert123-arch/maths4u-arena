import type {Metadata} from "next";
import {lessonTutor} from "@/lib/tutor-entry";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1DiscriminantDeck} from "@/lib/public-p1-discriminant-deck";

export const metadata:Metadata={
  title:p1DiscriminantDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Use the quadratic formula to predict real roots. Test claims, map parameter intervals, find tangents and check when a quadratic becomes linear.",
  robots:{index:false,follow:true}
};

export default async function PublicLesson(){
  return <LessonPage deck={p1DiscriminantDeck} tutor={await lessonTutor("p1Discriminant")}/>;
}
