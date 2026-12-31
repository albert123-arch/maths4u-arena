import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2SystemGeometryDeck} from "@/lib/public-fp2-consistency-and-geometry-deck";

export const metadata:Metadata={
  title:fp2SystemGeometryDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Turn three planes, change one constraint and relate the common points to the last row in elimination.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2SystemGeometryDeck}/>;
}
