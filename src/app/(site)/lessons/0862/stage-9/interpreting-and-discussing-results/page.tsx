import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {interpretResults9Deck} from "@/lib/public-s9-interpreting-and-discussing-results-deck";

export const metadata:Metadata={
  title:interpretResults9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Compare patterns in data, test a trend line and correct misleading pictures, journey graphs and grouped displays.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={interpretResults9Deck}/>;
}
