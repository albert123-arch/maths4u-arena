import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2RectangleBoundsDeck} from "@/lib/public-fp2-rectangle-estimates-and-bounds-for-sums-deck";

export const metadata:Metadata={
  title:fp2RectangleBoundsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Compare left and right rectangles, bound finite sums with shifted integrals and choose a strip count to meet an error tolerance.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2RectangleBoundsDeck}/>;
}
