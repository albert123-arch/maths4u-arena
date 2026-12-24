import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {spatialRules8Deck} from "@/lib/public-s8-finding-rules-for-sequences-deck";

export const metadata:Metadata={
  title:spatialRules8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Build growing dot arrays, count shared sticks and uncover missing stages using algebraic rules.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={spatialRules8Deck}/>;
}
