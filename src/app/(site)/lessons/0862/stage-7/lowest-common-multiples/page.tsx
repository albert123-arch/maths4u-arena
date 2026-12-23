import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {firstMultiplesDeck} from "@/lib/public-s7-first-multiples-deck";

export const metadata:Metadata={
  title:firstMultiplesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Find the first common multiple with a hundred board and three signal traces. Practise explaining why a match is the earliest possible.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={firstMultiplesDeck}/>;
}
