import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {combined9Deck} from "@/lib/public-s9-independent-and-combined-events-deck";

export const metadata:Metadata={
  title:combined9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Test independence, compare labelled trees and grids and calculate probabilities with or without replacement.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={combined9Deck}/>;
}
