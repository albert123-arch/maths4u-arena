import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {circleArea9Deck} from "@/lib/public-s9-area-of-a-circle-deck";

export const metadata:Metadata={
  title:circleArea9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Rearrange sectors, estimate grid coverage and design a badge from a square and four interchangeable shapes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={circleArea9Deck}/>;
}
