import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {unitsDeck} from "@/lib/public-units-deck";

export const metadata:Metadata={
  title:unitsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Build metric units with a rotating stack of cubes, compare measurements and use standard form for practical conversions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={unitsDeck}/>;
}
