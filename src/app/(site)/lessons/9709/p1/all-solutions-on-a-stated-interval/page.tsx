import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1IntervalsDeck} from "@/lib/public-p1-intervals-deck";

export const metadata:Metadata={
  title:p1IntervalsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Use crossings, endpoint markers and transformed intervals to find every solution of sine, cosine and tangent equations in degrees and radians.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1IntervalsDeck}/>;
}
