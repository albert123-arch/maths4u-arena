import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {polygonsDeck} from "@/lib/public-polygons-deck";

export const metadata:Metadata={
  title:polygonsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Build polygon angle sums, follow exterior turns and investigate which regular tiles fit around a point.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={polygonsDeck}/>;
}
