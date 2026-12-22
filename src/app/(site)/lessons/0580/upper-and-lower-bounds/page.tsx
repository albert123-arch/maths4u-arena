import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {boundsDeck} from "@/lib/public-bounds-deck";

export const metadata:Metadata={
  title:boundsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Explore error intervals, tight bounds for calculations and which conclusions are guaranteed when measurements are rounded.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={boundsDeck}/>;
}
