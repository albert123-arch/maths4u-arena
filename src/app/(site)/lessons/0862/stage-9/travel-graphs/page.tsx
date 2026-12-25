import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {travel9Deck} from "@/lib/public-s9-travel-graphs-deck";

export const metadata:Metadata={
  title:travel9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Compare travel graphs, find speed from gradients, measure distance from speed graphs and investigate tangents.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={travel9Deck}/>;
}
