import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {shapeSymmetryDeck} from "@/lib/public-s7-shape-symmetry-deck";

export const metadata:Metadata={
  title:shapeSymmetryDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Test reflections and turns on stars, build a square mosaic and design signs with specific symmetries.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={shapeSymmetryDeck}/>;
}
