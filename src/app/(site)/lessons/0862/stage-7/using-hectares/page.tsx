import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {hectaresDeck} from "@/lib/public-s7-using-hectares-deck";

export const metadata:Metadata={
  title:hectaresDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Measure land on two scales, test rectangular fields and convert hectares to square metres and square kilometres.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={hectaresDeck}/>;
}
