import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {expansionsDeck} from "@/lib/public-expansions-deck";

export const metadata:Metadata={
  title:expansionsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Expand nested brackets, trace negative multipliers, collect products and check polynomial identities.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={expansionsDeck}/>;
}
