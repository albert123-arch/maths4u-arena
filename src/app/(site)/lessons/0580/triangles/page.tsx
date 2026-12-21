import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {trianglesDeck} from "@/lib/public-triangles-deck";

export const metadata:Metadata={
  title:trianglesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Build and classify triangles, prove the angle sum with a parallel line and explore exterior angles and equal sides.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={trianglesDeck}/>;
}
