import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {rotating8Deck} from "@/lib/public-s8-rotating-shapes-deck";

export const metadata:Metadata={
  title:rotating8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Move a tracing pin, compare clockwise and anticlockwise turns and recover the centre from corresponding points.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={rotating8Deck}/>;
}
