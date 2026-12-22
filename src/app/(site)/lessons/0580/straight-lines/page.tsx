import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {linesDeck} from "@/lib/public-lines-deck";

export const metadata:Metadata={
  title:linesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Plot and compare lines, measure gradient, predict intercepts and construct perpendicular bisectors with interactive coordinate grids.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={linesDeck}/>;
}
