import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {compound9Deck} from "@/lib/public-s9-compound-percentages-deck";

export const metadata:Metadata={
  title:compound9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Investigate growth and decay, reverse discounts, compare interest models and test when a changing balance crosses a target.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={compound9Deck}/>;
}
