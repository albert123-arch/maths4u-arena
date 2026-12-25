import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {enlargeShapes8Deck} from "@/lib/public-s8-enlarging-shapes-deck";

export const metadata:Metadata={
  title:enlargeShapes8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Enlarge points and polygons on rays, match corresponding side ratios and find the centre using a positive integer scale factor.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={enlargeShapes8Deck}/>;
}
