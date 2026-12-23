import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {vectorsDeck} from "@/lib/public-vectors-deck";

export const metadata:Metadata={
  title:vectorsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Join directed segments, compare signed multiples, use magnitude and position vectors and prove midpoint, diagonal and median relationships.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={vectorsDeck}/>;
}
