import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {pairs9Deck} from "@/lib/public-s9-linear-functions-deck";

export const metadata:Metadata={
  title:pairs9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Move between a linear function and a fixed total, model prices and explore exact whole-number solutions for rows and transport.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={pairs9Deck}/>;
}
