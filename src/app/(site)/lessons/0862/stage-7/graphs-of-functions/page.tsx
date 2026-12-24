import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {functionGraphsDeck} from "@/lib/public-s7-graphs-of-functions-deck";

export const metadata:Metadata={
  title:functionGraphsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Plot tables of values on labelled axes, test a point against a line and explore families of straight lines with real contexts.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={functionGraphsDeck}/>;
}
