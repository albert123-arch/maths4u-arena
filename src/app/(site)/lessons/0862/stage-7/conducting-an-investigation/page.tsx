import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {investigationDeck} from "@/lib/public-s7-investigation-deck";

export const metadata:Metadata={
  title:investigationDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Plan related questions, sort data types, pilot a survey and use frequencies to check competing predictions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={investigationDeck}/>;
}
