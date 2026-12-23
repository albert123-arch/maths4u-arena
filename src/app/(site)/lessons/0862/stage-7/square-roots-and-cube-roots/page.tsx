import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {buildingRootsDeck} from "@/lib/public-s7-building-roots-deck";

export const metadata:Metadata={
  title:buildingRootsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Build square layers and rotate a cube, fold its net, estimate roots and investigate the pattern made by adding cube numbers.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={buildingRootsDeck}/>;
}
