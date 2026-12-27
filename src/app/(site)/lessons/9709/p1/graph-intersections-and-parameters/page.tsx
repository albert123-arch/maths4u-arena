import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1CrossingsDeck} from "@/lib/public-p1-crossings-deck";

export const metadata:Metadata={
  title:p1CrossingsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Move a line across a quadratic graph, predict parameter ranges from vertical gaps, construct tangents and check endpoint restrictions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1CrossingsDeck}/>;
}
