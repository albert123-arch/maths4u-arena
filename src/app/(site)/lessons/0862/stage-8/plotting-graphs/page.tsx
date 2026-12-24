import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {plotting8Deck} from "@/lib/public-s8-plotting-graphs-deck";

export const metadata:Metadata={
  title:plotting8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Plot a table of values, vary the scales and test points beyond the grid. Read axis crossings and compare two straight lines.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={plotting8Deck}/>;
}
