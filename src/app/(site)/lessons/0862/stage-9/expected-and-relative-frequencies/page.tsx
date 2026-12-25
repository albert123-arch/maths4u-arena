import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {trials9Deck} from "@/lib/public-s9-expected-and-relative-frequencies-deck";

export const metadata:Metadata={
  title:trials9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Predict and test events with two dice, design a triangular spinner and compare running proportions across small and large experiments.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={trials9Deck}/>;
}
