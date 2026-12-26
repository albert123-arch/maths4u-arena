import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amCubicInequalitiesDeck} from "@/lib/public-am-cubic-inequalities-deck";

export const metadata:Metadata={
  title:amCubicInequalitiesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Solve cubic inequalities on a graph. Move a horizontal line, investigate tangencies and decide which endpoints to include.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amCubicInequalitiesDeck}/>;
}
