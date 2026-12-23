import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {derivedDeck} from "@/lib/public-derived-functions-deck";

export const metadata:Metadata={
  title:derivedDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Explore gradients and turning points with linked graphs, tangent lines, an interactive ball flight and a rotating tray in this Extended 0580 lesson.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={derivedDeck}/>;
}
