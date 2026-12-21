import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {roundingDeck} from "@/lib/public-rounding-deck";

export const metadata:Metadata={
  title:roundingDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Explore midpoints, place value and significant figures, spot double rounding and choose a useful accuracy.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={roundingDeck}/>;
}
