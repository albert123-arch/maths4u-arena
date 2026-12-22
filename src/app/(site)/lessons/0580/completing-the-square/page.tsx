import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {completingDeck} from "@/lib/public-completing-deck";

export const metadata:Metadata={
  title:completingDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Build a square from strips, check the constant and solve quadratic equations with exact roots.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={completingDeck}/>;
}
