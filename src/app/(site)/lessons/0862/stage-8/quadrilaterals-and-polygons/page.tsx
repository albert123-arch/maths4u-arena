import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {polygonFamilies8Deck} from "@/lib/public-s8-quadrilaterals-and-polygons-deck";

export const metadata:Metadata={
  title:polygonFamilies8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Explore regular polygon symmetry, rotate prisms and pyramids, and classify quadrilaterals using a family tree.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={polygonFamilies8Deck}/>;
}
