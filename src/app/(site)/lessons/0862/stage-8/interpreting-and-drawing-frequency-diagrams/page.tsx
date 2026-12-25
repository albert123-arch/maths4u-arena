import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {frequencyDiagrams8Deck} from "@/lib/public-s8-interpreting-and-drawing-frequency-diagrams-deck";

export const metadata:Metadata={
  title:frequencyDiagrams8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Build frequency diagrams, move a value between intervals, check class widths and compare different sample sizes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={frequencyDiagrams8Deck}/>;
}
