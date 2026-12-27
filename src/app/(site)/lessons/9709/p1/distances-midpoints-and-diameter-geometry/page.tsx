import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1DistancesDeck} from "@/lib/public-p1-distances-deck";

export const metadata:Metadata={
  title:p1DistancesDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Use exact lengths, reconstruct a missing endpoint, compare distances and test points on a circle from the ends of its diameter.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1DistancesDeck}/>;
}
