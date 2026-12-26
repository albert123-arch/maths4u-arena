import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amInequalitiesDeck} from "@/lib/public-am-inequalities-deck";

export const metadata:Metadata={
  title:amInequalitiesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Solve quadratic inequalities with graphs and sign diagrams. Test endpoints and investigate repeated zeros, missing roots and restricted integer inputs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amInequalitiesDeck}/>;
}
