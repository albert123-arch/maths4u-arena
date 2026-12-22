import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {rangesDeck} from "@/lib/public-ranges-deck";

export const metadata:Metadata={
  title:rangesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Use means, medians, ranges and shared dot plots to compare groups. Test how an unusual result or a different target changes your conclusion.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={rangesDeck}/>;
}
