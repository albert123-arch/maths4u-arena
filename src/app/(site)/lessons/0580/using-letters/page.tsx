import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {lettersDeck} from "@/lib/public-letters-deck";

export const metadata:Metadata={
  title:lettersDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Name an unknown, translate words into expressions and test a general rule with diagrams, examples and counterexamples.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={lettersDeck}/>;
}
