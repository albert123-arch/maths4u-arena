import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {simultaneousDeck} from "@/lib/public-simultaneous-deck";

export const metadata:Metadata={
  title:simultaneousDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Explore line intersections, compare substitution with elimination and check exact solutions in two original equations.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={simultaneousDeck}/>;
}
