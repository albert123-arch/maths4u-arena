import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {furtherMovesDeck} from "@/lib/public-further-transformations-deck";

export const metadata:Metadata={
  title:furtherMovesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Draw sloping reflections, find a pivot, construct a negative enlargement and compare transformation orders on an interactive square grid.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={furtherMovesDeck}/>;
}
