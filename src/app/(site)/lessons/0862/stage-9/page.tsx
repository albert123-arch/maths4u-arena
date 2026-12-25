import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {stageNineIndicesDeck} from "@/lib/public-s9-indices-deck";

export const metadata:Metadata={
  title:stageNineIndicesDeck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Explore powers below zero, match signed indices, simplify products and quotients and turn a cuboid with fractional side lengths.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={stageNineIndicesDeck}/>;
}
