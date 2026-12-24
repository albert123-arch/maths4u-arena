import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {axisParallelsDeck} from "@/lib/public-s7-lines-parallel-to-the-axes-deck";

export const metadata:Metadata={
  title:axisParallelsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Name fixed coordinates, trace perpendicular routes and find the centre and area of an axis-aligned square.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={axisParallelsDeck}/>;
}
