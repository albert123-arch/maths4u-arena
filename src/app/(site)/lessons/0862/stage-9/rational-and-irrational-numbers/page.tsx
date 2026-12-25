import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {rationalTypes9Deck} from "@/lib/public-s9-rational-and-irrational-numbers-deck";

export const metadata:Metadata={
  title:rationalTypes9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Investigate number sets, decimal patterns, radical products, area and diagonal length. Build exact arguments and try counterexamples.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={rationalTypes9Deck}/>;
}
