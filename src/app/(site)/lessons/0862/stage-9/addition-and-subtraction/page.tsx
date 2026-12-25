import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {sumPaths9Deck} from "@/lib/public-s9-addition-and-subtraction-deck";

export const metadata:Metadata={
  title:sumPaths9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Compare bracketed calculations, switch between improper fractions and mixed numbers and track a changing quantity.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={sumPaths9Deck}/>;
}
