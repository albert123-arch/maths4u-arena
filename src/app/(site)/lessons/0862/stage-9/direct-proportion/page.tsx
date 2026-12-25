import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {directRate9Deck} from "@/lib/public-s9-direct-proportion-deck";

export const metadata:Metadata={
  title:directRate9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Use a double number line to convert currencies, compare prices and reason about a constant work rate.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={directRate9Deck}/>;
}
