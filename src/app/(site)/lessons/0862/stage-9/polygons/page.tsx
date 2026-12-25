import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {walk9Deck} from "@/lib/public-s9-polygons-deck";

export const metadata:Metadata={
  title:walk9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Derive polygon angle formulae, measure a complete turn and explore tiling, shared edges and regular polygons.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={walk9Deck}/>;
}
