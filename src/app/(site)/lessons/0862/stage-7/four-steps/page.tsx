import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fourStepsDeck} from "@/lib/public-s7-four-steps-deck";

export const metadata:Metadata={
  title:fourStepsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Investigate four moves on a coordinate grid, count routes and possible destinations, and justify the boundary of the pattern.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fourStepsDeck}/>;
}
