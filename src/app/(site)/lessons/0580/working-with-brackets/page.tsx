import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {bracketsDeck} from "@/lib/public-brackets-deck";

export const metadata:Metadata={
  title:bracketsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Trace the factors in an expansion, partition a rectangle, build a multiplication grid and test an identity.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={bracketsDeck}/>;
}
