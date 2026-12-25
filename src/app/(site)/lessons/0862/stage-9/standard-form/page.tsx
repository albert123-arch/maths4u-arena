import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {standardForm9Deck} from "@/lib/public-s9-standard-form-deck";

export const metadata:Metadata={
  title:standardForm9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Investigate powers of ten, calculation and rounding with a turning wheel and a board of doubling counters.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={standardForm9Deck}/>;
}
