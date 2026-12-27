import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1DirectionsDeck} from "@/lib/public-p1-directions-deck";

export const metadata:Metadata={
  title:p1DirectionsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Turn a run and rise through a right angle, classify line pairs, construct equations through a point and find perpendicular bisectors.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1DirectionsDeck}/>;
}
