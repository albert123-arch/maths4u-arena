import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {turnShapesDeck} from "@/lib/public-s7-rotating-shapes-deck";

export const metadata:Metadata={
  title:turnShapesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Turn triangles and house outlines about a fixed centre, track successive quarter turns and compare shared areas.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={turnShapesDeck}/>;
}
