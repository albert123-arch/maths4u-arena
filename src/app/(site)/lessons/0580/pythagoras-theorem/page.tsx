import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {pythagorasDeck} from "@/lib/public-pythagoras-deck";

export const metadata:Metadata={
  title:pythagorasDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Explore square areas, identify the hypotenuse, find missing lengths and test for a right angle with movable diagrams.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={pythagorasDeck}/>;
}
