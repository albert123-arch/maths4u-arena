import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {triangleTurnsDeck} from "@/lib/public-s8-the-exterior-angle-of-a-triangle-deck";

export const metadata:Metadata={
  title:triangleTurnsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Find missing angles by extending one side. Check a proof on parallel lines, slide a cut and trace two full turns around a five-point star.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={triangleTurnsDeck}/>;
}
