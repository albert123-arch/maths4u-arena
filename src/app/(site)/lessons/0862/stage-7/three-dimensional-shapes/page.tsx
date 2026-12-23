import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {threeDimensionalDeck} from "@/lib/public-s7-three-dimensional-shapes-deck";

export const metadata:Metadata={
  title:threeDimensionalDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Turn three-dimensional models, fold a cube net, and compare front, side and top views of solids and stacks.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={threeDimensionalDeck}/>;
}
