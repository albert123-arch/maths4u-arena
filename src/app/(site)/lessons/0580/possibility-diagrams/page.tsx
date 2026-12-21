import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {spacesDeck} from "@/lib/public-spaces-deck";

export const metadata:Metadata={
  title:spacesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Build ordered outcome tables, test sum and product rules and compare predictions with simulated dice throws.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={spacesDeck}/>;
}
