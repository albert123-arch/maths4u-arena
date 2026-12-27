import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amUnitVectorsDeck} from "@/lib/public-am-unit-vectors-deck";

export const metadata:Metadata={
  title:amUnitVectorsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Move the origin, use similar triangles and magnify the unit circle. Construct vectors of a specified length and direction.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amUnitVectorsDeck}/>;
}
