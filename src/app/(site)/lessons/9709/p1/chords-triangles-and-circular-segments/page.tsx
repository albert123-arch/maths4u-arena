import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1SegmentsDeck} from "@/lib/public-p1-segments-deck";

export const metadata:Metadata={
  title:p1SegmentsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Bisect a chord, recover its central angle and separate a sector into a triangle and a segment. Slide a chord to compare areas and boundaries.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1SegmentsDeck}/>;
}
