import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {reciprocalDeck} from "@/lib/public-reciprocal-deck";

export const metadata:Metadata={
  title:reciprocalDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Draw two branches of a reciprocal graph, explore asymptotes, compare inverse squares and read a speed and time model.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={reciprocalDeck}/>;
}
