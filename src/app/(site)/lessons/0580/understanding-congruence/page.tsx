import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {congruenceDeck} from "@/lib/public-congruence-deck";

export const metadata:Metadata={
  title:congruenceDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Match corners, superimpose shapes and test cuts. Investigate how triangle data can determine an exact fit in this interactive 0580 lesson.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={congruenceDeck}/>;
}
