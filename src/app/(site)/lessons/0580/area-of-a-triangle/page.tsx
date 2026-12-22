import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {triangleAreaDeck} from "@/lib/public-triangle-area-deck";

export const metadata:Metadata={
  title:triangleAreaDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Find the area of non-right triangles, explore supplementary angles and investigate why sliding a diagonal leaves the area unchanged.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={triangleAreaDeck}/>;
}
