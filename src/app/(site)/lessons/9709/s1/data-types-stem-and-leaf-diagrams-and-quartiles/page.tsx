import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1StemReadingDeck} from "@/lib/public-s1-stem-reading-deck";

export const metadata:Metadata={
  title:s1StemReadingDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Identify variable types, build ordered stem diagrams, trace quartile positions and test the effect of a moving extreme.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1StemReadingDeck}/>;
}
