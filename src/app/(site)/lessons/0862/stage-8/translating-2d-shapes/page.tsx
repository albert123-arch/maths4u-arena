import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {translateShapes8Deck} from "@/lib/public-s8-translating-2d-shapes-deck";

export const metadata:Metadata={
  title:translateShapes8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Slide every corner using a column vector, compare candidate images for congruence and recover a missing displacement.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={translateShapes8Deck}/>;
}
