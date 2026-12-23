import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {expressionWordsDeck} from "@/lib/public-s7-expression-words-deck";

export const metadata:Metadata={
  title:expressionWordsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Use a trial input, a fixed-perimeter triangle and marked lengths to turn instructions into expressions. Includes a chapter warm-up and worked answers.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={expressionWordsDeck}/>;
}
