import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {smallNumbers9Deck} from "@/lib/public-s9-small-numbers-deck";

export const metadata:Metadata={
  title:smallNumbers9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Use negative powers of ten and standard form to compare measurements and zoom a microscope scale.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={smallNumbers9Deck}/>;
}
