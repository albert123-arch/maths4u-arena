import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {linkedTriangles9Deck} from "@/lib/public-s9-linked-triangles-deck";

export const metadata:Metadata={
  title:linkedTriangles9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Build a second right triangle and use an exact shared square to work forwards or backwards.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={linkedTriangles9Deck}/>;
}
