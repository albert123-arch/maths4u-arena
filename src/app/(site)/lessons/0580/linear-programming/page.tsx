import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {programmingDeck} from "@/lib/public-programming-deck";

export const metadata:Metadata={
  title:programmingDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Optional exploration of constraints and optimisation beyond the assessed 0580 syllabus.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={programmingDeck}/>;
}
