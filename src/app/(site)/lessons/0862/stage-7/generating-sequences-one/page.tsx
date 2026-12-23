import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {generatingSequencesOneDeck} from "@/lib/public-s7-generating-sequences-one-deck";

export const metadata:Metadata={
  title:generatingSequencesOneDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Follow signed steps, reverse number machines, count spiral families and test predictions about Fibonacci-type sequences.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={generatingSequencesOneDeck}/>;
}
