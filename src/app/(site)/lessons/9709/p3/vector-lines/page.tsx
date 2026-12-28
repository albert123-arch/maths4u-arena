import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3VectorLinesDeck} from "@/lib/public-p3-vector-lines-deck";

export const metadata:Metadata={
  title:p3VectorLinesDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Use rotatable diagrams to read a vector equation, find a line through two points, test membership and choose a parameter interval.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3VectorLinesDeck}/>;
}
