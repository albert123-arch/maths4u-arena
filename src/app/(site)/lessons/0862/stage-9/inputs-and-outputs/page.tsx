import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {inputs9Deck} from "@/lib/public-s9-inputs-and-outputs-deck";

export const metadata:Metadata={
  title:inputs9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Follow inputs through a function machine, mapping and graph, then reverse a square or cube and compare operation order.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={inputs9Deck}/>;
}
