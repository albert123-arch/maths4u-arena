import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amCircleEquationsDeck} from "@/lib/public-am-circle-equations-deck";

export const metadata:Metadata={
  title:amCircleEquationsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Turn a fixed radius, test points and connect both forms of a circle equation by completing the square. Investigate when a circle shrinks to a point.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amCircleEquationsDeck}/>;
}
