import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3DoubleAnglesDeck} from "@/lib/public-p3-double-angles-deck";

export const metadata:Metadata={
  title:p3DoubleAnglesDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Double a direction, choose the right form of cosine, check tangent restrictions and solve equations without cancelling solutions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3DoubleAnglesDeck}/>;
}
