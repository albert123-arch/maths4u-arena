import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {solidViews8Deck} from "@/lib/public-s8-3d-shapes-deck";

export const metadata:Metadata={
  title:solidViews8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Rotate a cut cube, test Euler’s formula, draw scaled building views and find hidden stacks of cubes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={solidViews8Deck}/>;
}
