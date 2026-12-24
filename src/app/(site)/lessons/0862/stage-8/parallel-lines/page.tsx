import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {parallelAnglesDeck} from "@/lib/public-s8-parallel-lines-deck";

export const metadata:Metadata={
  title:parallelAnglesDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Turn a pair of crossings, test angle relationships and use parallel lines to prove facts about triangles and quadrilaterals.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={parallelAnglesDeck}/>;
}
