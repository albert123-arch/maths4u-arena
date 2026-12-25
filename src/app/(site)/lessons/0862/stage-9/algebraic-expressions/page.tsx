import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {modelWords9Deck} from "@/lib/public-s9-algebraic-expressions-deck";

export const metadata:Metadata={
  title:modelWords9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Translate instructions into algebra, model a photograph border and rotate three solids to check powers and units.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={modelWords9Deck}/>;
}
