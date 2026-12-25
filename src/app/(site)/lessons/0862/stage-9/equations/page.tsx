import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {divide9Deck} from "@/lib/public-s9-equations-deck";

export const metadata:Metadata={
  title:divide9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Solve equations with unknown denominators, check excluded inputs and model equal spokes, lengths and trapezium areas.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={divide9Deck}/>;
}
