import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {lineRule9Deck} from "@/lib/public-s9-deducing-equations-from-graphs-deck";

export const metadata:Metadata={
  title:lineRule9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Measure a signed gradient, determine intercepts, identify matching lines in different forms and reflect them in both axes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={lineRule9Deck}/>;
}
