import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {reflecting8Deck} from "@/lib/public-s8-reflecting-shapes-deck";

export const metadata:Metadata={
  title:reflecting8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Explore perpendicular distances, both diagonal mirrors and fixed points. Use labelled image pairs to find the mirror line on a grid.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={reflecting8Deck}/>;
}
