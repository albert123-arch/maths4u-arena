import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {scaleArea9Deck} from "@/lib/public-s9-scale-and-area-factors-of-enlargement-deck";

export const metadata:Metadata={
  title:scaleArea9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Compare length and area factors with a tiling proof, test stretches, recover dimensions and find the centre of an enlargement.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={scaleArea9Deck}/>;
}
